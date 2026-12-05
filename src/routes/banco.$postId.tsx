import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { ConfirmDialog } from "@/components/bexia/dialog";
import { DraftTools } from "@/components/bexia/draft-tools";
import { PostCard } from "@/components/bexia/post-card";
import { fieldClass } from "@/lib/bexia/labels";
import { postText, safetyIssues } from "@/lib/bexia/safety";
import { useBexia } from "@/lib/bexia/store";
import type { Post } from "@/lib/bexia/types";
import { formatWhen } from "@/lib/bexia/view";

export const Route = createFileRoute("/banco/$postId")({
  component: EditorPage,
});

function EditorPage() {
  const { postId } = Route.useParams();
  const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]!);
  const post = file.posts.find((item) => item.id === postId);
  const savePost = useBexia((state) => state.savePost);
  const revertPost = useBexia((state) => state.revertPost);
  const schedule = useBexia((state) => state.schedule);
  const [draft, setDraft] = useState<Pick<Post, "hook" | "caption" | "cta" | "hashtags" | "slides" | "layout" | "riskAccepted"> | null>(
    null,
  );
  const [saved, setSaved] = useState("");
  const [when, setWhen] = useState("");
  const [ask, setAsk] = useState(false);

  const signature = post ? `${post.hook}|${post.caption}|${post.status}|${post.versions.length}|${post.layout}` : "";

  useEffect(() => {
    if (!post) return;
    setDraft({
      hook: post.hook,
      caption: post.caption,
      cta: post.cta,
      hashtags: post.hashtags,
      slides: post.slides,
      layout: post.layout,
      riskAccepted: post.riskAccepted,
    });
  }, [postId, signature]);

  if (!post || !file.brand) {
    return (
      <Frame step={2}>
        <h1 className="font-display text-4xl text-blue">No está esta publicación</h1>
        <Link to="/banco" className="mt-4 inline-block text-blue">
          Volver al banco
        </Link>
      </Frame>
    );
  }

  const current = post;

  const form = draft ?? {
    hook: post.hook,
    caption: post.caption,
    cta: post.cta,
    hashtags: post.hashtags,
    slides: post.slides,
    layout: post.layout,
    riskAccepted: post.riskAccepted,
  };
  const preview = { ...post, ...form };
  const flags = safetyIssues(postText(preview));

  function persist(message: string) {
    savePost(current.id, form);
    setSaved(message);
  }

  return (
    <Frame step={2}>
      <Link to="/banco" className="text-sm text-blue">
        Volver al bloque
      </Link>
      <h1 className="mt-2 font-display text-4xl text-blue">Editar con calma</h1>
      <p className="mt-2 text-sm text-muted">Los cambios no se guardan solos. {form.caption.length} caracteres.</p>
      <div className="mt-4">
        <PostCard post={preview} name={file.brand.name} zone={file.brand.zone} />
      </div>
      <DraftTools postId={post.id} />
      <div className="mt-4">
        <p className="text-sm font-medium">Composición</p>
        <div className="mt-2 flex gap-2">
          {([0, 1, 2] as const).map((layout) => (
            <button
              key={layout}
              type="button"
              className={`min-h-11 flex-1 rounded-xl border ${form.layout === layout ? "border-blue bg-mist" : "border-line bg-card"}`}
              onClick={() => setDraft({ ...form, layout })}
            >
              {layout + 1}
            </button>
          ))}
        </div>
      </div>
      <label className="mt-4 block text-sm font-medium">
        Titular de la pieza
        <input
          className={`${fieldClass} mt-1`}
          value={form.hook}
          onChange={(event) => setDraft({ ...form, hook: event.target.value, riskAccepted: false })}
        />
      </label>
      <label className="mt-4 block text-sm font-medium">
        Texto
        <textarea
          className={`${fieldClass} mt-1 min-h-40 py-2`}
          maxLength={2200}
          value={form.caption}
          onChange={(event) => setDraft({ ...form, caption: event.target.value, riskAccepted: false })}
        />
      </label>
      <label className="mt-4 block text-sm font-medium">
        Llamada a la acción
        <input
          className={`${fieldClass} mt-1`}
          value={form.cta}
          onChange={(event) => setDraft({ ...form, cta: event.target.value, riskAccepted: false })}
        />
      </label>
      <label className="mt-4 block text-sm font-medium">
        Etiquetas, separadas por comas
        <input
          className={`${fieldClass} mt-1`}
          value={form.hashtags.join(", ")}
          onChange={(event) =>
            setDraft({
              ...form,
              hashtags: event.target.value
                .split(",")
                .map((tag) => tag.replace(/#/g, "").trim())
                .filter(Boolean)
                .slice(0, 8),
            })
          }
        />
      </label>
      {form.slides.length > 0 ? (
        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium">{post.format === "reel" ? "Frases del reel" : "Láminas"}</p>
          {form.slides.map((slide, index) => (
            <input
              key={`${post.id}-slide-${index}`}
              className={fieldClass}
              value={slide}
              onChange={(event) => {
                const slides = [...form.slides];
                slides[index] = event.target.value;
                setDraft({ ...form, slides, riskAccepted: false });
              }}
            />
          ))}
        </div>
      ) : null}
      {flags.length > 0 ? (
        <div className="mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep">
          {flags.map((flag) => (
            <p key={flag.code}>{flag.message}</p>
          ))}
          <label className="mt-3 flex items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 size-5"
              checked={form.riskAccepted}
              onChange={(event) => setDraft({ ...form, riskAccepted: event.target.checked })}
            />
            <span>Confirmo que esta afirmación figura en mi web y puedo respaldarla.</span>
          </label>
        </div>
      ) : null}
      {saved ? (
        <p className="mt-4 text-sm text-sage" role="status">
          {saved}
        </p>
      ) : null}
      <Button className="mt-3" onClick={() => persist("Texto guardado. Sigue en borrador hasta que lo apruebes.")}>
        Guardar cambios
      </Button>
      {post.versions.length > 0 ? (
        <div className="mt-6">
          <h2 className="font-display text-2xl text-blue">Versiones anteriores</h2>
          <ul className="mt-2 space-y-2">
            {post.versions.map((version, index) => (
              <li key={version.at} className="rounded-xl border border-line bg-card p-3 text-sm">
                <p className="text-muted">{formatWhen(version.at)}</p>
                <p className="mt-1 line-clamp-3 whitespace-pre-wrap">{version.caption}</p>
                <button type="button" className="mt-2 font-medium text-blue" onClick={() => revertPost(post.id, index)}>
                  Recuperar esta versión
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="mt-6 border-t border-line pt-4">
        <h2 className="font-display text-2xl text-blue">Hora</h2>
        <p className="text-sm text-muted">Solo si ya está aprobada y la red de este canal está conectada.</p>
        <input className={`${fieldClass} mt-2`} type="datetime-local" value={when} onChange={(event) => setWhen(event.target.value)} />
        <Button className="mt-3" variant="quiet" onClick={() => setAsk(true)} disabled={!when}>
          Programar esta hora
        </Button>
      </div>
      <ConfirmDialog
        open={ask}
        title="¿Programamos esta publicación?"
        body="No se publicará hasta que lo confirmes en el buzón. En esta demostración no sale sola a la red."
        confirmLabel="Programar"
        checkLabel="He revisado el texto y quiero dejarla a esta hora."
        onClose={() => setAsk(false)}
        onConfirm={() => {
          persist("Texto guardado.");
          const result = schedule(post.id, new Date(when).toISOString());
          setSaved(result.ok ? "Quedó programada. La verás en el buzón." : result.reason ?? "No se ha podido programar.");
          setAsk(false);
        }}
      />
    </Frame>
  );
}
