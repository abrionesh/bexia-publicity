import { useRef, useState } from "react";
import { aiImageUrl, channelsOf, galleryFor, mediaFromFile } from "@/lib/bexia/media";
import type { Channel, Post, PostMedia } from "@/lib/bexia/types";
import { cn } from "@/lib/cn";

const NETWORKS: { id: Channel; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
];

export function PieceMedia({
  post,
  name,
  open,
  onOpen,
  onChange,
}: {
  post: Post;
  name: string;
  open: boolean;
  onOpen: () => void;
  onChange: (patch: Partial<Pick<Post, "media" | "channels" | "channel" | "format">>) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [gallery, setGallery] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [askAi, setAskAi] = useState(false);
  const channels = channelsOf(post);
  const locked = post.status === "publicado";

  function toggle(id: Channel) {
    const has = channels.includes(id);
    const next = has ? channels.filter((item) => item !== id) : [...channels, id];
    if (next.length === 0) {
      setNote("Tiene que quedar al menos una red.");
      return;
    }
    setNote(next.length > 1 ? "Misma pieza, ajustada a cada red." : "");
    onChange({ channels: next });
  }

  async function onFile(file: File | undefined) {
    if (!file || locked) return;
    setBusy(true);
    setNote("");
    try {
      const media = await mediaFromFile(file);
      onChange({ media, format: media.kind === "video" ? "reel" : post.format === "reel" ? "imagen" : post.format });
      setNote(media.kind === "video" ? "Vídeo listo en este dispositivo. No se publica solo." : "Imagen lista. No se publica sola.");
      onOpen();
    } catch (error) {
      setNote(error instanceof Error ? error.message : "No se ha podido usar ese archivo.");
    } finally {
      setBusy(false);
    }
  }

  function useMedia(media: PostMedia, message: string) {
    if (locked) return;
    onChange({ media, format: media.kind === "video" ? "reel" : post.format === "reel" ? "imagen" : post.format });
    setNote(message);
    setGallery(false);
  }

  return (
    <div className="mt-4">
      <p className="text-sm font-medium">Redes de esta pieza</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {NETWORKS.map((item) => {
          const on = channels.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              disabled={locked}
              className={cn("min-h-11 rounded-full px-4 text-sm", on ? "bg-blue text-paper" : "border border-line bg-card text-ink")}
              onClick={() => toggle(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {channels.length > 1 ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {channels.map((item) => (
            <button
              key={item}
              type="button"
              className={cn(
                "min-h-11 rounded-full px-4 text-sm",
                post.channel === item ? "bg-mist text-blue" : "border border-line bg-card",
              )}
              onClick={() => onChange({ channel: item })}
            >
              Ver como {item === "instagram" ? "Instagram" : "Facebook"}
            </button>
          ))}
        </div>
      ) : null}
      <p className="mt-2 text-sm text-muted">
        Marcar la red aquí no la conecta. Solo indica para qué red está esta pieza. Conectar la cuenta se hace en Redes, después de aprobar.
      </p>
      <p className="mt-2 text-sm text-muted">
        Instagram va en vertical, con el texto completo y hasta cinco etiquetas. Facebook va más cuadrada, con dos etiquetas y un texto corto que remite a la web.
      </p>

      <div className="mt-4" id="pieza-archivo" hidden={!open}>
        <p className="text-sm font-medium">Imagen o vídeo</p>
        <div className="mt-2 flex flex-col gap-2">
          <button type="button" className="min-h-12 rounded-full bg-blue px-4 text-paper" disabled={locked || busy} onClick={() => input.current?.click()}>
            {busy ? "Preparando el archivo…" : "Subir imagen o vídeo"}
          </button>
          <button
            type="button"
            className="min-h-12 rounded-full border border-line bg-card px-4 text-blue"
            disabled={locked}
            onClick={() => setGallery((value) => !value)}
          >
            Elegir de la galería
          </button>
          <button
            type="button"
            className="min-h-12 rounded-full border border-line bg-card px-4 text-blue"
            disabled={locked || busy}
            onClick={() => setAskAi(true)}
          >
            Generar imagen con IA
          </button>
        </div>
        {askAi ? (
          <div className="mt-3 rounded-2xl bg-mist px-4 py-3 text-sm">
            <p>
              La imagen se pide fuera de este dispositivo, a un modelo gratuito. Solo enviamos el titular de la pieza, no tu web ni datos de clientes. No es una foto de tu local.
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                className="min-h-11 rounded-full bg-blue px-4 text-paper"
                disabled={locked || busy}
                onClick={() => {
                  useMedia(
                    { kind: "image", label: "Imagen generada", origin: "ia", remote: aiImageUrl(post.hook) },
                    "Imagen pedida. Revísala: no es una foto de tu local.",
                  );
                  setAskAi(false);
                }}
              >
                Pedir la imagen
              </button>
              <button type="button" className="min-h-11 rounded-full border border-line bg-card px-4" onClick={() => setAskAi(false)}>
                Ahora no
              </button>
            </div>
          </div>
        ) : null}
        <input
          ref={input}
          type="file"
          accept="image/*,video/*"
          className="sr-only"
          onChange={(event) => {
            void onFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        {gallery ? (
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {galleryFor(name).map((item) => (
              <li key={item.label}>
                <button type="button" className="w-full overflow-hidden rounded-xl border border-line" onClick={() => useMedia(item.media, `${item.label} de la galería. Sin fotos de terceros.`)}>
                  <img src={item.media.inline} alt="" className="aspect-[4/5] w-full object-cover" />
                  <span className="block px-2 py-1 text-sm">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-2 text-sm text-muted">
          La galería es de BexIA: formas propias, sin marcas ajenas. El vídeo no se genera, lo subes tú, y se queda en este dispositivo. Añadir un archivo no publica nada.
        </p>
        {post.media ? (
          <button
            type="button"
            className="mt-2 min-h-11 text-sm font-medium text-coral"
            disabled={locked}
            onClick={() => onChange({ media: null, format: post.media?.kind === "video" ? "imagen" : post.format })}
          >
            Quitar archivo
          </button>
        ) : null}
      </div>
      {note ? (
        <p className="mt-2 text-sm text-blue" role="status">
          {note}
        </p>
      ) : null}
    </div>
  );
}
