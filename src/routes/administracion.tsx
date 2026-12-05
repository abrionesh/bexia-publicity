import { createFileRoute } from "@tanstack/react-router";
import { addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameDay, isSameMonth, startOfMonth, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";
import { useEffect, useMemo, useRef, useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import {
  FIXED_INSTRUCTION,
  HARD_BUDGET_MICRO,
  MODELS,
  formatEur,
  formatTokens,
  modelById,
  normalizeAi,
  paidCeilingMicro,
} from "@/lib/bexia/ai/catalog";
import { aiStatus } from "@/lib/bexia/ai/desk.functions";
import { TEMPLATES, sampleFromTemplate } from "@/lib/bexia/engine";
import { fieldClass } from "@/lib/bexia/labels";
import { useBexia } from "@/lib/bexia/store";
import type { BlockId } from "@/lib/bexia/types";
import { cn } from "@/lib/cn";

function AdminCalendar() {
  const appointments = useBexia((state) => state.appointments ?? []);
  const diagnoses = useBexia((state) => state.diagnoses ?? []);
  const [cursor, setCursor] = useState(() => new Date());
  const [selected, setSelected] = useState(() => new Date());
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [cursor]);
  const dated = appointments.filter((item) => item.slot);
  const jumped = useRef(false);
  useEffect(() => {
    if (jumped.current || dated.length === 0) return;
    jumped.current = true;
    const next = new Date(dated[0]!.slot);
    setSelected(next);
    setCursor(next);
  }, [dated]);
  const onDay = dated.filter((item) => isSameDay(new Date(item.slot), selected));

  return (
    <section className="mt-6 rounded-2xl border border-line bg-card p-4">
      <h2 className="font-display text-2xl text-blue">Citas</h2>
      <p className="mt-1 text-sm text-muted">Las que pide Claudia. No están confirmadas y no salen de este dispositivo.</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button type="button" className="min-h-11 px-2 text-sm" onClick={() => setCursor(addMonths(cursor, -1))} aria-label="Mes anterior">
          Anterior
        </button>
        <p className="font-medium capitalize">{format(cursor, "LLLL yyyy", { locale: es })}</p>
        <button type="button" className="min-h-11 px-2 text-sm" onClick={() => setCursor(addMonths(cursor, 1))} aria-label="Mes siguiente">
          Siguiente
        </button>
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {["L", "M", "X", "J", "V", "S", "D"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((day) => {
          const count = dated.filter((item) => isSameDay(new Date(item.slot), day)).length;
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => setSelected(day)}
              className={cn(
                "flex min-h-11 flex-col items-center justify-center rounded-lg text-sm",
                isSameDay(day, selected) ? "bg-blue text-paper" : "bg-paper",
                !isSameMonth(day, cursor) && "text-muted",
              )}
            >
              {format(day, "d")}
              {count > 0 ? <span className="mt-1 size-1.5 rounded-full bg-coral" /> : null}
            </button>
          );
        })}
      </div>
      <ul className="mt-3 space-y-2">
        {onDay.length === 0 ? <li className="text-sm text-muted">Este día no hay citas.</li> : null}
        {onDay.map((item) => (
          <li key={item.id} className="rounded-xl bg-paper px-3 py-2 text-sm">
            <p className="font-medium">
              {format(new Date(item.slot), "HH:mm")} · {item.when}
            </p>
            <p className="text-muted">
              {item.name || "Sin nombre"} · {item.contact}
              {item.topic ? ` · ${item.topic}` : ""}
            </p>
          </li>
        ))}
      </ul>
      <h3 className="mt-6 font-display text-xl text-blue">Diagnósticos guardados</h3>
      <p className="mt-1 text-sm text-muted">{diagnoses.length === 0 ? "Todavía no hay ninguno." : `${diagnoses.length} en este dispositivo.`}</p>
      <ul className="mt-2 space-y-2">
        {diagnoses.map((item) => (
          <li key={item.id} className="rounded-xl bg-paper px-3 py-2 text-sm">
            <p className="font-medium">{item.name || "Sin nombre"}</p>
            <p className="text-muted">
              {new Date(item.at).toLocaleString("es-ES")}
              {item.zone ? ` · ${item.zone}` : ""} · {item.source === "manual" ? "Sin web leída" : item.source}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const Route = createFileRoute("/administracion")({
  component: AdminPage,
});

const BLOCKS: { id: BlockId; title: string }[] = [
  { id: "beneficio", title: "Beneficio" },
  { id: "barrera", title: "Barrera" },
  { id: "busqueda", title: "Búsqueda" },
];

function AdminPage() {
  const aiRaw = useBexia((state) => state.ai);
  const ai = useMemo(() => normalizeAi(aiRaw), [aiRaw]);
  const setAi = useBexia((state) => state.setAi);
  const brand = useBexia((state) => {
    const file = state.files.find((item) => item.id === state.activeId) ?? state.files[0]!;
    return file.brand;
  });
  const [session, setSession] = useState<"checking" | "in" | "out">("checking");
  const [xai, setXai] = useState(false);
  const ledger = ai.ledger;
  const spent = ledger?.microEur ?? 0;
  const budget = ai.budgetMicroEur;
  const ratio = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : spent > 0 ? 100 : 0;
  const monthPosts = 20;
  const avoided = paidCeilingMicro(ai.maxOutput) * monthPosts;

  useEffect(() => {
    let alive = true;
    void aiStatus()
      .then((result) => {
        if (!alive) return;
        setXai(result.xai);
        useBexia.getState().setAi({ ledger: result.ledger });
        setSession("in");
      })
      .catch(() => {
        if (!alive) return;
        setSession("out");
      });
    return () => {
      alive = false;
    };
  }, []);

  function move(id: string, dir: -1 | 1) {
    if (id === "plantilla") return;
    const order = [...ai.order];
    const index = order.indexOf(id);
    const next = index + dir;
    if (index < 1 || next < 1 || next >= order.length) return;
    const copy = [...order];
    const swap = copy[index]!;
    copy[index] = copy[next]!;
    copy[next] = swap;
    setAi({ order: copy });
  }

  const sampleBrand = brand ?? {
    url: "",
    source: "ejemplo" as const,
    language: "es",
    languageNote: "",
    name: "Obrador La Miga",
    sector: "restaurante",
    sectorLabel: "Restaurante",
    sensitive: false,
    valueProp: "Pan de masa madre, horneado cada mañana.",
    services: ["Pan de masa madre"],
    audience: "vecinos",
    tone: "equilibrado",
    zone: "Lavapiés",
    cta: "Pasar por el obrador",
    quotes: [],
    gaps: [],
    logoUrl: null,
    accent: null,
    confirmed: false,
  };

  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Administración</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Qué modelo escribe, y cuánto cuesta</h1>
      <p className="mt-3">
        El mes se rellena con plantillas. Un modelo solo entra si pulsas Pulir en una pieza. Primero lo gratis. Grok va al final y nace apagado en el pago.
      </p>
      <AdminCalendar />

      <section className="mt-6 rounded-2xl border border-line bg-card p-4" aria-label="Gasto del mes">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl text-blue">Este mes</h2>
          <p className="text-sm tabular-nums text-muted">{ledger?.month ?? "sin cuenta"}</p>
        </div>
        <p className="mt-3 font-display text-4xl tabular-nums text-blue">
          {formatEur(spent)}{" "}
          <span className="font-sans text-base text-muted">de {formatEur(budget)}</span>
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-2" aria-hidden="true">
          <div className={cn("h-full", ratio > 85 ? "bg-coral" : "bg-sage")} style={{ width: `${ratio}%` }} />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted">Llamadas hoy</dt>
            <dd className="font-medium tabular-nums">
              {ledger?.dayCalls ?? 0} de {ai.dailyCap}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Llamadas del mes</dt>
            <dd className="font-medium tabular-nums">{ledger?.calls ?? 0}</dd>
          </div>
          <div>
            <dt className="text-muted">Tokens de entrada</dt>
            <dd className="font-medium tabular-nums">{formatTokens(ledger?.tokensIn ?? 0)}</dd>
          </div>
          <div>
            <dt className="text-muted">Tokens de salida</dt>
            <dd className="font-medium tabular-nums">{formatTokens(ledger?.tokensOut ?? 0)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-muted">
          Plantillas aplicadas en este dispositivo: {ai.templateHits}. Ahorro frente a pulir {monthPosts} piezas con Grok: unos {formatEur(avoided)}. La cifra es una estimación a 0,92 EUR por USD, no una factura.
        </p>
        {ai.lastNote ? <p className="mt-2 text-sm text-blue">{ai.lastNote}</p> : null}
        {session === "out" ? (
          <p className="mt-2 text-sm text-warn">Entra en la cuenta para ver el gasto real. Las plantillas de este dispositivo se cuentan igual.</p>
        ) : null}
        <p className="mt-2 text-sm text-muted">
          Clave de Grok en la plataforma:{" "}
          {session === "checking" ? "comprobando…" : session === "out" ? "entra para verla" : xai ? "sí" : "no"}. No se muestra.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl text-blue">Orden de llamada</h2>
        <p className="mt-2 text-sm text-muted">La plantilla siempre es la primera y no se mueve. El pulido prueba como mucho los dos siguientes que estén disponibles.</p>
        <ol className="mt-4 space-y-3">
          {ai.order.map((id, index) => {
            const model = modelById(id);
            if (!model) return null;
            const on = ai.enabled[id] !== false;
            return (
              <li key={id} className="rounded-2xl border border-line bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted">
                      {index + 1}. {model.provider}
                      {model.paid ? " · de pago" : " · 0 €"}
                    </p>
                    <p className="font-medium">{model.label}</p>
                  </div>
                  <label className="flex min-h-11 items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="size-5"
                      checked={id === "plantilla" ? true : on}
                      disabled={id === "plantilla"}
                      onChange={(event) => setAi({ enabled: { [id]: event.target.checked } })}
                    />
                    Activo
                  </label>
                </div>
                <p className="mt-2 text-sm text-muted">{model.detail}</p>
                {id !== "plantilla" ? (
                  <div className="mt-3 flex gap-2">
                    <Button variant="quiet" disabled={index <= 1} onClick={() => move(id, -1)}>
                      Subir
                    </Button>
                    <Button variant="quiet" disabled={index === ai.order.length - 1} onClick={() => move(id, 1)}>
                      Bajar
                    </Button>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl text-blue">Controles de llamada</h2>
        <div className="mt-4 space-y-4 rounded-2xl border border-line bg-card p-4">
          <label className="flex min-h-11 items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 size-5"
              checked={ai.paused}
              onChange={(event) => setAi({ paused: event.target.checked })}
            />
            <span>
              <span className="font-medium">Pausar llamadas</span>
              <span className="mt-1 block text-sm text-muted">Ni gratis ni de pago. Las plantillas siguen funcionando.</span>
            </span>
          </label>
          <label className="flex min-h-11 items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 size-5"
              checked={ai.allowPaid}
              onChange={(event) => setAi({ allowPaid: event.target.checked })}
            />
            <span>
              <span className="font-medium">Permitir Grok de pago</span>
              <span className="mt-1 block text-sm text-muted">
                Solo si los anteriores fallan o los apagas. Techo de una llamada: {formatEur(paidCeilingMicro(ai.maxOutput))}. El servidor no deja pasar de {formatEur(HARD_BUDGET_MICRO)}.
              </span>
            </span>
          </label>
          <label className="block text-sm font-medium">
            Llamadas al día
            <select
              className={`${fieldClass} mt-1`}
              value={ai.dailyCap}
              onChange={(event) => setAi({ dailyCap: Number(event.target.value) })}
            >
              {[4, 8, 12, 20].map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Tokens de salida, como máximo
            <select
              className={`${fieldClass} mt-1`}
              value={ai.maxOutput}
              onChange={(event) => setAi({ maxOutput: Number(event.target.value) as 120 | 180 | 240 })}
            >
              <option value={120}>120 · más barato</option>
              <option value={180}>180 · suficiente para un pie</option>
              <option value={240}>240 · el tope</option>
            </select>
          </label>
          <label className="block text-sm font-medium">
            Presupuesto del mes para Grok
            <input
              className={`${fieldClass} mt-1`}
              type="number"
              min={0}
              max={2}
              step={0.1}
              value={(ai.budgetMicroEur / 1_000_000).toFixed(2)}
              onChange={(event) => setAi({ budgetMicroEur: Math.round(Number(event.target.value) * 1_000_000) })}
            />
          </label>
          <p className="text-sm text-muted">Cada llamada es un clic. No hay llamada al abrir una página ni al generar el mes.</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl text-blue">Plantillas</h2>
        <p className="mt-2 text-sm text-muted">
          Nueve textos fijos. El mes rota entre ellos. La marcada en cada bloque es la que propone el banco. No envían nada.
        </p>
        {BLOCKS.map((block) => (
          <div key={block.id} className="mt-4">
            <h3 className="text-sm font-medium uppercase tracking-wide text-muted">{block.title}</h3>
            <div className="mt-2 space-y-2">
              {TEMPLATES.filter((item) => item.block === block.id).map((item) => {
                const chosen = ai.defaults[block.id] === item.id;
                const preview = sampleFromTemplate(sampleBrand, item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAi({ defaults: { ...ai.defaults, [block.id]: item.id } })}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left",
                      chosen ? "border-blue bg-mist" : "border-line bg-card",
                    )}
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="mt-1 block text-sm text-muted">{item.line}</span>
                    <span className="mt-2 block text-sm text-blue">{preview.hook}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl text-blue">Texto fijo de la llamada</h2>
        <p className="mt-2 text-sm text-muted">
          No se manda la web. Solo el nombre, un servicio, la propuesta, el público, la zona, la llamada y el borrador de la plantilla. La instrucción no se edita: así no crece el prompt.
        </p>
        <p className="mt-3 rounded-2xl bg-paper-2 p-4 text-sm">{FIXED_INSTRUCTION}</p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl text-blue">Claves opcionales</h2>
        <p className="mt-2 text-sm text-muted">Groq y Gemini son gratis dentro de su cuota. La clave se queda en este dispositivo y no entra en la copia de la cuenta.</p>
        <label className="mt-4 block text-sm font-medium">
          Clave de Groq
          <input
            className={`${fieldClass} mt-1`}
            type="password"
            autoComplete="off"
            value={ai.groqKey}
            placeholder="gsk_…"
            onChange={(event) => setAi({ groqKey: event.target.value })}
          />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Clave de Gemini
          <input
            className={`${fieldClass} mt-1`}
            type="password"
            autoComplete="off"
            value={ai.geminiKey}
            placeholder="AIza…"
            onChange={(event) => setAi({ geminiKey: event.target.value })}
          />
        </label>
        <p className="mt-3 text-sm text-muted">
          Modelos en el catálogo: {MODELS.map((model) => model.label).join(", ")}.
        </p>
      </section>
    </Frame>
  );
}
