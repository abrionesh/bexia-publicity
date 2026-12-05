import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { analyzeUrl } from "@/lib/bexia/analyze.functions";
import { brandFromPlace } from "@/lib/bexia/engine";
import { fieldClass } from "@/lib/bexia/labels";
import { findBusiness, type PlaceHit } from "@/lib/bexia/search.functions";
import { useBexia } from "@/lib/bexia/store";

export const Route = createFileRoute("/brief")({
  validateSearch: (search: Record<string, unknown>): { demo?: boolean } => {
    const demo =
      search.demo === true || search.demo === "true" || search.demo === "1" || search.demo === 1;
    return demo ? { demo: true } : {};
  },
  component: BriefPage,
});

function normalizeUrl(input: string) {
  const trimmed = input.trim();
  if (!trimmed || trimmed.includes(" ")) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function BriefPage() {
  const demo = Route.useSearch().demo;
  const navigate = useNavigate();
  const loadSample = useBexia((state) => state.loadSample);
  const startManual = useBexia((state) => state.startManual);
  const track = useBexia((state) => state.track);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [hits, setHits] = useState<PlaceHit[]>([]);

  useEffect(() => {
    if (!demo) return;
    const ok = loadSample();
    if (ok) void navigate({ to: "/marca", replace: true });
    else setError("Ya tienes publicaciones aprobadas. Termina ese mes o bórralo desde Cuenta antes de cargar el ejemplo.");
  }, [demo, loadSample, navigate]);

  function usePlace(hit: PlaceHit, note?: string) {
    useBexia.getState().applyBrand(brandFromPlace({ ...hit, note }));
  }

  async function readSite(url: string, fallback?: PlaceHit) {
    const result = await analyzeUrl({ data: { url } });
    if (!result.ok) {
      track("url_error");
      if (fallback) {
        usePlace(fallback, "Había una web en el mapa, pero no se ha podido leer. Seguimos con el nombre y la zona. Completa el resto.");
        await navigate({ to: "/marca" });
        return;
      }
      setError(result.message);
      return;
    }
    useBexia.getState().applyBrand(result.brand);
    await navigate({ to: "/marca" });
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const typed = value.trim();
    const url = normalizeUrl(typed);
    setBusy(true);
    setError("");
    setHits([]);
    try {
      if (url) {
        await readSite(url);
        return;
      }
      if (typed.length < 3) {
        setError("Escribe la web o el nombre del negocio. Con el nombre buscamos en el mapa.");
        return;
      }
      const found = await findBusiness({ data: { query: typed } });
      if (!found.ok) {
        setError(found.message);
        return;
      }
      if (found.hits.length === 0) {
        useBexia.getState().applyBrand(
          brandFromPlace({
            name: typed.slice(0, 80),
            zone: "",
            sector: "otro",
            website: null,
            note: "No hay una ficha con ese nombre en el mapa. No hemos inventado la web ni los servicios. Rellena solo lo que sepas.",
          }),
        );
        await navigate({ to: "/marca" });
        return;
      }
      if (found.hits.length === 1) {
        const hit = found.hits[0]!;
        if (hit.website) await readSite(hit.website, hit);
        else {
          usePlace(hit);
          await navigate({ to: "/marca" });
        }
        return;
      }
      setHits(found.hits);
    } catch {
      track("url_error");
      setError("No hemos podido buscar ahora. Puedes rellenar el resumen a mano.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Frame step={1}>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Brief</p>
      <h1 className="mt-2 font-display text-4xl text-blue">La web o el nombre</h1>
      <p className="mt-3 text-lg">
        Si hay web, la leemos. Puedes escribir asexia.es, sin https. Si solo pones el nombre, buscamos el .es y el .com, y también el mapa. No inventamos lo que no aparezca.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-3">
        <label className="block text-sm font-medium" htmlFor="web">
          Web o nombre del negocio
        </label>
        <input
          id="web"
          name="query"
          autoCapitalize="off"
          autoCorrect="off"
          placeholder="tunegocio.es o AsExIA"
          className={fieldClass}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-describedby={error ? "web-error" : undefined}
        />
        {error ? (
          <p id="web-error" className="text-sm text-coral" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={busy}>
          {busy ? "Buscando…" : "Buscar mi negocio"}
        </Button>
      </form>
      {busy ? (
        <ol className="mt-6 space-y-2 text-sm text-muted" aria-live="polite">
          <li>Si es una web, leemos el texto visible.</li>
          <li>Si es un nombre, lo buscamos en OpenStreetMap.</li>
          <li>Lo que no aparezca se queda vacío para que lo confirmes.</li>
        </ol>
      ) : null}
      {hits.length > 1 ? (
        <div className="mt-6 space-y-2">
          <p className="text-sm font-medium">Hay varios con ese nombre. Elige el tuyo.</p>
          {hits.map((hit) => (
            <button
              key={hit.line}
              type="button"
              className="block min-h-11 w-full rounded-2xl border border-line bg-card px-4 py-3 text-left"
              onClick={() => {
                if (hit.website) void readSite(hit.website, hit);
                else {
                  usePlace(hit);
                  void navigate({ to: "/marca" });
                }
              }}
            >
              {hit.line}
            </button>
          ))}
        </div>
      ) : null}
      <div className="mt-8 flex flex-col gap-3 text-sm">
        <button
          type="button"
          className="text-left font-medium text-blue"
          onClick={() => {
            if (loadSample()) void navigate({ to: "/marca" });
            else setError("Ya tienes publicaciones aprobadas. No sustituimos ese mes por el ejemplo.");
          }}
        >
          Probar con el obrador de ejemplo
        </button>
        {error ? (
          <button
            type="button"
            className="text-left font-medium text-blue"
            onClick={() => {
              const url = normalizeUrl(value);
              if (url) startManual(url);
              else {
                useBexia.getState().applyBrand(
                  brandFromPlace({
                    name: value.trim().slice(0, 80) || "Mi negocio",
                    zone: "",
                    sector: "otro",
                    website: null,
                    note: "Resumen a mano. No hemos leído una web.",
                  }),
                );
              }
              void navigate({ to: "/marca" });
            }}
          >
            Rellenar el resumen a mano
          </button>
        ) : null}
        <Link to="/" className="text-muted">
          Volver al inicio
        </Link>
      </div>
    </Frame>
  );
}
