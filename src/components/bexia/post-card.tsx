import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { originLine } from "@/lib/bexia/ai/catalog";
import { CHANNEL_LABEL, FORMAT_LABEL, STATUS_LABEL } from "@/lib/bexia/labels";
import { readBlobUrl } from "@/lib/bexia/media";
import type { Post, PostMedia } from "@/lib/bexia/types";
import { cn } from "@/lib/cn";

const statusTone: Record<Post["status"], string> = {
  borrador: "bg-paper-2 text-ink",
  aprobado: "bg-sage-soft text-sage",
  programado: "bg-mist text-blue",
  publicado: "bg-sage text-paper",
  error: "bg-coral-soft text-coral-deep",
};

function useMediaUrl(media: PostMedia | null | undefined) {
  const direct = media?.inline || media?.remote || "";
  const [url, setUrl] = useState(direct);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
    if (media?.inline || media?.remote) {
      setUrl(media.inline || media.remote || "");
      return;
    }
    if (!media?.ref) {
      setUrl("");
      return;
    }
    let alive = true;
    let created = "";
    void readBlobUrl(media.ref)
      .then((objectUrl) => {
        if (!alive || !objectUrl) return;
        created = objectUrl;
        setUrl(objectUrl);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
      if (created) URL.revokeObjectURL(created);
    };
  }, [media?.inline, media?.remote, media?.ref]);
  return { url, failed, setFailed };
}

export function PostCard({
  post,
  name,
  zone,
  onMedia,
}: {
  post: Post;
  name: string;
  zone: string;
  onMedia?: () => void;
}) {
  const [slide, setSlide] = useState(0);
  const slides = post.slides.length > 0 ? post.slides : [post.hook];
  const current = slides[Math.min(slide, slides.length - 1)] ?? post.hook;
  const { url, failed, setFailed } = useMediaUrl(post.media);
  const showMedia = Boolean(url) && !failed;

  return (
    <article className="mx-auto w-full max-w-sm">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-blue px-3 py-1 text-paper">{CHANNEL_LABEL[post.channel]}</span>
        {onMedia ? (
          <button type="button" className="min-h-11 rounded-full bg-paper-2 px-4 text-ink" onClick={onMedia}>
            Añadir imagen
          </button>
        ) : (
          <span className="rounded-full bg-paper-2 px-3 py-1 text-ink">{FORMAT_LABEL[post.format]}</span>
        )}
        <span className={cn("rounded-full px-3 py-1", statusTone[post.status])}>{STATUS_LABEL[post.status]}</span>
      </div>
      <div
        className={cn(
          "relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line p-5",
          post.channel === "facebook" ? "aspect-square" : "aspect-[4/5]",
          !showMedia && post.layout === 0 && "bg-blue text-paper",
          !showMedia && post.layout === 1 && "bg-card text-blue",
          !showMedia && post.layout === 2 && "bg-card text-ink",
          showMedia && "text-paper",
        )}
      >
        {showMedia && post.media?.kind === "video" ? (
          <video src={url} className="absolute inset-0 h-full w-full object-cover" controls playsInline />
        ) : null}
        {showMedia && post.media?.kind !== "video" ? (
          <img src={url} alt="" className="absolute inset-0 h-full w-full object-cover" onError={() => setFailed(true)} />
        ) : null}
        {showMedia && post.media?.kind !== "video" ? <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-deep/80 via-transparent to-blue-deep/30" /> : null}
        {!showMedia && post.layout === 2 ? <div className="-mx-5 -mt-5 mb-4 h-3 bg-coral" /> : null}
        <div className={cn("relative", showMedia && "pointer-events-none")}>
          <p className={cn("text-sm uppercase tracking-wide", !showMedia && post.layout === 0 ? "text-paper/80" : "text-sage", showMedia && "text-paper")}>
            {post.block === "beneficio" ? "Beneficio" : post.block === "barrera" ? "Barrera" : "Búsqueda"}
          </p>
          <h3 className="mt-3 font-display text-4xl leading-none">{post.layout === 1 && !showMedia ? post.hook : current}</h3>
          {post.layout === 1 && !showMedia ? <p className="mt-4 text-base text-ink">{current}</p> : null}
        </div>
        <div className={cn("relative", showMedia && "pointer-events-none")}>
          {post.format === "reel" && !showMedia ? (
            <p className={cn("mb-3 flex items-center gap-2 text-sm", post.layout === 0 ? "text-paper" : "text-muted")}>
              <Play className="size-4" aria-hidden="true" />
              Guion de reel, no un vídeo publicado
            </p>
          ) : null}
          {failed ? <p className="mb-3 text-sm">No se ha podido mostrar el archivo.</p> : null}
          {post.format === "carrusel" && slides.length > 1 && !showMedia ? (
            <div className="mb-3 flex items-center gap-1">
              {slides.map((item, index) => (
                <button
                  key={`${item}-${index}`}
                  type="button"
                  aria-label={`Lámina ${index + 1}`}
                  onClick={() => setSlide(index)}
                  className="grid size-11 place-items-center"
                >
                  <span
                    className={cn(
                      "size-3 rounded-full",
                      index === slide ? "bg-coral" : post.layout === 0 ? "bg-paper/40" : "bg-line",
                    )}
                  />
                </button>
              ))}
            </div>
          ) : null}
          <p className={cn("text-sm", !showMedia && post.layout === 0 ? "text-paper" : "text-muted", showMedia && "text-paper")}>
            {name}
            {zone ? ` · ${zone}` : ""}
          </p>
        </div>
      </div>
      <p className="mt-4 whitespace-pre-wrap text-base text-ink">{post.caption}</p>
      {post.hashtags.length > 0 ? (
        <p className="mt-3 text-sm text-muted">{post.hashtags.map((tag) => `#${tag}`).join(" ")}</p>
      ) : null}
      <p className="mt-2 text-sm text-sage">Llamada: {post.cta}</p>
      <p className="mt-1 text-sm text-muted">{originLine(post)}</p>
      {post.media ? (
        <p className="mt-1 text-sm text-muted">
          {post.media.origin === "ia" ? "Imagen de un modelo gratuito. Revísala." : post.media.origin === "galeria" ? "Galería de BexIA." : "Archivo de este dispositivo."}{" "}
          {post.media.label}
        </p>
      ) : null}
    </article>
  );
}