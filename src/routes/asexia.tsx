import { createFileRoute, Link } from "@tanstack/react-router";
import { Frame } from "@/components/bexia/frame";
import { planById, usedApprovals } from "@/lib/bexia/plans";
import { useBexia } from "@/lib/bexia/store";
import { durationLabel } from "@/lib/bexia/view";

export const Route = createFileRoute("/asexia")({
  component: AsexiaPage,
});

const stages = [
  ["landing_view", "Portada"],
  ["url_ok", "Web leída"],
  ["marca_lista", "Marca confirmada"],
  ["first_post", "Primera pieza"],
  ["first_decision", "Primera decisión"],
  ["plan_activado", "Plan"],
  ["red_conectada", "Red"],
  ["programada", "Programada"],
  ["publicada", "Publicada"],
];

function AsexiaPage() {
  const state = useBexia();
  const file = state.files.find((item) => item.id === state.activeId) ?? state.files[0]!;
  const regenerations = state.events.filter((event) => event.name === "regenerate").length;
  const start = state.events.find((event) => event.name === "landing_view")?.at ?? state.bornAt;
  const decision = state.events.find((event) => event.name === "first_decision")?.at;
  const reached = [...stages].reverse().find(([name]) => state.events.some((event) => event.name === name));
  const max = Math.max(1, ...stages.map(([name]) => state.events.filter((event) => event.name === name).length));

  const rows = [
    ["Visitas a la portada", String(state.events.filter((event) => event.name === "landing_view").length)],
    ["Direcciones válidas", String(state.events.filter((event) => event.name === "url_ok").length)],
    ["Llegaron a la primera pieza", state.events.some((event) => event.name === "first_post") ? "Sí" : "No"],
    ["Aprobaron o editaron", state.events.some((event) => event.name === "first_decision") ? "Sí" : "No"],
    ["Tiempo hasta esa decisión", decision ? durationLabel(start, decision) : "Todavía no"],
    ["Plan de pago", state.plan === "gratis" ? "No" : planById(state.plan).name],
    ["Programadas", String(file.posts.filter((post) => post.status === "programado").length)],
    ["Publicadas", String(file.posts.filter((post) => post.status === "publicado").length)],
    ["Regeneraciones / piezas", `${regenerations} / ${Math.max(file.posts.length, 1)}`],
    ["Días desde el alta de la sesión", String(Math.max(0, Math.round((Date.now() - new Date(state.bornAt).getTime()) / 86400000)))],
  ];

  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">AsExIA</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Operación de esta cuenta</h1>
      <p className="mt-3 text-sm text-muted">
        Solo muestra lo que ha pasado en este espacio. No hay datos de otras personas. La retención a 30 días se medirá cuando existan altas reales; aquí ves la edad de esta sesión.
      </p>
      <p className="mt-3 text-sm">
        Etapa más lejana: <span className="font-medium">{reached?.[1] ?? "Sin empezar"}</span>. Aprobaciones usadas: {usedApprovals(file.posts)}.
      </p>
      <ul className="mt-6 space-y-3">
        {stages.map(([name, label]) => {
          const count = state.events.filter((event) => event.name === name).length;
          return (
            <li key={name}>
              <div className="flex justify-between text-sm">
                <span>{label}</span>
                <span className="tabular-nums">{count}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-paper-2">
                <div className="h-full rounded-full bg-blue" style={{ width: `${(count / max) * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      <dl className="mt-6 space-y-3">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3 border-b border-line pb-2 text-sm">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <Link to="/mapa" className="mt-6 inline-block text-sm text-blue">
        Volver al mapa de producto
      </Link>
    </Frame>
  );
}
