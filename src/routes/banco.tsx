import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button, buttonVariants } from "@/components/bexia/button";
import { ConfirmDialog } from "@/components/bexia/dialog";
import { DraftTools } from "@/components/bexia/draft-tools";
import { PieceMedia } from "@/components/bexia/piece-media";
import { PostCard } from "@/components/bexia/post-card";
import { BLOCKS, CHANNEL_LABEL } from "@/lib/bexia/labels";
import { channelsOf, viewFor } from "@/lib/bexia/media";
import { planById, usedApprovals } from "@/lib/bexia/plans";
import { postText, safetyIssues } from "@/lib/bexia/safety";
import { useBexia } from "@/lib/bexia/store";
import type { BlockId, Channel } from "@/lib/bexia/types";
import { visibleInBlock } from "@/lib/bexia/view";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/banco")({
  component: BancoPage,
});

function BancoPage() {
  const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]!);
  const plan = useBexia((state) => state.plan);
  const setBlock = useBexia((state) => state.setBlock);
  const approve = useBexia((state) => state.approve);
  const focusPost = useBexia((state) => state.focusPost);
  const regenerateOne = useBexia((state) => state.regenerateOne);
  const regenerateBlock = useBexia((state) => state.regenerateBlock);
  const savePost = useBexia((state) => state.savePost);
  const extendMonth = useBexia((state) => state.extendMonth);
  const setPiece = useBexia((state) => state.setPiece);
  const reuseFromGallery = useBexia((state) => state.reuseFromGallery);
  const [message, setMessage] = useState("");
  const [tone, setTone] = useState<"ok" | "bad">("ok");
  const [regenBlock, setRegenBlock] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  if (!file.brand || file.phase === "empty") {
    return (
      <Frame step={2}>
        <h1 className="font-display text-4xl text-blue">El banco está vacío</h1>
        <p className="mt-3">Primero confirma la marca. La primera publicación aparece en cuanto está lista.</p>
        <Link to="/brief" className={`${buttonVariants()} mt-6`}>
          Empezar por la web
        </Link>
      </Frame>
    );
  }

  if (file.phase === "brand" || file.posts.length === 0) {
    return (
      <Frame step={2}>
        <h1 className="font-display text-4xl text-blue">Falta generar el mes</h1>
        <p className="mt-3">El resumen de {file.brand.name} está listo. Genera los borradores cuando lo hayas revisado.</p>
        <Link to="/marca" className={`${buttonVariants()} mt-6`}>
          Volver al resumen
        </Link>
      </Frame>
    );
  }

  const blockPosts = visibleInBlock(file);
  const list = blockPosts;
  const post = list.find((item) => item.id === file.focusId) ?? list.find((item) => item.status === "borrador") ?? list[0] ?? null;
  const place = post ? list.findIndex((item) => item.id === post.id) : -1;
  const viewChannel = post?.channel ?? "instagram";
  const shown = post ? viewFor(post, viewChannel, file.brand.name) : null;
  const flags = shown ? safetyIssues(postText(shown)) : [];
  const allowance = planById(plan).approvals;
  const used = usedApprovals(file.posts);
  const limit = used >= allowance;

  function lookAs(id: Channel) {
    if (!post || post.status === "publicado") return;
    setPiece(post.id, { channel: id });
    showPiece();
  }

  function toggleHere() {
    if (!post || post.status === "publicado") return;
    const marked = channelsOf(post);
    const id = post.channel;
    if (marked.includes(id)) {
      if (marked.length === 1) return;
      const next = marked.filter((item) => item !== id);
      setPiece(post.id, { channels: next, channel: next[0] });
      return;
    }
    setPiece(post.id, { channels: [...marked, id], channel: id });
  }

  function showPiece() {
    window.setTimeout(() => {
      document.querySelector("#pieza")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 40);
  }

  function step(dir: 1 | -1) {
    if (post && place >= 0) {
      const next = list[place + dir];
      if (next) {
        focusPost(next.id);
        showPiece();
        return;
      }
    }
    const ids = BLOCKS.map((block) => block.id);
    const index = ids.indexOf(file.activeBlock);
    const block = ids[index + dir];
    if (block) {
      setBlock(block);
      showPiece();
    }
  }

  return (
    <Frame step={2}>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Banco · método BBB</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Revisa un bloque, no las veinte de golpe</h1>
      <p className="mt-3 text-sm text-muted" aria-live="polite">
        {file.phase === "generating"
          ? `Lista ${file.revealed} de ${file.posts.length}. Puedes revisar la primera mientras preparamos el resto.`
          : `${file.posts.length} borradores preparados. Aprobadas ${used} de ${allowance} en el plan ${planById(plan).name}.`}
      </p>
      {file.brand.source === "ejemplo" ? (
        <p className="mt-3 rounded-2xl bg-warn-soft px-4 py-3 text-sm text-warn">Contenido de ejemplo. No corresponde a un cliente real.</p>
      ) : (
        <p className="mt-3 text-sm text-muted">Redactado solo con los datos confirmados. Revísalo antes de aprobar.</p>
      )}
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-paper-2">
        <div className="h-full bg-sage" style={{ width: `${Math.round((file.revealed / file.posts.length) * 100)}%` }} />
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {BLOCKS.map((block) => (
          <button
            key={block.id}
            type="button"
            onClick={() => setBlock(block.id)}
            className={cn(
              "rounded-2xl border px-3 py-3 text-left",
              file.activeBlock === block.id ? "border-blue bg-blue text-paper" : "border-line bg-card text-ink",
            )}
          >
            <span className="block font-medium">{block.title}</span>
            <span className={cn("mt-1 block text-sm", file.activeBlock === block.id ? "text-paper/80" : "text-muted")}>{block.line}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button type="button" className="min-h-11 rounded-full border border-line bg-card px-4 text-sm" onClick={() => step(-1)}>
          Anterior
        </button>
        <p className="text-center text-sm text-muted">
          {post ? `${place + 1} de ${list.length}` : "0"} · {BLOCKS.find((block) => block.id === file.activeBlock)?.title}
        </p>
        <button type="button" className="min-h-11 rounded-full border border-line bg-card px-4 text-sm" onClick={() => step(1)}>
          Siguiente
        </button>
      </div>

      {shown && post ? (
        <div className="mt-6">
          <div className="mx-auto mb-3 flex max-w-sm flex-wrap gap-2" role="group" aria-label="Ver la pieza en una red">
            {(["instagram", "facebook", "tiktok", "google"] as Channel[]).map((id) => {
              const seeing = shown.channel === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={seeing}
                  className={cn("min-h-11 rounded-full px-4 text-sm", seeing ? "bg-blue text-paper" : "border border-line bg-card text-ink")}
                  onClick={() => lookAs(id)}
                >
                  {CHANNEL_LABEL[id]}
                </button>
              );
            })}
          </div>
          <p className="mx-auto mb-3 max-w-sm text-sm text-muted">
            Pulsa una red para ver la pieza así. No la incluye hasta que lo digas.
          </p>
          {post.status !== "publicado" &&
          (!channelsOf(post).includes(post.channel) || channelsOf(post).length > 1) ? (
            <button type="button" className="mx-auto mb-3 block min-h-11 text-sm font-medium text-blue" onClick={toggleHere}>
              {channelsOf(post).includes(post.channel) ? "Quitar esta red" : `Incluir en ${CHANNEL_LABEL[post.channel]}`}
            </button>
          ) : null}
          <PostCard
            key={`${post.id}-${shown.channel}`}
            post={shown}
            name={file.brand.name}
            zone={file.brand.zone}
            onMedia={() => {
              setMediaOpen(true);
              window.setTimeout(() => {
                document.getElementById("pieza-archivo")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }, 50);
            }}
          />
          {flags.length > 0 ? (
            <div className="mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep">
              {flags.map((flag) => (
                <p key={flag.code}>{flag.message}</p>
              ))}
              <label className="mt-3 flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 size-5"
                  checked={post.riskAccepted}
                  onChange={(event) => savePost(post.id, { riskAccepted: event.target.checked })}
                />
                <span>Confirmo que esta afirmación figura en mi web y puedo respaldarla.</span>
              </label>
            </div>
          ) : null}
          <div className="fixed inset-x-0 bottom-[4.5rem] z-20 border-t border-line bg-card/95 px-4 py-3 md:bottom-0 md:left-60">
            {message ? (
              <p className={cn("mb-2 text-sm", tone === "ok" ? "text-sage" : "text-coral")} role="status">
                {message}
              </p>
            ) : null}
            {post.status === "borrador" || post.status === "error" ? (
              <Button
                size="lg"
                className="w-full md:w-auto"
                disabled={flags.length > 0 && !post.riskAccepted}
                onClick={() => {
                  const result = approve(post.id);
                  if (!result.ok) {
                    setTone("bad");
                    setMessage(result.reason ?? "No se ha podido aprobar.");
                  } else {
                    setTone("ok");
                    setMessage("Quedó aprobada. No se ha publicado.");
                  }
                }}
              >
                {limit ? "Límite del plan alcanzado" : "Aprobar publicación"}
              </Button>
            ) : (
              <Button size="lg" className="w-full md:w-auto" variant="quiet" onClick={() => step(1)}>
                Siguiente
              </Button>
            )}
          </div>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Link to="/banco/$postId" params={{ postId: post.id }} className={buttonVariants({ variant: "quiet" })}>
              Editar texto
            </Link>
            <Button
              variant="ghost"
              disabled={post.status === "publicado"}
              onClick={() => {
                regenerateOne(post.id);
                setTone("ok");
                setMessage("Hay una versión nueva. La anterior queda en el historial.");
              }}
            >
              Otra versión
            </Button>
          </div>
          {limit && post.status === "borrador" ? (
            <Link to="/planes" className="mt-3 inline-block text-sm font-medium text-blue">
              Ver planes para aprobar más
            </Link>
          ) : null}
          <ul className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {list.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => focusPost(item.id)}
                  className={cn(
                    "min-h-11 min-w-11 rounded-full border px-3 text-sm",
                    item.id === post.id ? "border-blue bg-mist text-blue" : "border-line bg-card",
                    item.status === "aprobado" && item.id !== post.id && "text-sage",
                  )}
                >
                  {index + 1}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-2 border-t border-line pt-4">
            <button type="button" className="min-h-11 text-left font-medium text-blue" onClick={() => setMediaOpen((open) => !open)}>
              {mediaOpen ? "Ocultar imagen y redes" : "Imagen, vídeo y redes"}
            </button>
            <button type="button" className="min-h-11 text-left font-medium text-blue" onClick={() => setToolsOpen((open) => !open)}>
              {toolsOpen ? "Ocultar la redacción" : "Cambiar la redacción"}
            </button>
          </div>
          {mediaOpen ? (
            <PieceMedia
              post={post}
              name={file.brand.name}
              open
              onOpen={() => setMediaOpen(true)}
              onChange={(patch) => setPiece(post.id, patch)}
            />
          ) : null}
          {toolsOpen ? <DraftTools postId={post.id} /> : null}
        </div>
      ) : (
        <p className="mt-6 text-muted">Este bloque todavía se está preparando.</p>
      )}

      <div className="mt-8 flex flex-col gap-2 border-t border-line pt-4 text-sm">
        <button type="button" className="min-h-11 text-left font-medium text-blue" onClick={() => setGalleryOpen((open) => !open)}>
          {galleryOpen ? "Ocultar la galería" : `Galería de piezas anteriores${(file.archive ?? []).length ? ` (${file.archive.length})` : ""}`}
        </button>
        {galleryOpen ? (
          <div className="space-y-2">
            <p className="text-muted">
              Generar otro mes no borra lo anterior. Usar una pieza la copia en la que estás viendo y la deja también aquí.
            </p>
            {(file.archive ?? []).length === 0 ? (
              <p className="text-muted">Todavía no hay piezas guardadas. Aparecerán cuando generes el mes de nuevo.</p>
            ) : (
              (file.archive ?? []).map((item) => (
                <article key={item.id} className="rounded-2xl border border-line bg-card p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-coral">{CHANNEL_LABEL[item.channel]}</p>
                  <p className="mt-1 font-medium">{item.hook}</p>
                  <p className="mt-1 line-clamp-2 text-muted">{item.caption}</p>
                  <button
                    type="button"
                    className="mt-2 min-h-11 font-medium text-blue"
                    onClick={() => {
                      const result = reuseFromGallery(item.id);
                      setTone(result.ok ? "ok" : "bad");
                      setMessage(result.ok ? "Pieza reutilizada en la que estás viendo. La galería la conserva." : result.reason ?? "No se ha podido usar.");
                    }}
                  >
                    Usar en esta pieza
                  </button>
                </article>
              ))
            )}
          </div>
        ) : null}
        <button type="button" className="text-left font-medium text-blue" onClick={() => setRegenBlock(true)}>
          Regenerar este bloque
        </button>
        {plan === "pro" && file.posts.length < 40 ? (
          <button type="button" className="text-left font-medium text-blue" onClick={() => extendMonth()}>
            Preparar las otras 20 del plan Pro
          </button>
        ) : null}
        <Link to="/buzon" className="text-muted">
          Ir al buzón cuando hayas aprobado alguna
        </Link>
      </div>
      <div className="h-28" />
      <ConfirmDialog
        open={regenBlock}
        title="Regenerar el bloque"
        body="Los borradores de este bloque cambian. Las ya publicadas no se tocan."
        confirmLabel="Solo borradores"
        extraLabel="Incluir aprobadas"
        onClose={() => setRegenBlock(false)}
        onConfirm={() => {
          regenerateBlock(file.activeBlock as BlockId, false);
          setRegenBlock(false);
        }}
        onExtra={() => {
          regenerateBlock(file.activeBlock as BlockId, true);
          setRegenBlock(false);
        }}
      />
    </Frame>
  );
}
