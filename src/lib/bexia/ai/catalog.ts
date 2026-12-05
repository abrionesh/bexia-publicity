import type { AiSettings, BlockId, Post } from "../types";

/** 1 EUR = 1_000_000 micro. Estimación: 1 USD = 0,92 EUR. No es una factura. */
export const EUR_PER_USD = 0.92;
export const HARD_BUDGET_MICRO = 2_000_000;

export const FIXED_INSTRUCTION =
  "Redactor de un negocio local en España. Reescribe el borrador usando solo los hechos. Español claro, frases cortas. Prohibido: precios, horarios, premios, certificados, reseñas, curas, porcentajes, garantías y decir que es el mejor. No añadas datos que no estén en el borrador. Responde únicamente JSON con hook, caption y cta.";

export type ModelSpec = {
  id: string;
  label: string;
  provider: string;
  detail: string;
  paid: boolean;
  /** USD por millón de tokens. 0 = cuota gratuita o local. */
  usdIn: number;
  usdOut: number;
  remoteModel: string;
};

export const MODELS: ModelSpec[] = [
  {
    id: "plantilla",
    label: "Plantillas BBB",
    provider: "Local",
    detail: "Textos fijos con los datos confirmados. Cero tokens y cero euros. El mes entero sale de aquí.",
    paid: false,
    usdIn: 0,
    usdOut: 0,
    remoteModel: "",
  },
  {
    id: "pollinations-fast",
    label: "GPT-OSS 20B",
    provider: "Pollinations",
    detail: "Gratis y sin clave. Va delante de cualquier modelo de pago para no gastar la cuota de Grok.",
    paid: false,
    usdIn: 0,
    usdOut: 0,
    remoteModel: "openai-fast",
  },
  {
    id: "groq-llama",
    label: "Llama 8B",
    provider: "Groq",
    detail: "Cuota gratuita de Groq. Hace falta tu clave. Se queda en este dispositivo, no en la cuenta.",
    paid: false,
    usdIn: 0,
    usdOut: 0,
    remoteModel: "llama-3.1-8b-instant",
  },
  {
    id: "gemini-flash",
    label: "Gemini Flash",
    provider: "Google",
    detail: "Cuota gratuita de Google. Hace falta tu clave. Tampoco se guarda en la cuenta.",
    paid: false,
    usdIn: 0,
    usdOut: 0,
    remoteModel: "gemini-2.0-flash",
  },
  {
    id: "grok-cheap",
    label: "Grok 4.20",
    provider: "xAI",
    detail: "El más barato de la clave de esta app: 1,25 USD de entrada y 2,50 USD de salida por millón. No es gratis. Solo entra si permites el pago y queda presupuesto.",
    paid: true,
    usdIn: 1.25,
    usdOut: 2.5,
    remoteModel: "grok-4.20-0309-non-reasoning",
  },
];

const MODEL_IDS = new Set(MODELS.map((model) => model.id));

export function modelById(id: string | null | undefined) {
  return MODELS.find((model) => model.id === id) ?? null;
}

export function defaultAi(): AiSettings {
  return {
    paused: false,
    allowPaid: false,
    dailyCap: 8,
    maxOutput: 180,
    budgetMicroEur: 500_000,
    order: MODELS.map((model) => model.id),
    enabled: Object.fromEntries(MODELS.map((model) => [model.id, true])),
    defaults: {
      beneficio: "ben-servicio",
      barrera: "bar-antes",
      busqueda: "bus-cuando",
    },
    groqKey: "",
    geminiKey: "",
    templateHits: 0,
    ledger: null,
    lastNote: "",
  };
}

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function normalizeAi(raw: Partial<AiSettings> | null | undefined): AiSettings {
  const base = defaultAi();
  if (!raw) return base;
  const incoming = (raw.order ?? []).filter((id) => MODEL_IDS.has(id));
  for (const model of MODELS) {
    if (!incoming.includes(model.id)) incoming.push(model.id);
  }
  const rest = incoming.filter((id) => id !== "plantilla");
  const maxOutput = raw.maxOutput === 120 || raw.maxOutput === 180 || raw.maxOutput === 240 ? raw.maxOutput : base.maxOutput;
  return {
    ...base,
    paused: Boolean(raw.paused),
    allowPaid: Boolean(raw.allowPaid),
    dailyCap: clamp(raw.dailyCap ?? base.dailyCap, 1, 20),
    maxOutput,
    budgetMicroEur: clamp(raw.budgetMicroEur ?? base.budgetMicroEur, 0, HARD_BUDGET_MICRO),
    order: ["plantilla", ...rest],
    enabled: { ...base.enabled, ...raw.enabled, plantilla: true },
    defaults: { ...base.defaults, ...raw.defaults },
    groqKey: (raw.groqKey ?? "").trim().slice(0, 200),
    geminiKey: (raw.geminiKey ?? "").trim().slice(0, 200),
    templateHits: clamp(raw.templateHits ?? 0, 0, 100_000),
    ledger: raw.ledger ?? null,
    lastNote: (raw.lastNote ?? "").slice(0, 400),
  };
}

export function costMicroEur(modelId: string, tokensIn: number, tokensOut: number) {
  const model = modelById(modelId);
  if (!model) return 0;
  const usd = (Math.max(0, tokensIn) / 1_000_000) * model.usdIn + (Math.max(0, tokensOut) / 1_000_000) * model.usdOut;
  return Math.round(usd * EUR_PER_USD * 1_000_000);
}

