import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button, buttonVariants } from "@/components/bexia/button";
import { ConfirmDialog } from "@/components/bexia/dialog";
import { DraftTools } from "@/components/bexia/draft-tools";
import { PieceMedia } from "@/components/bexia/piece-media";
import { PostCard } from "@/components/bexia/post-card";
import { BLOCKS } from "@/lib/bexia/labels";
import { channelsOf, viewFor } from "@/lib/bexia/media";
import { planById, usedApprovals } from "@/lib/bexia/plans";
import { postText, safetyIssues } from "@/lib/bexia/safety";
import { useBexia } from "@/lib/bexia/store";
import type { BlockId } from "@/lib/bexia/types";
import { currentPost, visibleInBlock } from "@/lib/bexia/view";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/banco")({
  component: BancoPage,
});

function BancoPage() {
  const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]!);
  const plan = useBexia((state) => state.plan);
  const setBlock = useBexia((state) => state.setBlock);
  const approve = useBexia((state) => state.approve);
  const focusNext = useBexia((state) => state.focusNext);
  const focusPost = useBexia((state) => state.focusPost);
  const regenerateOne = useBexia((state) => state.regenerateOne);
  const regenerateBlock = useBexia((state) => state.regenerateBlock);
  const savePost = useBexia((state) => state.savePost);
  const extendMonth = useBexia((state) => state.extendMonth);
  const setPiece = useBexia((state) => state.setPiece);
  const [message, setMessage] = useState("");
  const [regenBlock, setRegenBlock] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(true);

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

  const post = currentPost(file);
  const shown = post ? viewFor(post, channelsOf(post).includes(post.channel) ? post.channel : channelsOf(post)[0]!, file.brand.name) : null;
  const visible = visibleInBlock(file);
  const flags = shown ? safetyIssues(postText(shown)) : [];
  const allowance = planById(plan).approvals;
  const used = usedApprovals(file.posts);
  const limit = used >= allowance;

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

      {shown && post ? (
        <div className="mt-6">
          <PostCard
            post={shown}
            name={file.brand.name}
            zone={file.brand.zone}
            onMedia={() => {
              setMediaOpen(true);
              document.getElementById("pieza-archivo")?.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
          />
          <PieceMedia
            post={post}
            name={file.brand.name}
            open={mediaOpen}
            onOpen={() => setMediaOpen(true)}
            onChange={(patch) => setPiece(post.id, patch)}
          />
          <DraftTools postId={post.id} />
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
          {message ? (
            <p className="mt-3 text-sm text-coral" role="status">
              {message}
            </p>
          ) : null}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            {post.status === "borrador" || post.status === "error" ? (
              <Button
                size="lg"
                disabled={flags.length > 0 && !post.riskAccepted}
                onClick={() => {
                  const result = approve(post.id);
                  if (!result.ok) setMessage(result.reason ?? "No se ha podido aprobar.");
                  else {
                    setMessage("");
                    focusNext();
                  }
                }}
              >
                {limit ? "Límite del plan alcanzado" : "Aprobar publicación"}
              </Button>
            ) : (
              <Button size="lg" variant="quiet" onClick={() => focusNext()}>
                Siguiente en el bloque
              </Button>
            )}
            <Link to="/banco/$postId" params={{ postId: post.id }} className={buttonVariants({ variant: "quiet" })}>
              Editar texto
            </Link>
            <Button
              variant="ghost"
              disabled={post.status === "publicado"}
              onClick={() => {
                regenerateOne(post.id);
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
          <ul className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {visible.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => focusPost(item.id)}
                  className={cn(
                    "min-h-11 min-w-11 rounded-full border px-3 text-sm",
                    item.id === post.id ? "border-blue bg-mist text-blue" : "border-line bg-card",
                  )}
                >
                  {index + 1}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-6 text-muted">Este bloque todavía se está preparando.</p>
      )}

      <div className="mt-8 flex flex-col gap-2 border-t border-line pt-4 text-sm">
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
