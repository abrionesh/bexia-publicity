import { createFileRoute, Link } from "@tanstack/react-router";
import { addDays, addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameDay, isSameMonth, startOfMonth, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";
import { useMemo, useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button, buttonVariants } from "@/components/bexia/button";
import { ConfirmDialog } from "@/components/bexia/dialog";
import { CHANNEL_LABEL, STATUS_LABEL } from "@/lib/bexia/labels";
import { channelsOf } from "@/lib/bexia/media";
import { useBexia } from "@/lib/bexia/store";
import type { Post, PostStatus } from "@/lib/bexia/types";
import { formatWhen } from "@/lib/bexia/view";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/buzon")({
  component: BuzonPage,
});

const filters: { id: PostStatus | "todas"; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "borrador", label: "Borrador" },
  { id: "programado", label: "Programado" },
  { id: "publicado", label: "Publicado" },
  { id: "error", label: "Error" },
];

function BuzonPage() {
  const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]!);
  const publish = useBexia((state) => state.publish);
  const retry = useBexia((state) => state.retry);
  const [mode, setMode] = useState<"calendario" | "estados">("calendario");
  const [cursor, setCursor] = useState(() => new Date());
  const [selected, setSelected] = useState(() => new Date());
  const [week, setWeek] = useState(false);
  const [filter, setFilter] = useState<PostStatus | "todas">("todas");
  const [target, setTarget] = useState<Post | null>(null);
  const [note, setNote] = useState("");

  const days = useMemo(() => {
    const start = week ? startOfWeek(selected, { weekStartsOn: 1 }) : startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
    const end = week ? endOfWeek(selected, { weekStartsOn: 1 }) : endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [cursor, selected, week]);

  const dated = (post: Post) => post.scheduledAt || post.publishedAt;

  if (file.posts.length === 0) {
    return (
      <Frame step={3}>
        <h1 className="font-display text-4xl text-blue">El buzón espera</h1>
        <p className="mt-3">Cuando haya borradores, aquí verás el calendario y el estado de cada pieza.</p>
        <Link to="/banco" className={`${buttonVariants()} mt-6`}>
          Ir al banco
        </Link>
      </Frame>
    );
  }

  const visible = file.posts.filter((post) => (filter === "todas" ? true : post.status === filter));
  const onDay = file.posts.filter((post) => {
    const iso = dated(post);
    return iso ? isSameDay(new Date(iso), selected) : false;
  });

  return (
    <Frame step={3}>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Buzón</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Calendario y estados</h1>
      <p className="mt-3 text-sm text-muted">Nada se envía solo. Publicar pide una confirmación, aunque la pieza ya estuviera programada.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" className={cn("min-h-11 rounded-full", mode === "calendario" ? "bg-blue text-paper" : "bg-paper-2")} onClick={() => setMode("calendario")}>
          Calendario
        </button>
        <button type="button" className={cn("min-h-11 rounded-full", mode === "estados" ? "bg-blue text-paper" : "bg-paper-2")} onClick={() => setMode("estados")}>
          Estados
        </button>
      </div>

      {mode === "calendario" ? (
        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              className="min-h-11 px-3"
              aria-label={week ? "Semana anterior" : "Mes anterior"}
              onClick={() => {
                const next = week ? addDays(selected, -7) : addMonths(cursor, -1);
                setCursor(next);
                if (week) setSelected(next);
              }}
            >
              Anterior
            </button>
            <h2 className="font-display text-2xl capitalize text-blue">
              {week ? `${format(days[0]!, "d MMM", { locale: es })} – ${format(days[days.length - 1]!, "d MMM", { locale: es })}` : format(cursor, "LLLL yyyy", { locale: es })}
            </h2>
            <button
              type="button"
              className="min-h-11 px-3"
              aria-label={week ? "Semana siguiente" : "Mes siguiente"}
              onClick={() => {
                const next = week ? addDays(selected, 7) : addMonths(cursor, 1);
                setCursor(next);
                if (week) setSelected(next);
              }}
            >
              Siguiente
            </button>
          </div>
          <button type="button" className="text-sm text-blue" onClick={() => setWeek((value) => !value)}>
            {week ? "Ver el mes" : "Ver la semana"}
          </button>
          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-muted">
            {["L", "M", "X", "J", "V", "S", "D"].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {days.map((day) => {
              const count = file.posts.filter((post) => {
                const iso = dated(post);
                return iso ? isSameDay(new Date(iso), day) : false;
              }).length;
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => {
                    setSelected(day);
                    setCursor(day);
                  }}
                  className={cn(
                    "flex min-h-11 flex-col items-center justify-center rounded-lg text-sm",
                    isSameDay(day, selected) ? "bg-blue text-paper" : "bg-card",
                    !isSameMonth(day, cursor) && !week ? "text-muted" : "",
                  )}
                >
                  {format(day, "d")}
                  {count > 0 ? <span className="mt-1 size-1.5 rounded-full bg-coral" /> : null}
                </button>
              );
            })}
          </div>
          <ul className="mt-4 space-y-2">
            {onDay.length === 0 ? <li className="text-sm text-muted">Este día no tiene piezas con hora.</li> : null}
            {onDay.map((post) => (
              <PostRow key={post.id} post={post} onPublish={() => setTarget(post)} onRetry={() => retry(post.id)} />
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-5">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={cn("min-h-11 shrink-0 rounded-full px-3 text-sm", filter === item.id ? "bg-blue text-paper" : "bg-paper-2")}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          {filter === "error" && visible.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No hay errores. Si una publicación falla, aparecerá aquí con el motivo y un botón para reintentar.</p>
          ) : null}
          <ul className="mt-3 space-y-2">
            {visible.map((post) => (
              <PostRow key={post.id} post={post} onPublish={() => setTarget(post)} onRetry={() => retry(post.id)} />
            ))}
          </ul>
        </div>
      )}
      {note ? (
        <p className="mt-4 text-sm text-ink" role="status">
          {note}
        </p>
      ) : null}
      <ConfirmDialog
        open={Boolean(target)}
        title="¿Lo publicamos ahora?"
        body={
          target
            ? `Esto quedará marcado como publicado en ${CHANNEL_LABEL[target.channel]}. En esta demostración no sale a la red real.`
            : ""
        }
        confirmLabel="Publicar"
        checkLabel="He leído el texto y quiero publicarlo."
        onClose={() => setTarget(null)}
        onConfirm={() => {
          if (!target) return;
          const result = publish(target.id, false);
          setNote(result.ok ? "Quedó registrada como publicada. No ha salido a la red." : result.reason ?? "No se ha publicado.");
          setTarget(null);
        }}
      />
    </Frame>
  );
}

function PostRow({ post, onPublish, onRetry }: { post: Post; onPublish: () => void; onRetry: () => void }) {
  const when = post.publishedAt || post.scheduledAt;
  return (
    <li className="rounded-2xl border border-line bg-card p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted">
            {channelsOf(post).map((item) => CHANNEL_LABEL[item]).join(" y ")} · {STATUS_LABEL[post.status]}
          </p>
          <p className="font-medium">{post.hook}</p>
          {when ? <p className="text-sm text-muted">{formatWhen(when)}</p> : null}
          {post.error ? <p className="text-sm text-coral">{post.error}</p> : null}
        </div>
        <Link to="/banco/$postId" params={{ postId: post.id }} className="text-sm text-blue">
          Abrir
        </Link>
      </div>
      {post.status === "error" ? (
        <Button className="mt-3" variant="quiet" onClick={onRetry}>
          Reintentar
        </Button>
      ) : null}
      {post.status === "aprobado" || post.status === "programado" ? (
        <Button className="mt-3" onClick={onPublish}>
          Publicar ahora
        </Button>
      ) : null}
    </li>
  );
}
