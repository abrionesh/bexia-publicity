import { useState } from "react";
import { Button } from "@/components/bexia/button";
import { fieldClass } from "@/lib/bexia/labels";
import { useBexia } from "@/lib/bexia/store";

const WHEN = ["Mañana por la mañana", "Mañana por la tarde", "Esta semana", "La semana que viene"];

const REPLIES: { id: string; label: string; text: string }[] = [
  {
    id: "funciona",
    label: "Cómo funciona",
    text: "Pegas la web o el nombre. Revisas el resumen y generas 20 borradores. Los apruebas tú. Aprobar no publica.",
  },
  {
    id: "precio",
    label: "Precio",
    text: "La muestra es 0 € y deja aprobar 3. Básico, 39 € al mes (47,19 € con IVA). Pro, 79 € (95,59 € con IVA). Cancelas cuando quieras. Aquí no se cobra.",
  },
  {
    id: "publicar",
    label: "Publicar",
    text: "Nada sale solo. Aprobar guarda la pieza. Programar elige un hueco. Publicar pide un sí en ese momento. Las redes se conectan después, en Redes.",
  },
  {
    id: "imagen",
    label: "La imagen",
    text: "Si no subes una foto, se ve una imagen gratuita de BexIA. No es una foto de tu negocio. Puedes cambiarla en la pieza.",
  },
];

function validContact(value: string) {
  const text = value.trim();
  if (text.includes("@") && text.includes(".")) return true;
  return text.replace(/\D/g, "").length >= 9;
}

export function Ana() {
  const addAppointment = useBexia((state) => state.addAppointment);
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState("Soy Ana. Resuelvo dudas de BexIA y anoto una cita. No confirmo la hora sola y no publico nada.");
  const [booking, setBooking] = useState(false);
  const [name, setName] = useState("");
  const [when, setWhen] = useState(WHEN[0]!);
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("");
  const [note, setNote] = useState("");

  function ask(id: string) {
    const found = REPLIES.find((item) => item.id === id);
    setBooking(false);
    setNote("");
    setReply(found?.text ?? "Eso no lo tengo por escrito. Puedes pedir una cita y lo vemos.");
  }

  function submit() {
    if (!validContact(contact)) {
      setNote("Escribe un teléfono o un correo. Sin eso no podemos responderte.");
      return;
    }
    addAppointment({ name, when, contact, topic });
    setName("");
    setContact("");
    setTopic("");
    setBooking(false);
    setReply("Cita anotada en este dispositivo. No está confirmada: es una solicitud. La verás en Ayuda.");
    setNote("");
  }

  return (
    <>
      <button
        type="button"
        className="fixed bottom-20 right-4 z-40 min-h-11 rounded-full bg-blue px-4 text-sm font-medium text-paper shadow-md md:bottom-6 md:right-6"
        onClick={() => setOpen(true)}
      >
        Ana
      </button>
      {open ? (
        <div className="fixed inset-0 z-40 bg-blue-deep/40" onClick={() => setOpen(false)}>
          <section
            role="dialog"
            aria-labelledby="ana-titulo"
            className="absolute inset-x-4 bottom-24 max-h-[70vh] overflow-y-auto rounded-2xl border border-line bg-card p-4 shadow-lg md:inset-x-auto md:bottom-20 md:right-6 md:w-96"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-coral">Apoyo</p>
                <h2 id="ana-titulo" className="font-display text-2xl text-blue">
                  Ana
                </h2>
              </div>
              <button type="button" className="min-h-11 px-2 text-sm text-blue" onClick={() => setOpen(false)}>
                Cerrar
              </button>
            </div>
            <p className="mt-3 text-sm">{reply}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {REPLIES.map((item) => (
                <button key={item.id} type="button" className="min-h-11 rounded-full border border-line px-3 text-sm" onClick={() => ask(item.id)}>
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                className="min-h-11 rounded-full bg-blue px-3 text-sm text-paper"
                onClick={() => {
                  setBooking(true);
                  setNote("");
                  setReply("Dime cuándo te va bien y un teléfono o correo. La cita queda solicitada, no confirmada.");
                }}
              >
                Pedir cita
              </button>
            </div>
            {booking ? (
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  submit();
                }}
              >
                <label className="block text-sm font-medium">
                  Nombre
                  <input className={`${fieldClass} mt-1`} value={name} onChange={(event) => setName(event.target.value)} />
                </label>
                <label className="block text-sm font-medium">
                  Cuándo
                  <select className={`${fieldClass} mt-1`} value={when} onChange={(event) => setWhen(event.target.value)}>
                    {WHEN.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium">
                  Teléfono o correo
                  <input className={`${fieldClass} mt-1`} value={contact} onChange={(event) => setContact(event.target.value)} />
                </label>
                <label className="block text-sm font-medium">
                  Motivo, si quieres
                  <input className={`${fieldClass} mt-1`} value={topic} maxLength={280} onChange={(event) => setTopic(event.target.value)} />
                </label>
                <Button type="submit">Anotar la cita</Button>
              </form>
            ) : null}
            {note ? (
              <p className="mt-3 text-sm text-coral" role="alert">
                {note}
              </p>
            ) : null}
            <p className="mt-3 text-xs text-muted">Ana no usa un modelo de pago. La solicitud se queda en este dispositivo.</p>
          </section>
        </div>
      ) : null}
    </>
  );
}
