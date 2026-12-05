import type { PlanId, Post, PostStatus } from "./types";

export const VAT = 0.21;

export const PLANS: {
  id: PlanId;
  name: string;
  monthly: number;
  approvals: number;
  brands: number;
  posts: number;
  blurb: string;
}[] = [
  {
    id: "gratis",
    name: "Muestra",
    monthly: 0,
    approvals: 3,
    brands: 1,
    posts: 20,
    blurb: "Ves el mes entero y puedes aprobar 3 publicaciones. Sin tarjeta.",
  },
  {
    id: "basico",
    name: "Básico",
    monthly: 39,
    approvals: 20,
    brands: 1,
    posts: 20,
    blurb: "Un mes en Instagram, Facebook, TikTok y la ficha de Google. Una marca.",
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 79,
    approvals: 40,
    brands: 3,
    posts: 40,
    blurb: "Cuarenta publicaciones en las cuatro redes, hasta tres marcas y más regeneraciones.",
  },
];

export function planById(id: PlanId) {
  return PLANS.find((plan) => plan.id === id) ?? PLANS[0]!;
}

export function withVat(amount: number) {
  return Math.round(amount * (1 + VAT) * 100) / 100;
}

export function formatEuro(amount: number) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(amount);
}

const COUNTED: PostStatus[] = ["aprobado", "programado", "publicado"];

export function usedApprovals(posts: Post[]) {
  return posts.filter((post) => COUNTED.includes(post.status)).length;
}

export function generationSize(plan: PlanId): 20 | 40 {
  return plan === "pro" ? 40 : 20;
}
