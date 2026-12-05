import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { fieldClass } from "@/lib/bexia/labels";
import { useBexia } from "@/lib/bexia/store";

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

function AyudaPage() {
  const addSupport = useBexia((state) => state.addSupport);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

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
      <form
        className="mt-8 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (message.trim().length < 8) return;
          addSupport(message.trim(), email.trim());
          setDone(true);
          setMessage("");
        }}
      >
        <h2 className="font-display text-3xl text-blue">Escribir al equipo</h2>
        <p className="text-sm text-muted">
          Queda guardado en este dispositivo. Si guardas la cuenta, viaja con tus datos. No lo hemos enviado a un servidor de soporte externo.
        </p>
        <label className="block text-sm font-medium">
          Mensaje
          <textarea className={`${fieldClass} mt-1 min-h-28 py-2`} value={message} maxLength={1000} onChange={(event) => setMessage(event.target.value)} />
        </label>
        <label className="block text-sm font-medium">
          Correo, solo si quieres respuesta
          <input className={`${fieldClass} mt-1`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <Button type="submit">Dejar el mensaje</Button>
        {done ? <p className="text-sm text-sage">Mensaje guardado aquí. No ha salido de BexIA.</p> : null}
      </form>
      <Link to="/privacidad" className="mt-6 inline-block text-sm text-blue">
        Privacidad y condiciones
      </Link>
    </Frame>
  );
}
