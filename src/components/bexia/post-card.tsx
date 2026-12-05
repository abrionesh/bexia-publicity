import { useState } from "react";
import { Play } from "lucide-react";
import { originLine } from "@/lib/bexia/ai/catalog";
import { CHANNEL_LABEL, FORMAT_LABEL, STATUS_LABEL } from "@/lib/bexia/labels";
import type { Post } from "@/lib/bexia/types";
import { cn } from "@/lib/cn";

const statusTone: Record<Post["status"], string> = {
  borrador: "bg-paper-2 text-ink",
  aprobado: "bg-sage-soft text-sage",
  programado: "bg-mist text-blue",
  publicado: "bg-sage text-paper",
  error: "bg-coral-soft text-coral-deep",
};

export function PostCard({ post, name, zone }: { post: Post; name: string; zone: string }) {
  const [slide, setSlide] = useState(0);
  const slides = post.slides.length > 0 ? post.slides : [post.hook];
  const current = slides[Math.min(slide, slides.length - 1)] ?? post.hook;

  return (
    <article className="mx-auto w-full max-w-sm">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-blue px-3 py-1 text-paper">{CHANNEL_LABEL[post.channel]}</span>
        <span className="rounded-full bg-paper-2 px-3 py-1 text-ink">{FORMAT_LABEL[post.format]}</span>
        <span className={cn("rounded-full px-3 py-1", statusTone[post.status])}>{STATUS_LABEL[post.status]}</span>
      </div>
      <div
        className={cn(
          "flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl border border-line p-5",
          post.layout === 0 && "bg-blue text-paper",
          post.layout === 1 && "bg-card text-blue",
          post.layout === 2 && "bg-card text-ink",
        )}
      >
        {post.layout === 2 ? <div className="-mx-5 -mt-5 mb-4 h-3 bg-coral" /> : null}
        <div>
          <p className={cn("text-sm uppercase tracking-wide", post.layout === 0 ? "text-paper/80" : "text-sage")}>
            {post.block === "beneficio" ? "Beneficio" : post.block === "barrera" ? "Barrera" : "Búsqueda"}
          </p>
          <h3 className="mt-3 font-display text-4xl leading-none">{post.layout === 1 ? post.hook : current}</h3>
          {post.layout === 1 ? <p className="mt-4 text-base text-ink">{current}</p> : null}
        </div>
        <div>
          {post.format === "reel" ? (
            <p className={cn("mb-3 flex items-center gap-2 text-sm", post.layout === 0 ? "text-paper" : "text-muted")}>
              <Play className="size-4" aria-hidden="true" />
              Guion de reel, no un vídeo publicado
            </p>
          ) : null}
          {post.format === "carrusel" && slides.length > 1 ? (
            <div className="mb-3 flex items-center gap-2">
              {slides.map((item, index) => (
                <button
                  key={`${item}-${index}`}
                  type="button"
                  aria-label={`Lámina ${index + 1}`}
                  onClick={() => setSlide(index)}
                  className={cn(
                    "size-3 rounded-full",
                    index === slide ? "bg-coral" : post.layout === 0 ? "bg-paper/40" : "bg-line",
                  )}
                />
              ))}
            </div>
          ) : null}
          <p className={cn("text-sm", post.layout === 0 ? "text-paper" : "text-muted")}>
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
    </article>
  );
}
