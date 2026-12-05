import type { BlockId, Channel, Format, PostStatus } from "./types";

export const BLOCKS: { id: BlockId; title: string; line: string }[] = [
  {
    id: "beneficio",
    title: "Beneficio",
    line: "Qué gana quien te busca, solo con lo que tu web y tú habéis confirmado.",
  },
  {
    id: "barrera",
    title: "Barrera",
    line: "Dudas habituales, sin inventar precios, plazos ni opiniones.",
  },
  {
    id: "busqueda",
    title: "Búsqueda",
    line: "El siguiente paso, con tu llamada a la acción.",
  },
];

export const STATUS_LABEL: Record<PostStatus, string> = {
  borrador: "Borrador",
  aprobado: "Aprobado",
  programado: "Programado",
  publicado: "Publicado",
  error: "Error",
};

export const FORMAT_LABEL: Record<Format, string> = {
  imagen: "Imagen",
  carrusel: "Carrusel",
  reel: "Reel",
};

export const CHANNEL_LABEL: Record<Channel, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  google: "Google",
};

export const fieldClass =
  "w-full min-h-11 rounded-xl border border-line bg-card px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";
