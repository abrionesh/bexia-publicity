import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { fieldClass } from "@/lib/bexia/labels";
import { useBexia } from "@/lib/bexia/store";
import { sendSupport } from "@/lib/bexia/support.functions";

export const Route = createFileRoute("/ayuda")({
  component: AyudaPage,
});

const faqs = [
  ["¿Se publica algo sin mí?", "No. Aprobar no publica. Programar tampoco. Publicar pide una confirmación en el momento."],
  ["¿Por qué a veces falta un dato?", "Si la web no lo dice, no lo inventamos. Lo verás como hueco en el resumen."],
  ["¿Qué hago si una publicación da error?", "En el buzón, filtro Error, está el motivo y el botón Reintentar. El texto no se pierde."],
  ["¿Puedo borrar lo que habéis guardado?", "Sí, en Cuenta. También puedes descargar tus datos antes."],
  ["¿Prometéis más clientes?", "No. Preparamos contenido revisable. El alcance no se puede garantizar."],
];

function githubDraftUrl(text: string) {
  const title = text.split("\n")[0]?.replace(/\s+/g, " ").slice(0, 80) || "Mensaje desde BexIA";
  const body = `${text}\n\n---\nEnviado desde Ayuda de BexIA. El correo no se incluye.`;
  const url = new URL("https://github.com/abrionesh/bexia-publicity/issues/new");
  url.searchParams.set("title", title);
  url.searchParams.set("body", body);
  return url.toString();
}

function AyudaPage() {
  const addSupport = useBexia((state) => state.addSupport);
  const appointments = useBexia((state) => state.appointments ?? []);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Ayuda</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Te lo explicamos sin rodeos</h1>
      <dl className="mt-6 space-y-4">
        {faqs.map(([question, answer]) => (
          <div key={question} className="rounded-2xl border border-line bg-card p-4">
            <dt className="font-medium">{question}</dt>
            <dd className="mt-1 text-sm text-muted">{answer}</dd>
          </div>
        ))}
      </dl>
      {appointments.length > 0 ? (
        <div className="mt-8">
          <h2 className="font-display text-3xl text-blue">Citas pedidas a Claudia</h2>
          <p className="mt-2 text-sm text-muted">Son solicitudes. La hora no está confirmada y no salen de este dispositivo.</p>
          <ul className="mt-3 space-y-2">
            {appointments.map((item) => (
              <li key={item.id} className="rounded-2xl border border-line bg-card p-4 text-sm">
                <p className="font-medium">{item.when}</p>
                <p className="text-muted">
                  {item.name || "Sin nombre"} · {item.contact}
                  {item.topic ? ` · ${item.topic}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted">Para una duda rápida o una cita, abre Claudia. La cita queda en el calendario de Administración.</p>
      )}
      <form
        className="mt-8 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (message.trim().length < 8) {
            setFormError("Escribe al menos una frase, unos 8 caracteres. Así sabemos qué necesitas.");
            setDone("");
            return;
          }
          const text = message.trim();
          const reply = email.trim();
          setBusy(true);
          setFormError("");
          setDone("");
          void sendSupport({ data: { message: text } })
            .then((result) => {
              addSupport(text, reply);
              setMessage("");
              if (result.ok) setDone(result.url);
              else {
                const url = githubDraftUrl(text);
                window.open(url, "_blank", "noopener,noreferrer");
                setDone(url);
              }
            })
            .catch(() => {
              addSupport(text, reply);
              setMessage("");
              const url = githubDraftUrl(text);
              const opened = window.open(url, "_blank", "noopener,noreferrer");
              setDone(url);
              if (!opened) setFormError("No se ha abierto sola. Usa el enlace: el texto ya está escrito en GitHub.");
            })
            .finally(() => setBusy(false));
        }}
      >
        <h2 className="font-display text-3xl text-blue">Escribir al equipo</h2>
        <p className="text-sm text-muted">
          Se abre una incidencia pública en GitHub. No escribas datos de clientes ni contraseñas: cualquiera puede leerla. El correo se queda en este dispositivo y no se publica.
        </p>
        <label className="block text-sm font-medium">
          Mensaje
          <textarea className={`${fieldClass} mt-1 min-h-28 py-2`} value={message} maxLength={1000} onChange={(event) => setMessage(event.target.value)} />
        </label>
        <label className="block text-sm font-medium">
          Correo, solo si quieres respuesta
          <input className={`${fieldClass} mt-1`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <Button type="submit" disabled={busy}>
          {busy ? "Enviando a GitHub…" : "Enviar a GitHub"}
        </Button>
        {formError ? (
          <p className="text-sm text-coral" role="alert">
            {formError}
          </p>
        ) : null}
        {done ? (
          <p className="text-sm text-sage" role="status">
            {done.includes("/issues/new") ? "No se ha creado sola. " : "Mensaje enviado. "}
            <a href={done} className="font-medium text-blue" target="_blank" rel="noreferrer">
              {done.includes("/issues/new") ? "Terminar el envío en GitHub" : "Verlo en GitHub"}
            </a>
          </p>
        ) : null}
      </form>
      <Link to="/privacidad" className="mt-6 inline-block text-sm text-blue">
        Privacidad y condiciones
      </Link>
    </Frame>
  );
}
