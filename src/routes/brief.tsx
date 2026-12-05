import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { analyzeUrl } from "@/lib/bexia/analyze.functions";
import { fieldClass } from "@/lib/bexia/labels";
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
  if (!trimmed) return null;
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

  useEffect(() => {
    if (!demo) return;
    const ok = loadSample();
    if (ok) void navigate({ to: "/marca", replace: true });
    else setError("Ya tienes publicaciones aprobadas. Termina ese mes o bórralo desde Cuenta antes de cargar el ejemplo.");
  }, [demo, loadSample, navigate]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const url = normalizeUrl(value);
    if (!url) {
      setError("Pega la dirección completa, por ejemplo https://tunegocio.es");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await analyzeUrl({ data: { url } });
      if (!result.ok) {
        track("url_error");
        setError(result.message);
        return;
      }
      useBexia.getState().applyBrand(result.brand);
      await navigate({ to: "/marca" });
    } catch {
      track("url_error");
      setError("No hemos podido leer esa web. Prueba de nuevo o rellena el resumen a mano.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Frame step={1}>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Brief</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Pega la web de tu negocio</h1>
      <p className="mt-3 text-lg">
        Leemos la página pública para proponerte un resumen. No guardamos el HTML y no publicamos nada.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-3">
        <label className="block text-sm font-medium" htmlFor="web">
          Dirección de la web
        </label>
        <input
          id="web"
          name="url"
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          placeholder="https://tunegocio.es"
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
          {busy ? "Leyendo la página…" : "Leer mi web"}
        </Button>
      </form>
      {busy ? (
        <ol className="mt-6 space-y-2 text-sm text-muted" aria-live="polite">
          <li>Comprobando que la dirección es pública.</li>
          <li>Leyendo el texto visible.</li>
          <li>Separando lo que dice la web de lo que falta.</li>
        </ol>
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
              const url = normalizeUrl(value) ?? "https://tunegocio.es";
              startManual(url);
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