export function formatEur(micro: number) {
  const eur = (Number.isFinite(micro) ? micro : 0) / 1_000_000;
  const digits = eur > 0 && eur < 0.01 ? 4 : 2;
  return `${eur.toLocaleString("es-ES", { minimumFractionDigits: digits, maximumFractionDigits: digits })} €`;
}

export function formatTokens(value: number) {
  return Math.max(0, Math.round(value)).toLocaleString("es-ES");
}

/** Techo de una llamada a Grok con el tope de salida actual y un prompt corto. */
export function paidCeilingMicro(maxOutput: number) {
  return costMicroEur("grok-cheap", 700, maxOutput);
}

export function originLine(post: Pick<Post, "origin" | "modelId">) {
  if (post.origin !== "modelo" || !post.modelId) return "Plantilla. Sin coste de modelo.";
  const model = modelById(post.modelId);
  if (!model) return "Modelo";
  return model.paid ? `${model.label}. De pago: no es un cargo a tu tarjeta.` : `${model.label}. Sin coste de modelo.`;
}

export type RoutePlan = {
  blocked: string | null;
  calls: string[];
  notes: string[];
};

export function planCalls(input: {
  order: string[];
  enabled: Record<string, boolean>;
  allowPaid: boolean;
  paused: boolean;
  hasXai: boolean;
  hasGroq: boolean;
  hasGemini: boolean;
  dayCalls: number;
  dailyCap: number;
  spentMicro: number;
  budgetMicro: number;
  maxOutput: number;
}): RoutePlan {
  if (input.paused) return { blocked: "Las llamadas están en pausa. La plantilla no se toca.", calls: [], notes: [] };
  if (input.dayCalls >= input.dailyCap) {
    return { blocked: `Tope de hoy alcanzado: ${input.dayCalls} de ${input.dailyCap}.`, calls: [], notes: [] };
  }
  const notes: string[] = [];
  const calls: string[] = [];
  for (const id of input.order) {
    if (id === "plantilla") continue;
    if (!input.enabled[id]) {
      notes.push(`${modelById(id)?.label ?? id}: apagado`);
      continue;
    }
    if (id === "groq-llama" && !input.hasGroq) {
      notes.push("Llama: sin clave de Groq");
      continue;
    }
    if (id === "gemini-flash" && !input.hasGemini) {
      notes.push("Gemini: sin clave");
      continue;
    }
    if (id === "grok-cheap") {
      if (!input.allowPaid) {
        notes.push("Grok: pago apagado");
        continue;
      }
      if (!input.hasXai) {
        notes.push("Grok: la plataforma no tiene clave");
        continue;
      }
      const room = Math.min(input.budgetMicro, HARD_BUDGET_MICRO) - input.spentMicro;
      if (paidCeilingMicro(input.maxOutput) > room) {
        notes.push("Grok: presupuesto del mes cubierto");
        continue;
      }
    }
    if (!modelById(id)) continue;
    calls.push(id);
    if (calls.length === 2) break;
  }
  if (calls.length === 0) {
    return { blocked: "Ningún modelo remoto está disponible. Se queda la plantilla.", calls, notes };
  }
  return { blocked: null, calls, notes };
}

export function buildUserPrompt(input: {
  templateName: string;
  channel: string;
  block: string;
  name: string;
  sector: string;
  sensitive: boolean;
  valueProp: string;
  service: string;
  audience: string;
  zone: string;
  cta: string;
  tone: string;
  draftHook: string;
  draftCaption: string;
}) {
  const lines = [
    `Plantilla: ${input.templateName}`,
    `Canal: ${input.channel === "facebook" ? "Facebook" : input.channel === "tiktok" ? "TikTok" : input.channel === "google" ? "Ficha de Google" : "Instagram"}`,
    `Bloque: ${input.block}`,
    `Negocio: ${input.name}`,
    input.sector ? `Sector: ${input.sector}` : "",
    input.sensitive ? "Sector sensible: no des consejos de salud, legales ni financieros." : "",
    input.valueProp ? `Hecho: ${input.valueProp}` : "",
    input.service ? `Servicio: ${input.service}` : "",
    input.audience ? `Público: ${input.audience}` : "",
    input.zone ? `Zona: ${input.zone}` : "",
    input.cta ? `Acción: ${input.cta}` : "",
    input.tone ? `Tono: ${input.tone}` : "",
    `Borrador titular: ${input.draftHook}`,
    `Borrador texto: ${input.draftCaption}`,
  ];
  return lines.filter(Boolean).join("\n").slice(0, 1800);
}

export function readDraftJson(raw: string): { hook: string; caption: string; cta: string } | null {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const parsed = JSON.parse(raw.slice(start, end + 1)) as Record<string, unknown>;
    const hook = clip(parsed.hook, 80);
    const caption = clip(parsed.caption, 900);
    const cta = clip(parsed.cta, 140);
    if (!hook || !caption) return null;
    return { hook, caption, cta };
  } catch {
    return null;
  }
}

function clip(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function blockLabel(block: BlockId) {
  if (block === "beneficio") return "Beneficio";
  if (block === "barrera") return "Barrera";
  return "Búsqueda";
}
