export type Channel = "instagram" | "facebook" | "tiktok" | "google";
export type Format = "imagen" | "carrusel" | "reel";
export type BlockId = "beneficio" | "barrera" | "busqueda";
export type PostStatus = "borrador" | "aprobado" | "programado" | "publicado" | "error";
export type PlanId = "gratis" | "basico" | "pro";
export type Phase = "empty" | "brand" | "generating" | "review";
export type BrandSource = "web" | "manual" | "ejemplo";
export type DraftOrigin = "plantilla" | "modelo";

export type Brand = {
  url: string;
  source: BrandSource;
  language: string;
  languageNote: string;
  name: string;
  sector: string;
  sectorLabel: string;
  sensitive: boolean;
  valueProp: string;
  services: string[];
  audience: string;
  tone: string;
  zone: string;
  cta: string;
  quotes: string[];
  gaps: string[];
  logoUrl: string | null;
  accent: string | null;
  confirmed: boolean;
};

export type PostVersion = {
  at: string;
  hook: string;
  caption: string;
  hashtags: string[];
  cta: string;
  slides: string[];
};

export type MediaOrigin = "subida" | "galeria" | "ia";

export type PostMedia = {
  kind: "image" | "video";
  label: string;
  origin: MediaOrigin;
  /** SVG o foto pequeña. Se queda en el dispositivo. */
  inline?: string;
  /** Imagen de un modelo gratuito. No es un archivo nuestro. */
  remote?: string;
  /** Vídeo o foto grande, solo en este navegador. */
  ref?: string;
};

export type Post = {
  id: string;
  channel: Channel;
  /** Redes marcadas. Si falta, vale la de channel. */
  channels?: Channel[];
  format: Format;
  block: BlockId;
  angle: number;
  hook: string;
  caption: string;
  hashtags: string[];
  cta: string;
  slides: string[];
  layout: 0 | 1 | 2;
  status: PostStatus;
  scheduledAt: string | null;
  publishedAt: string | null;
  error: string | null;
  riskAccepted: boolean;
  versions: PostVersion[];
  templateId?: string;
  origin?: DraftOrigin;
  modelId?: string | null;
  media?: PostMedia | null;
};

export type Networks = {
  instagram: boolean;
  facebook: boolean;
  tiktok: boolean;
  google: boolean;
  at: string | null;
};

export type BrandFile = {
  id: string;
  label: string;
  brand: Brand | null;
  posts: Post[];
  revealed: number;
  activeBlock: BlockId;
  focusId: string | null;
  phase: Phase;
  networks: Networks;
  /** Piezas que ya no están en el mes. No se borran: se reutilizan. */
  archive: Post[];
};

export type Consents = {
  terms: boolean;
  privacy: boolean;
  marketing: boolean;
  aiTraining: boolean;
  cookies: boolean;
  aiTrainingAt: string | null;
  privacyAt: string | null;
  marketingAt: string | null;
  cookiesAt: string | null;
};

export type Diagnosis = {
  id: string;
  at: string;
  name: string;
  url: string;
  zone: string;
  sector: string;
  valueProp: string;
  services: string[];
  source: string;
};

export type Notice = {
  id: string;
  title: string;
  body: string;
  at: string;
  read: boolean;
};

export type FunnelEvent = {
  name: string;
  at: string;
  detail?: string;
};

export type SupportNote = {
  at: string;
  message: string;
  email: string;
};

export type AppointmentRequest = {
  id: string;
  at: string;
  slot: string;
  name: string;
  when: string;
  contact: string;
  topic: string;
};

export type AiLedger = {
  month: string;
  day: string;
  calls: number;
  dayCalls: number;
  tokensIn: number;
  tokensOut: number;
  microEur: number;
};

export type AiSettings = {
  paused: boolean;
  allowPaid: boolean;
  dailyCap: number;
  maxOutput: 120 | 180 | 240;
  budgetMicroEur: number;
  order: string[];
  enabled: Record<string, boolean>;
  defaults: Record<BlockId, string>;
  groqKey: string;
  geminiKey: string;
  templateHits: number;
  ledger: AiLedger | null;
  lastNote: string;
};

export type BexiaState = {
  files: BrandFile[];
  activeId: string;
  plan: PlanId;
  planAt: string | null;
  consents: Consents;
  notices: Notice[];
  events: FunnelEvent[];
  bornAt: string;
  support: SupportNote[];
  appointments: AppointmentRequest[];
  diagnoses: Diagnosis[];
  cloudSavedAt: string | null;
  ai: AiSettings;
};