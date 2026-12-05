import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { ConfirmDialog } from "@/components/bexia/dialog";
import { SECTORS, TONES } from "@/lib/bexia/engine";
import { fieldClass } from "@/lib/bexia/labels";
import { planById } from "@/lib/bexia/plans";
import { safetyIssues } from "@/lib/bexia/safety";
import { useBexia } from "@/lib/bexia/store";

export const Route = createFileRoute("/marca")({
  component: MarcaPage,
});

function MarcaPage() {
  const navigate = useNavigate();
  const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]!);
  const plan = useBexia((state) => state.plan);
  const updateBrand = useBexia((state) => state.updateBrand);
  const addService = useBexia((state) => state.addService);
  const removeService = useBexia((state) => state.removeService);
  const generate = useBexia((state) => state.confirmAndGenerate);
  const [checked, setChecked] = useState(false);
  const [service, setService] = useState("");
  const [ask, setAsk] = useState(false);
  const brand = file.brand;
  const protectedPosts = file.posts.some((post) => post.status !== "borrador");

  if (!brand) {
    return (
      <Frame step={1}>
        <h1 className="font-display text-4xl text-blue">Todavía no hay una marca</h1>
        <p className="mt-3">Empieza por la web. Si no se puede leer, podrás rellenar el resumen a mano.</p>
        <Link to="/brief" className="mt-6 inline-flex min-h-11 items-center font-medium text-blue">
          Pegar la web
        </Link>
      </Frame>
    );
  }

  const valueFlags = safetyIssues(brand.valueProp);
  const canGenerate = checked && brand.name.trim().length >= 2 && (brand.services.length > 0 || brand.valueProp.trim().length > 20);

  function run(mode: "replace-drafts" | "keep-approved") {
    generate(mode);
    setAsk(false);
    void navigate({ to: "/banco" });
  }

  return (
    <Frame step={1}>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Resumen de marca</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Confirma lo que diremos</h1>
      <p className="mt-3">
        El tono lo eliges tú: no sale de la web. El plan {planById(plan).name} preparará {plan === "pro" ? "40" : "20"} borradores con plantillas, sin llamar a un modelo.
      </p>
      {brand.source === "ejemplo" ? (
        <p className="mt-4 rounded-2xl bg-warn-soft px-4 py-3 text-sm text-warn">
          Esto es un ejemplo. El obrador no existe. Cámbialo por tu negocio antes de pensar en publicar.
        </p>
      ) : null}
      {brand.languageNote ? <p className="mt-4 rounded-2xl bg-mist px-4 py-3 text-sm text-blue">{brand.languageNote}</p> : null}
      {brand.sector === "clinica" ? (
        <p className="mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep">
          Sector sanitario. No redactaremos diagnósticos médicos, precios de tratamientos ni resultados. Revisa cada texto.
        </p>
      ) : null}
      {brand.sector === "consultoria" ? (
        <p className="mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep">
          Servicios profesionales. No escribiremos asesoramiento personalizado ni resultados que tu web no confirme. Un diagnóstico de negocio, si lo dice la página, sí puede quedar.
        </p>
      ) : null}
      {brand.quotes.length > 0 ? (
        <div className="mt-4 rounded-2xl border border-line bg-card p-4">
          <p className="text-sm font-medium">Hemos leído esto en la página</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
            {brand.quotes.map((quote) => (
              <li key={quote}>{quote}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {brand.gaps.length > 0 ? (
        <p className="mt-4 text-sm text-muted">Falta confirmar: {brand.gaps.join(", ")}. Si lo dejas vacío, no lo mencionaremos.</p>
      ) : null}

      <div className="mt-6 space-y-4">
        <Field label="Nombre del negocio" value={brand.name} onChange={(name) => updateBrand({ name })} />
        <label className="block text-sm font-medium">
          Sector
          <select className={`${fieldClass} mt-1`} value={brand.sector} onChange={(event) => updateBrand({ sector: event.target.value })}>
            {SECTORS.map((sector) => (
              <option key={sector.id} value={sector.id}>
                {sector.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Propuesta de valor
          <textarea className={`${fieldClass} mt-1 min-h-24 py-2`} value={brand.valueProp} onChange={(event) => updateBrand({ valueProp: event.target.value })} />
        </label>
        {valueFlags.map((flag) => (
          <p key={flag.code} className="text-sm text-coral">
            {flag.message} Esa frase no se copiará a las publicaciones hasta que la reformules.
          </p>
        ))}
        <div>
          <p className="text-sm font-medium">Servicios</p>
          <p className="text-sm text-muted">Quita los que no lo sean. No añadimos servicios que no estén aquí.</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {brand.services.map((item) => (
              <li key={item}>
                <button type="button" className="min-h-9 rounded-full bg-mist px-3 text-sm text-blue" onClick={() => removeService(item)}>
                  {item} · quitar
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex gap-2">
            <input className={fieldClass} value={service} placeholder="Añadir un servicio real" onChange={(event) => setService(event.target.value)} />
            <Button
              type="button"
              variant="quiet"
              onClick={() => {
                if (service.trim()) addService(service);
                setService("");
              }}
            >
              Añadir
            </Button>
          </div>
        </div>
        <Field label="Público" value={brand.audience} onChange={(audience) => updateBrand({ audience })} placeholder="Si lo dejas vacío, no lo mencionamos" />
        <label className="block text-sm font-medium">
          Tono
          <select className={`${fieldClass} mt-1`} value={brand.tone} onChange={(event) => updateBrand({ tone: event.target.value })}>
            {TONES.map((tone) => (
              <option key={tone.id} value={tone.id}>
                {tone.label}
              </option>
            ))}
          </select>
        </label>
        <Field label="Zona" value={brand.zone} onChange={(zone) => updateBrand({ zone })} placeholder="Ciudad o barrio, si aplica" />
        <Field label="Llamada a la acción" value={brand.cta} onChange={(cta) => updateBrand({ cta })} placeholder="Qué puede hacer la persona ahora" />
        <label className="flex items-start gap-3 rounded-2xl bg-card p-4 text-sm">
          <input type="checkbox" className="mt-1 size-5 accent-blue" checked={checked} onChange={(event) => setChecked(event.target.checked)} />
          <span>He revisado este resumen y es fiel a mi negocio. Entiendo que BexIA no inventará lo que deje vacío.</span>
        </label>
        {!canGenerate ? (
          <p className="text-sm text-muted">
            {checked
              ? "Necesitamos el nombre y al menos una frase o un servicio."
              : "Marca el visto bueno para generar. Sin eso, no preparamos el mes."}
          </p>
        ) : null}
        {file.posts.length > 0 ? (
          <p className="text-sm text-muted">Si generas otra vez, las piezas que salgan del mes quedan en la galería. No se eliminan.</p>
        ) : null}
        <Button
          type="button"
          size="lg"
          className="w-full sm:w-auto"
          disabled={!canGenerate}
          onClick={() => (protectedPosts ? setAsk(true) : run("replace-drafts"))}
        >
          Generar las publicaciones
        </Button>
      </div>
      <ConfirmDialog
        open={ask}
        title="Ya hay piezas decididas"
        body="Las publicadas se quedan en el mes. Lo demás no se borra: pasa a la galería y se puede reutilizar. Puedes dejar también las aprobadas en el mes, o moverlas a la galería."
        confirmLabel="Conservar aprobadas"
        extraLabel="Pasar el resto a la galería"
        onExtra={() => run("replace-drafts")}
        onClose={() => setAsk(false)}
        onConfirm={() => run("keep-approved")}
      />
    </Frame>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input className={`${fieldClass} mt-1`} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
