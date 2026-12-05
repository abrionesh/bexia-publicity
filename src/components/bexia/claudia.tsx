import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/bexia/button";
import { fieldClass } from "@/lib/bexia/labels";
import { useBexia } from "@/lib/bexia/store";

const WHEN = ["Mañana por la mañana", "Mañana por la tarde", "Esta semana", "La semana que viene"];

const REPLIES: { id: string; label: string; keys: string[]; text: string }[] = [
  {
    id: "funciona",
    label: "Cómo funciona",
    keys: ["funciona", "cómo", "como", "web", "nombre", "borrador"],
    text: "Pegas la web o el nombre. Revisas el resumen y generas 20 borradores. Los apruebas tú. Aprobar no publica.",
  },
  {
    id: "precio",
    label: "Precio",
    keys: ["precio", "cuánto", "cuanto", "cuesta", "plan", "euro", "€"],
    text: "La muestra es 0 € y deja aprobar 3. Básico, 39 € al mes, 47,19 € con IVA. Pro, 79 €, 95,59 € con IVA. Cancelas cuando quieras. Aquí no se cobra.",
  },
  {
    id: "publicar",
    label: "Publicar",
    keys: ["publicar", "publica", "aprobar", "programar", "redes"],
    text: "Nada sale solo. Aprobar guarda la pieza. Programar elige un hueco. Publicar pide un sí en ese momento. Las redes se conectan después, en Redes.",
  },
  {
    id: "imagen",
    label: "La imagen",
    keys: ["imagen", "foto", "vídeo", "video"],
    text: "Si no subes una foto, se ve una imagen gratuita de BexIA. No es una foto de tu negocio. Puedes cambiarla en la pieza.",
  },
];

const GREETING = "Soy Claudia. Puedes escribirme o hablarme. Resuelvo dudas y anoto una cita. No confirmo la hora sola y no publico nada.";

type Turn = { from: "claudia" | "tu"; text: string };

type Heard = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };

type Ear = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: Heard) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

function earCtor() {
  if (typeof window === "undefined") return null;
  const host = window as Window & { SpeechRecognition?: new () => Ear; webkitSpeechRecognition?: new () => Ear };
  return host.SpeechRecognition ?? host.webkitSpeechRecognition ?? null;
}

function validContact(value: string) {
  const text = value.trim();
  if (text.includes("@") && text.includes(".")) return true;
  return text.replace(/\D/g, "").length >= 9;
}

function replyFor(raw: string) {
  const text = raw.toLowerCase();
  if (/cita|reun|llamad|quedar|agenda/.test(text)) {
    return "Dime cuándo te va bien y un teléfono o correo. La cita queda solicitada, no confirmada.";
  }
  const found = REPLIES.find((item) => item.keys.some((key) => text.includes(key)));
  if (found) return found.text;
  return "Eso no lo tengo por escrito. Pregúntame el precio, cómo funciona, publicar o pide una cita. No invento el resto.";
}

