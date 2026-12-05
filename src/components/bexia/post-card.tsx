import { useEffect, useState } from "react";
import { Bookmark, Heart, MessageCircle, Play, Send } from "lucide-react";
import { originLine } from "@/lib/bexia/ai/catalog";
import { FORMAT_LABEL, STATUS_LABEL } from "@/lib/bexia/labels";
import { galleryFor, readBlobUrl } from "@/lib/bexia/media";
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

function initial(name: string) {
  return (name.trim()[0] ?? "B").toUpperCase();
}

function Shot({
  url,
  failed,
  video,
  onFail,
  className,
}: {
  url: string;
  failed: boolean;
  video: boolean;
  onFail: () => void;
  className?: string;
}) {
  if (!url || failed) return null;
  if (video) return <video src={url} className={cn("absolute inset-0 h-full w-full object-cover", className)} controls playsInline />;
  return <img src={url} alt="" className={cn("absolute inset-0 h-full w-full object-cover", className)} onError={onFail} />;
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
  const free = !post.media;
  const plates = galleryFor(name);
  const plate = plates[[...post.id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % plates.length]!;
  const { url, failed, setFailed } = useMediaUrl(post.media ?? plate.media);
  const showMedia = Boolean(url) && !failed;
  const mark = initial(name);

  return (
    <article id="pieza" className="mx-auto w-full max-w-sm scroll-mt-4">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        {onMedia ? (
          <button type="button" className="min-h-11 rounded-full bg-paper-2 px-4 text-ink" onClick={onMedia}>
            Añadir imagen
          </button>
        ) : (
          <span className="rounded-full bg-paper-2 px-3 py-1 text-ink">{FORMAT_LABEL[post.format]}</span>
        )}
        <span className={cn("rounded-full px-3 py-1", statusTone[post.status])}>{STATUS_LABEL[post.status]}</span>
      </div>

      {post.channel === "tiktok" ? (
        <TikTokFrame post={post} name={name} mark={mark} showMedia={showMedia} url={url} failed={failed} onFail={() => setFailed(true)} />
      ) : post.channel === "google" ? (
        <GoogleFrame post={post} name={name} zone={zone} showMedia={showMedia} url={url} failed={failed} onFail={() => setFailed(true)} />
      ) : post.channel === "facebook" ? (
        <FacebookFrame post={post} name={name} mark={mark} showMedia={showMedia} url={url} failed={failed} onFail={() => setFailed(true)} />
      ) : (
        <InstagramFrame
          post={post}
          name={name}
          mark={mark}
          current={current}
          slides={slides}
          slide={slide}
          setSlide={setSlide}
          showMedia={showMedia}
          url={url}
          failed={failed}
          onFail={() => setFailed(true)}
        />
      )}

      <p className="mt-2 text-sm text-muted">{originLine(post)}</p>
      {free ? (
        <p className="mt-1 text-sm text-muted">Imagen gratuita de BexIA para componer la pieza. No es una foto del negocio. Puedes cambiarla.</p>
      ) : post.media ? (
        <p className="mt-1 text-sm text-muted">
          {post.media.origin === "ia" ? "Imagen de un modelo gratuito. Revísala." : post.media.origin === "galeria" ? "Galería de BexIA." : "Archivo de este dispositivo."}{" "}
          {post.media.label}
        </p>
      ) : null}
    </article>
  );
}

function InstagramFrame({
  post,
  name,
  mark,
  current,
  slides,
  slide,
  setSlide,
  showMedia,
  url,
  failed,
  onFail,
}: {
  post: Post;
  name: string;
  mark: string;
  current: string;
  slides: string[];
  slide: number;
  setSlide: (index: number) => void;
  showMedia: boolean;
  url: string;
  failed: boolean;
  onFail: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card text-ink">
      <div className="flex items-center gap-3 px-3 py-2">
        <span className="grid size-9 place-items-center rounded-full bg-blue text-sm text-paper">{mark}</span>
        <span className="min-w-0 truncate text-sm font-medium">{name}</span>
      </div>
      <div className={cn("relative aspect-[4/5]", showMedia ? "bg-blue-deep" : post.layout === 0 ? "bg-blue text-paper" : "bg-paper text-blue")}>
        <Shot url={url} failed={failed} video={post.media?.kind === "video"} onFail={onFail} />
        {!showMedia ? (
          <div className="flex h-full flex-col justify-end p-4">
            <p className="font-display text-3xl leading-none">{post.format === "carrusel" ? current : post.hook}</p>
          </div>
        ) : null}
        {post.format === "carrusel" && slides.length > 1 ? (
          <div className="absolute inset-x-0 bottom-2 flex justify-center">
            {slides.map((item, index) => (
              <button key={`${item}-${index}`} type="button" aria-label={`Lámina ${index + 1}`} className="grid size-11 place-items-center" onClick={() => setSlide(index)}>
                <span className={cn("size-2.5 rounded-full", index === slide ? "bg-paper" : "bg-paper/50")} />
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="flex gap-3 px-3 py-2 text-ink" aria-hidden="true">
        <Heart className="size-5" />
        <MessageCircle className="size-5" />
        <Send className="size-5" />
        <Bookmark className="ml-auto size-5" />
      </div>
      <p className="px-3 pb-3 text-sm">
        <span className="font-medium">{name} </span>
        <span className="whitespace-pre-wrap">{post.caption}</span>
      </p>
      {post.hashtags.length > 0 ? <p className="px-3 pb-3 text-sm text-blue">{post.hashtags.map((tag) => `#${tag}`).join(" ")}</p> : null}
      <p className="px-3 pb-3 text-xs text-muted">Vista previa. No es la aplicación de Instagram.</p>
    </div>
  );
}

function FacebookFrame({
  post,
  name,
  mark,
  showMedia,
  url,
  failed,
  onFail,
}: {
  post: Post;
  name: string;
  mark: string;
  showMedia: boolean;
  url: string;
  failed: boolean;
  onFail: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card text-ink">
      <div className="flex items-center gap-3 px-3 py-3">
        <span className="grid size-10 place-items-center rounded-full bg-blue text-paper">{mark}</span>
        <span>
          <span className="block text-sm font-medium">{name}</span>
          <span className="block text-xs text-muted">Publicación</span>
        </span>
      </div>
      <p className="whitespace-pre-wrap px-3 pb-3 text-sm">{post.caption}</p>
      <div className={cn("relative aspect-square", showMedia ? "bg-blue-deep" : "bg-paper")}>
        <Shot url={url} failed={failed} video={post.media?.kind === "video"} onFail={onFail} />
        {!showMedia ? <p className="p-4 font-display text-3xl leading-none text-blue">{post.hook}</p> : null}
      </div>
      {post.hashtags.length > 0 ? <p className="px-3 pt-3 text-sm text-blue">{post.hashtags.map((tag) => `#${tag}`).join(" ")}</p> : null}
      <p className="px-3 py-3 text-xs text-muted">Vista previa. No es la aplicación de Facebook.</p>
    </div>
  );
}

function TikTokFrame({
  post,
  name,
  mark,
  showMedia,
  url,
  failed,
  onFail,
}: {
  post: Post;
  name: string;
  mark: string;
  showMedia: boolean;
  url: string;
  failed: boolean;
  onFail: () => void;
}) {
  return (
    <div className="relative mx-auto aspect-[9/16] w-[17rem] overflow-hidden rounded-2xl bg-blue-deep text-paper">
      <Shot url={url} failed={failed} video={post.media?.kind === "video"} onFail={onFail} />
      {!showMedia ? <div className="absolute inset-0 bg-gradient-to-b from-blue via-blue-deep to-blue-deep" /> : <div className="absolute inset-0 bg-gradient-to-t from-blue-deep via-transparent to-transparent" />}
      <p className="absolute left-3 top-3 flex items-center gap-1 text-xs">
        <Play className="size-3" aria-hidden="true" />
        Guion, no un vídeo publicado
      </p>
      <div className="absolute bottom-4 left-3 right-12">
        <p className="text-sm font-medium">@{name.replace(/\s+/g, "").slice(0, 18).toLowerCase()}</p>
        <p className="mt-2 font-display text-2xl leading-tight">{post.hook}</p>
        <p className="mt-2 line-clamp-3 text-sm">{post.caption}</p>
        {post.hashtags.length > 0 ? <p className="mt-2 text-xs">{post.hashtags.map((tag) => `#${tag}`).join(" ")}</p> : null}
      </div>
      <div className="absolute bottom-6 right-2 grid justify-items-center gap-3 text-xs" aria-hidden="true">
        <span className="grid size-9 place-items-center rounded-full bg-paper text-blue">{mark}</span>
        <Heart className="size-6" />
        <MessageCircle className="size-6" />
        <Send className="size-6" />
      </div>
    </div>
  );
}

function GoogleFrame({
  post,
  name,
  zone,
  showMedia,
  url,
  failed,
  onFail,
}: {
  post: Post;
  name: string;
  zone: string;
  showMedia: boolean;
  url: string;
  failed: boolean;
  onFail: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card text-ink">
      <p className="px-3 pt-3 text-xs font-medium uppercase tracking-wide text-muted">Ficha de Google</p>
      <div className={cn("relative mt-2 aspect-video", showMedia ? "bg-blue-deep" : "bg-paper")}>
        <Shot url={url} failed={failed} video={false} onFail={onFail} />
        {!showMedia ? <p className="p-4 font-display text-3xl leading-none text-blue">{post.hook}</p> : null}
      </div>
      <div className="px-3 py-3">
        <p className="font-medium">{name}</p>
        {zone ? <p className="text-sm text-muted">{zone}</p> : null}
        <p className="mt-2 whitespace-pre-wrap text-sm">{post.caption}</p>
        <p className="mt-3 inline-flex min-h-11 items-center rounded-full bg-blue px-4 text-sm text-paper">{post.cta}</p>
        <p className="mt-3 text-xs text-muted">Vista previa de la ficha. No se publica en Google hasta que tú lo confirmes.</p>
      </div>
    </div>
  );
}
