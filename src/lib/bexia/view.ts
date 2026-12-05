import { format } from "date-fns";
import { es } from "date-fns/locale";
import type { BrandFile, Post } from "./types";

export function visibleInBlock(file: BrandFile) {
  return file.posts.filter((post, index) => index < file.revealed && post.block === file.activeBlock);
}

export function currentPost(file: BrandFile): Post | null {
  const visible = visibleInBlock(file);
  return visible.find((post) => post.id === file.focusId) ?? visible.find((post) => post.status === "borrador") ?? visible[0] ?? null;
}

export function formatWhen(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Fecha no válida";
  return format(date, "EEEE d 'de' MMMM, HH:mm", { locale: es });
}

export function formatDay(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return format(date, "d MMM", { locale: es });
}

export function durationLabel(fromIso: string, toIso: string) {
  const ms = new Date(toIso).getTime() - new Date(fromIso).getTime();
  if (!Number.isFinite(ms) || ms < 0) return "Sin dato";
  const minutes = Math.round(ms / 60000);
  if (minutes < 1) return "Menos de un minuto";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  return `${hours} h ${minutes % 60} min`;
}