export function Claudia() {
  const addAppointment = useBexia((state) => state.addAppointment);
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Turn[]>([{ from: "claudia", text: GREETING }]);
  const [booking, setBooking] = useState(false);
  const [name, setName] = useState("");
  const [when, setWhen] = useState(WHEN[0]!);
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("");
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [hearing, setHearing] = useState(false);
  const [voice, setVoice] = useState(true);
  const voiceOn = useRef(true);
  const ear = useRef<Ear | null>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    voiceOn.current = voice;
  }, [voice]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines, open]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      ear.current?.stop();
    };
  }, []);

  function speak(text: string) {
    if (!voiceOn.current || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const line = new SpeechSynthesisUtterance(text);
    line.lang = "es-ES";
    line.rate = 1;
    window.speechSynthesis.speak(line);
  }

  function answer(raw: string) {
    const text = raw.trim();
    if (!text) return;
    const wantsCita = /cita|reun|llamad|quedar|agenda/.test(text.toLowerCase());
    const pointed = booking && validContact(text) && !wantsCita;
    const next = pointed
      ? "He apuntado el contacto. Revisa el nombre y cuándo, y pulsa Anotar la cita."
      : replyFor(text);
    setLines((current) => [...current, { from: "tu", text } satisfies Turn, { from: "claudia", text: next } satisfies Turn].slice(-8));
    setNote("");
    setDraft("");
    if (wantsCita) setBooking(true);
    else if (!booking) setBooking(false);
    if (booking && validContact(text)) setContact(text);
    const slot = WHEN.find((item) => text.toLowerCase().includes(item.toLowerCase()));
    if (slot) setWhen(slot);
    speak(next);
  }

  function close() {
    ear.current?.stop();
    window.speechSynthesis?.cancel();
    setHearing(false);
    setOpen(false);
  }

  function toggleEar() {
    const Ctor = earCtor();
    if (!Ctor) {
      setNote("Este navegador no dicta. Puedes escribir.");
      return;
    }
    if (hearing) {
      ear.current?.stop();
      setHearing(false);
      return;
    }
    const mic = ear.current ?? new Ctor();
    ear.current = mic;
    mic.lang = "es-ES";
    mic.interimResults = true;
    mic.continuous = false;
    mic.onresult = (event) => {
      let final = "";
      let partial = "";
      for (let index = 0; index < event.results.length; index += 1) {
        const piece = event.results[index];
        const words = piece?.[0]?.transcript ?? "";
        if (piece?.isFinal) final += words;
        else partial += words;
      }
      if (partial) setDraft(partial);
      if (final.trim()) answer(final);
    };
    mic.onerror = () => {
      setHearing(false);
      setNote("No he podido oírte. Puedes escribir.");
    };
    mic.onend = () => setHearing(false);
    try {
      mic.start();
      setHearing(true);
      setNote("");
    } catch {
      setNote("El micrófono no ha arrancado. Puedes escribir.");
    }
  }

  function submit() {
    if (!validContact(contact)) {
      const warning = "Escribe un teléfono o un correo. Sin eso no podemos responderte.";
      setNote(warning);
      speak(warning);
      return;
    }
    addAppointment({ name, when, contact, topic });
    const done = "Cita anotada en este dispositivo. No está confirmada: es una solicitud. La verás en Ayuda.";
    setLines((current) => [...current, { from: "claudia", text: done } satisfies Turn].slice(-8));
    setName("");
    setContact("");
    setTopic("");
    setBooking(false);
    setNote("");
    speak(done);
  }

  return (
    <>
      <button
        type="button"
        className="fixed bottom-20 right-4 z-40 min-h-11 rounded-full bg-blue px-4 text-sm font-medium text-paper shadow-md md:bottom-6 md:right-6"
        onClick={() => {
          setOpen(true);
          speak(lines[lines.length - 1]?.text || GREETING);
        }}
      >
        Claudia
      </button>
      {open ? (
        <div className="fixed inset-0 z-40 bg-blue-deep/40" onClick={close}>
          <section
            role="dialog"
            aria-labelledby="claudia-titulo"
            className="absolute inset-x-4 bottom-24 flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border border-line bg-card p-4 shadow-lg md:inset-x-auto md:bottom-20 md:right-6 md:w-96"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-coral">Voz y texto</p>
                <h2 id="claudia-titulo" className="font-display text-2xl text-blue">
                  Claudia
                </h2>
              </div>
              <button type="button" className="min-h-11 px-2 text-sm text-blue" onClick={close}>
                Cerrar
              </button>
            </div>
            <div ref={log} className="mt-3 max-h-40 space-y-2 overflow-y-auto" aria-live="polite">
              {lines.map((line, index) => (
                <p key={`${line.from}-${index}`} className={line.from === "claudia" ? "text-sm" : "text-sm text-muted"}>
                  <span className="font-medium">{line.from === "claudia" ? "Claudia" : "Tú"}: </span>
                  {line.text}
                </p>
              ))}
            </div>
            <form
              className="mt-3 flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                answer(draft);
              }}
            >
              <label className="sr-only" htmlFor="claudia-texto">
                Escribe a Claudia
              </label>
              <input
                id="claudia-texto"
                className={fieldClass}
                value={draft}
                placeholder={hearing ? "Te escucho…" : "Escribe o pulsa Hablar"}
                onChange={(event) => setDraft(event.target.value)}
              />
              <button type="submit" className="min-h-11 shrink-0 rounded-full bg-blue px-4 text-sm text-paper">
                Enviar
              </button>
            </form>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className={`min-h-11 rounded-full px-4 text-sm ${hearing ? "bg-coral text-paper" : "border border-line"}`}
                aria-pressed={hearing}
                onClick={toggleEar}
              >
                {hearing ? "Escuchando…" : "Hablar"}
              </button>
              <button
                type="button"
                className={`min-h-11 rounded-full px-4 text-sm ${voice ? "bg-mist text-blue" : "border border-line"}`}
                aria-pressed={voice}
                onClick={() => {
                  const next = !voice;
                  setVoice(next);
                  voiceOn.current = next;
                  if (!next) window.speechSynthesis?.cancel();
                }}
              >
                {voice ? "Voz activada" : "Voz en silencio"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {REPLIES.map((item) => (
                <button key={item.id} type="button" className="min-h-11 rounded-full border border-line px-3 text-sm" onClick={() => answer(item.label)}>
                  {item.label}
                </button>
              ))}
              <button type="button" className="min-h-11 rounded-full bg-blue px-3 text-sm text-paper" onClick={() => answer("Quiero una cita")}>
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
            <p className="mt-3 text-xs text-muted">
              Si hablas, el navegador puede enviar el audio a su reconocimiento. BexIA no lo guarda. La voz de Claudia suena en este dispositivo.
            </p>
          </section>
        </div>
      ) : null}
    </>
  );
}
