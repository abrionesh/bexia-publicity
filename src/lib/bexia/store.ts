import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createMonth, emptyBrand, fillFromTemplate, rerender, sampleBrand, sectorMeta, snapshot } from "./engine";
import { normalizeAi } from "./ai/catalog";
import { generationSize, usedApprovals } from "./plans";
import { postText, safetyIssues } from "./safety";
import type {
  BexiaState,
  BlockId,
  Brand,
  BrandFile,
  Channel,
  Consents,
  Diagnosis,
  Notice,
  PlanId,
  Post,
  AiSettings,
} from "./types";

const emptyConsents = (): Consents => ({
  terms: false,
  privacy: false,
  marketing: false,
  aiTraining: false,
  cookies: false,
  aiTrainingAt: null,
  privacyAt: null,
  marketingAt: null,
  cookiesAt: null,
});

function blankFile(id: string): BrandFile {
  return {
    id,
    label: "Mi negocio",
    brand: null,
    posts: [],
    revealed: 0,
    activeBlock: "beneficio",
    focusId: null,
    phase: "empty",
    networks: { instagram: false, facebook: false, tiktok: false, google: false, at: null },
    archive: [],
  };
}

function initial(): BexiaState {
  return {
    files: [blankFile("marca-1")],
    activeId: "marca-1",
    plan: "gratis",
    planAt: null,
    consents: emptyConsents(),
    notices: [],
    events: [],
    bornAt: new Date().toISOString(),
    support: [],
    appointments: [],
    diagnoses: [],
    cloudSavedAt: null,
    ai: normalizeAi(null),
  };
}

function slotFromWhen(when: string) {
  const day = new Date();
  const text = when.toLowerCase();
  if (text.includes("mañana")) day.setDate(day.getDate() + 1);
  else if (text.includes("semana que viene")) {
    const delta = (8 - day.getDay()) % 7 || 7;
    day.setDate(day.getDate() + delta);
  } else {
    const toFriday = (5 - day.getDay() + 7) % 7;
    day.setDate(day.getDate() + (toFriday === 0 ? 0 : toFriday));
  }
  day.setHours(text.includes("tarde") ? 17 : 10, 0, 0, 0);
  return day.toISOString();
}

function rememberDiagnosis(list: Diagnosis[] | undefined, brand: Brand): Diagnosis[] {
  const item: Diagnosis = {
    id: `diag-${Date.now()}`,
    at: new Date().toISOString(),
    name: brand.name,
    url: brand.url,
    zone: brand.zone,
    sector: brand.sectorLabel,
    valueProp: brand.valueProp,
    services: brand.services.slice(0, 8),
    source: brand.source,
  };
  if (!item.name.trim()) return list ?? [];
  const prev = list ?? [];
  const last = prev[0];
  if (last && last.name === item.name && last.url === item.url && last.valueProp === item.valueProp) return prev;
  return [item, ...prev].slice(0, 40);
}

function fileOf(state: BexiaState) {
  const file = state.files.find((item) => item.id === state.activeId) ?? state.files[0]!;
  if (file.archive) return file;
  return { ...file, archive: [] };
}

function shelve(archive: Post[] | undefined, leaving: Post[]) {
  const prev = archive ?? [];
  const keys = new Set(prev.map((post) => `${post.channel}\n${post.hook}\n${post.caption}`));
  const next = [...prev];
  for (const post of leaving) {
    const key = `${post.channel}\n${post.hook}\n${post.caption}`;
    if (!post.hook.trim() && !post.caption.trim()) continue;
    if (keys.has(key)) continue;
    keys.add(key);
    next.unshift({ ...post, id: `galeria-${post.id}-${next.length}` });
  }
  return next.slice(0, 80);
}

function putFile(state: BexiaState, next: BrandFile): BexiaState {
  return {
    ...state,
    files: state.files.map((file) => (file.id === state.activeId ? next : file)),
  };
}

function withEvent(state: BexiaState, name: string, detail?: string, once = false): BexiaState {
  if (once && state.events.some((event) => event.name === name)) return state;
  return {
    ...state,
    events: [...state.events, { name, at: new Date().toISOString(), detail }].slice(-300),
  };
}

function withNotice(state: BexiaState, title: string, body: string): BexiaState {
  const notice: Notice = {
    id: crypto.randomUUID(),
    title,
    body,
    at: new Date().toISOString(),
    read: false,
  };
  return { ...state, notices: [notice, ...state.notices].slice(0, 40) };
}

function sanitizeBrand(brand: Brand): Brand {
  const sector = sectorMeta(brand.sector);
  const services = [...new Set(brand.services.map((item) => item.trim()).filter(Boolean))].slice(0, 8);
  return {
    ...brand,
    name: brand.name.trim().slice(0, 80),
    sector: sector.id,
    sectorLabel: sector.label,
    sensitive: sector.sensitive,
    valueProp: brand.valueProp.trim().slice(0, 280),
    services,
    audience: brand.audience.trim().slice(0, 120),
    zone: brand.zone.trim().slice(0, 80),
    cta: brand.cta.trim().slice(0, 140),
    tone: brand.tone || "equilibrado",
  };
}

export type CloudPayload = Pick<
  BexiaState,
  "files" | "activeId" | "plan" | "planAt" | "consents" | "events" | "bornAt" | "support" | "notices" | "appointments" | "diagnoses"
>;

type Actions = {
  track: (name: string, detail?: string) => void;
  trackOnce: (name: string) => void;
  applyBrand: (brand: Brand) => void;
  loadSample: () => boolean;
  startManual: (url: string) => void;
  updateBrand: (patch: Partial<Brand>) => void;
  addService: (service: string) => void;
  removeService: (service: string) => void;
  confirmAndGenerate: (mode: "replace-drafts" | "keep-approved") => void;
  revealOne: () => void;
  setBlock: (block: BlockId) => void;
  focusPost: (id: string) => void;
  focusNext: () => void;
  approve: (id: string) => { ok: boolean; reason?: string };
  savePost: (id: string, patch: Partial<Post>) => void;
  setPiece: (id: string, patch: Partial<Pick<Post, "media" | "channels" | "channel" | "format">>) => void;
  revertPost: (id: string, index: number) => void;
  regenerateOne: (id: string) => void;
  regenerateBlock: (block: BlockId, includeApproved: boolean) => void;
  reuseFromGallery: (galleryId: string) => { ok: boolean; reason?: string };
  extendMonth: () => void;
  schedule: (id: string, iso: string) => { ok: boolean; reason?: string };
  publish: (id: string, fail: boolean) => { ok: boolean; reason?: string };
  retry: (id: string) => void;
  connect: (channel: Channel) => { ok: boolean; reason?: string };
  disconnect: (channel: Channel) => void;
  setPlan: (plan: PlanId) => void;
  setConsent: (patch: Partial<Consents>) => void;
  addSupport: (message: string, email: string) => void;
  addAppointment: (input: { name: string; when: string; contact: string; topic: string }) => void;
  markNoticesRead: () => void;
  addBrand: () => { ok: boolean; reason?: string };
  setActive: (id: string) => void;
  markCloudSaved: (at: string) => void;
  replaceFromCloud: (payload: CloudPayload) => void;
  wipe: () => void;
  cloudPayload: () => CloudPayload;
  setAi: (patch: Partial<AiSettings>) => void;
  applyTemplate: (id: string, templateId: string) => void;
  applyModelText: (id: string, draft: { hook: string; caption: string; cta: string; modelId: string }) => void;
};

export const useBexia = create<BexiaState & Actions>()(
  persist(
    (set, get) => ({
      ...initial(),
      track: (name, detail) => set((state) => withEvent(state, name, detail)),
      trackOnce: (name) => set((state) => withEvent(state, name, undefined, true)),
      applyBrand: (brand) =>
        set((state) => {
          const current = fileOf(state);
          const next = sanitizeBrand({ ...brand, confirmed: false });
          return withEvent(
            {
              ...putFile(state, {
                ...current,
                brand: next,
                label: next.name || current.label,
                posts: [],
                revealed: 0,
                focusId: null,
                phase: "brand",
                archive: shelve(current.archive, current.posts),
              }),
              diagnoses: rememberDiagnosis(state.diagnoses, next),
            },
            "url_ok",
            next.source,
          );
        }),
      loadSample: () => {
        const current = fileOf(get());
        if (current.posts.some((post) => post.status === "publicado" || post.status === "aprobado")) return false;
        get().applyBrand(sampleBrand());
        set((state) => withEvent(state, "ejemplo", undefined, true));
        return true;
      },
      startManual: (url) => {
        get().applyBrand(emptyBrand(url));
        set((state) => withEvent(state, "manual", undefined, true));
      },
      updateBrand: (patch) =>
        set((state) => {
          const current = fileOf(state);
          if (!current.brand) return state;
          const brand = sanitizeBrand({ ...current.brand, ...patch, confirmed: false });
          return putFile(state, { ...current, brand, label: brand.name || current.label });
        }),
      addService: (service) =>
        set((state) => {
          const current = fileOf(state);
          if (!current.brand) return state;
          const services = [...current.brand.services, service].slice(0, 8);
          return putFile(state, { ...current, brand: sanitizeBrand({ ...current.brand, services }) });
        }),
      removeService: (service) =>
        set((state) => {
          const current = fileOf(state);
          if (!current.brand) return state;
          return putFile(state, {
            ...current,
            brand: { ...current.brand, services: current.brand.services.filter((item) => item !== service) },
          });
        }),
      confirmAndGenerate: (mode) =>
        set((state) => {
          const current = fileOf(state);
          if (!current.brand || current.brand.name.trim().length < 2) return state;
          const brand = sanitizeBrand({ ...current.brand, confirmed: true });
          const fresh = createMonth(brand, current.id, generationSize(state.plan));
          const previous = new Map(current.posts.map((post) => [post.id, post]));
          const posts = fresh.map((post) => {
            const old = previous.get(post.id);
            if (!old) return post;
            if (old.status === "publicado") return old;
            if (mode === "keep-approved" && (old.status === "aprobado" || old.status === "programado")) return old;
            return post;
          });
          const staying = new Set(posts.filter((post) => previous.get(post.id) === post).map((post) => post.id));
          const leaving = current.posts.filter((post) => !staying.has(post.id));
          const archive = shelve(current.archive, leaving);
          let next = putFile(state, {
            ...current,
            brand,
            label: brand.name,
            posts,
            archive,
            revealed: 1,
            focusId: posts[0]?.id ?? null,
            phase: "generating",
            activeBlock: "beneficio",
          });
          next = withEvent(next, "marca_lista");
          next = withEvent(next, "first_post", undefined, true);
          return withNotice(
            next,
            leaving.length > 0 ? "Piezas anteriores en la galería" : "Primera publicación lista",
            leaving.length > 0
              ? "El mes nuevo está en el banco. Lo que ya tenías no se ha borrado: está en la galería y se puede reutilizar."
              : "Puedes revisarla ya. El resto del mes se está preparando y no se publica solo.",
          );
        }),
      revealOne: () =>
        set((state) => {
          const current = fileOf(state);
          if (current.phase !== "generating") return state;
          if (current.revealed >= current.posts.length) {
            return putFile(state, { ...current, phase: "review" });
          }
          const revealed = current.revealed + 1;
          const done = revealed >= current.posts.length;
          let next = putFile(state, { ...current, revealed, phase: done ? "review" : "generating" });
          if (done) {
            next = withNotice(
              next,
              "Mes preparado",
              "Ya están las publicaciones. Revísalas por bloques: Beneficio, Barrera y Búsqueda.",
            );
          }
          return next;
        }),
      setBlock: (block) =>
        set((state) => {
          const current = fileOf(state);
          const pool = current.posts.filter((post, index) => index < current.revealed && post.block === block);
          const first = pool.find((post) => post.status === "borrador" || post.status === "error") ?? pool[0];
          return putFile(state, { ...current, activeBlock: block, focusId: first?.id ?? null });
        }),
      focusPost: (id) =>
        set((state) => putFile(state, { ...fileOf(state), focusId: id })),
      focusNext: () =>
        set((state) => {
          const current = fileOf(state);
          const visible = current.posts.filter((post, index) => index < current.revealed && post.block === current.activeBlock);
          const index = visible.findIndex((post) => post.id === current.focusId);
          const next = visible[index + 1] ?? visible.find((post) => post.status === "borrador") ?? visible[0];
          return putFile(state, { ...current, focusId: next?.id ?? null });
        }),
      approve: (id) => {
        const state = get();
        const current = fileOf(state);
        const post = current.posts.find((item) => item.id === id);
        if (!post || !current.brand) return { ok: false, reason: "No encontramos esa publicación." };
        if (post.status !== "borrador" && post.status !== "error") return { ok: true };
        const flags = safetyIssues(postText(post));
        if (flags.length > 0 && !post.riskAccepted) {
          return { ok: false, reason: flags[0]!.message };
        }
        const allowance = state.plan === "pro" ? 40 : state.plan === "basico" ? 20 : 3;
        const counting = post.status === "borrador" || post.status === "error";
        if (counting && usedApprovals(current.posts) >= allowance) {
          return { ok: false, reason: "Has llegado al límite de tu plan. Puedes ver los precios sin compromiso." };
        }
        set((latest) => {
          const file = fileOf(latest);
          const posts = file.posts.map((item) =>
            item.id === id ? { ...item, status: "aprobado" as const, error: null } : item,
          );
          return withEvent(putFile(latest, { ...file, posts }), "first_decision", "aprobar", true);
        });
        return { ok: true };
      },
      savePost: (id, patch) =>
        set((state) => {
          const current = fileOf(state);
          const posts = current.posts.map((post) => {
            if (post.id !== id) return post;
            const next = { ...post, ...patch, riskAccepted: patch.riskAccepted ?? false };
            const changed = next.caption !== post.caption || next.hook !== post.hook;
            return changed ? { ...next, versions: [...post.versions, snapshot(post)].slice(-12) } : next;
          });
          return withEvent(putFile(state, { ...current, posts }), "first_decision", "editar", true);
        }),
      setPiece: (id, patch) =>
        set((state) => {
          const current = fileOf(state);
          const posts = current.posts.map((post) => {
            if (post.id !== id || post.status === "publicado") return post;
            const touchMedia = patch.media !== undefined || patch.format !== undefined;
            const asked = patch.channels?.filter(
              (item) => item === "instagram" || item === "facebook" || item === "tiktok" || item === "google",
            );
            const channels = asked && asked.length > 0 ? asked : post.channels && post.channels.length > 0 ? post.channels : [post.channel];
            const channel =
              patch.channel === "instagram" || patch.channel === "facebook" || patch.channel === "tiktok" || patch.channel === "google"
                ? patch.channel
                : channels.includes(post.channel)
                  ? post.channel
                  : channels[0]!;
            return {
              ...post,
              media: patch.media === undefined ? post.media : patch.media,
              format: patch.format ?? post.format,
              channels,
              channel,
              status: touchMedia && post.status !== "borrador" ? "borrador" : post.status,
              scheduledAt: touchMedia ? null : post.scheduledAt,
            };
          });
          return putFile(state, { ...current, posts });
        }),
      revertPost: (id, index) =>
        set((state) => {
          const current = fileOf(state);
          const posts = current.posts.map((post) => {
            if (post.id !== id) return post;
            const version = post.versions[index];
            if (!version || post.status === "publicado") return post;
            return {
              ...post,
              hook: version.hook,
              caption: version.caption,
              hashtags: version.hashtags,
              cta: version.cta,
              slides: version.slides,
              riskAccepted: false,
              status: post.status === "programado" ? "aprobado" : post.status,
              scheduledAt: post.status === "programado" ? null : post.scheduledAt,
            };
          });
          return putFile(state, { ...current, posts });
        }),
      regenerateOne: (id) =>
        set((state) => {
          const current = fileOf(state);
          if (!current.brand) return state;
          const posts = current.posts.map((post) => {
            if (post.id !== id || post.status === "publicado") return post;
            return rerender(current.brand!, post);
          });
          return withEvent(putFile(state, { ...current, posts }), "regenerate", "una");
        }),
      regenerateBlock: (block, includeApproved) =>
        set((state) => {
          const current = fileOf(state);
          if (!current.brand) return state;
          const posts = current.posts.map((post) => {
            if (post.block !== block || post.status === "publicado") return post;
            if (!includeApproved && post.status !== "borrador" && post.status !== "error") return post;
            return rerender(current.brand!, post);
          });
          return withEvent(putFile(state, { ...current, posts, activeBlock: block }), "regenerate", block);
        }),
      reuseFromGallery: (galleryId) => {
        const current = fileOf(get());
        const saved = (current.archive ?? []).find((post) => post.id === galleryId);
        const targetId = current.focusId;
        const target = current.posts.find((post) => post.id === targetId);
        if (!saved || !target) return { ok: false, reason: "Elige primero la pieza del mes donde quieres usarla." };
        if (target.status === "publicado") return { ok: false, reason: "Esa pieza ya está publicada. Elige otra." };
        set((state) => {
          const file = fileOf(state);
          const posts = file.posts.map((post) => {
            if (post.id !== targetId || post.status === "publicado") return post;
            return {
              ...post,
              hook: saved.hook,
              caption: saved.caption,
              hashtags: saved.hashtags,
              cta: saved.cta,
              slides: saved.slides,
              media: saved.media ?? null,
              channels: saved.channels ?? [saved.channel],
              channel: saved.channel,
              format: saved.format,
              status: "borrador" as const,
              scheduledAt: null,
              error: null,
              riskAccepted: false,
              versions: [...post.versions, snapshot(post)].slice(-12),
            };
          });
          return putFile(state, { ...file, posts });
        });
        return { ok: true };
      },
      extendMonth: () =>
        set((state) => {
          const current = fileOf(state);
          if (state.plan !== "pro" || !current.brand || current.posts.length >= 40) return state;
          const extra = createMonth(current.brand, current.id, 40).slice(current.posts.length);
          const posts = [...current.posts, ...extra];
          return putFile(state, { ...current, posts, revealed: current.posts.length + 1, phase: "generating" });
        }),
      schedule: (id, iso) => {
        const state = get();
        const current = fileOf(state);
        const post = current.posts.find((item) => item.id === id);
        if (!post) return { ok: false, reason: "No encontramos esa publicación." };
        if (post.status !== "aprobado" && post.status !== "programado") {
          return { ok: false, reason: "Aprueba el texto antes de elegir hora." };
        }
        const target = (post.channels ?? [post.channel]).includes(post.channel) ? post.channel : (post.channels?.[0] ?? post.channel);
        const connected = Boolean(current.networks[target]);
        if (!connected) return { ok: false, reason: "Conecta esa red antes de programar. No pedimos acceso hasta que hayas aprobado algo." };
        if (Number.isNaN(new Date(iso).getTime()) || new Date(iso).getTime() < Date.now() + 60_000) {
          return { ok: false, reason: "Elige una hora futura, al menos un minuto por delante." };
        }
        set((latest) => {
          const file = fileOf(latest);
          const posts = file.posts.map((item) =>
            item.id === id ? { ...item, status: "programado" as const, scheduledAt: iso, error: null } : item,
          );
          const next = withEvent(putFile(latest, { ...file, posts }), "programada");
          return withNotice(next, "Publicación programada", "Queda en el buzón. No sale sola en esta demostración: tú confirmas el envío.");
        });
        return { ok: true };
      },
      publish: (id, fail) => {
        const state = get();
        const current = fileOf(state);
        const post = current.posts.find((item) => item.id === id);
        if (!post) return { ok: false, reason: "No encontramos esa publicación." };
        if (post.status !== "aprobado" && post.status !== "programado" && post.status !== "error") {
          return { ok: false, reason: "Solo se publica lo que ya está aprobado." };
        }
        const target = (post.channels ?? [post.channel]).includes(post.channel) ? post.channel : (post.channels?.[0] ?? post.channel);
        const connected = Boolean(current.networks[target]);
        if (!connected) return { ok: false, reason: "Falta conectar la red de esta publicación." };
        if (fail) {
          set((latest) => {
            const file = fileOf(latest);
            const posts = file.posts.map((item) =>
              item.id === id
                ? { ...item, status: "error" as const, error: "La red no ha aceptado el envío. Tu texto sigue guardado." }
                : item,
            );
            const next = withEvent(putFile(latest, { ...file, posts }), "error_publicacion");
            return withNotice(next, "No se ha publicado", "Puedes reintentar desde el buzón. Nada ha salido a la red.");
          });
          return { ok: false, reason: "La red no ha aceptado el envío. Tu texto sigue guardado." };
        }
        set((latest) => {
          const file = fileOf(latest);
          const posts = file.posts.map((item) =>
            item.id === id
              ? { ...item, status: "publicado" as const, publishedAt: new Date().toISOString(), error: null }
              : item,
          );
          const next = withEvent(putFile(latest, { ...file, posts }), "publicada");
          return withNotice(
            next,
            "Marcada como publicada",
            "En esta demostración no sale a la red. Queda registrada en tu panel.",
          );
        });
        return { ok: true };
      },
      retry: (id) =>
        set((state) => {
          const current = fileOf(state);
          const posts = current.posts.map((post) =>
            post.id === id && post.status === "error" ? { ...post, status: "aprobado" as const, error: null } : post,
          );
          return putFile(state, { ...current, posts });
        }),
      connect: (channel) => {
        const current = fileOf(get());
        if (!current.posts.some((post) => post.status !== "borrador")) {
          return { ok: false, reason: "Aprueba al menos una publicación antes de conectar las redes." };
        }
        set((state) => {
          const file = fileOf(state);
          const networks = {
            ...file.networks,
            [channel]: true,
            at: new Date().toISOString(),
          };
          return withEvent(putFile(state, { ...file, networks }), "red_conectada", channel);
        });
        return { ok: true };
      },
      disconnect: (channel) =>
        set((state) => {
          const file = fileOf(state);
          return putFile(state, { ...file, networks: { ...file.networks, [channel]: false } });
        }),
      setPlan: (plan) =>
        set((state) =>
          withEvent(
            { ...state, plan, planAt: new Date().toISOString() },
            "plan_activado",
            plan,
          ),
        ),
      setConsent: (patch) =>
        set((state) => {
          const consents = { ...state.consents, ...patch };
          if (patch.privacy) consents.privacyAt = new Date().toISOString();
          if (patch.privacy === false) consents.privacyAt = null;
          if (patch.marketing === true) consents.marketingAt = new Date().toISOString();
          if (patch.marketing === false) consents.marketingAt = null;
          if (patch.cookies) consents.cookiesAt = new Date().toISOString();
          if (patch.aiTraining === true) consents.aiTrainingAt = new Date().toISOString();
          if (patch.aiTraining === false) consents.aiTrainingAt = null;
          return { ...state, consents };
        }),
      addSupport: (message, email) =>
        set((state) => ({
          ...state,
          support: [...state.support, { at: new Date().toISOString(), message: message.slice(0, 1000), email: email.slice(0, 120) }].slice(-20),
        })),
      addAppointment: (input) =>
        set((state) => ({
          ...state,
          appointments: [
            {
              id: `cita-${Date.now()}`,
              at: new Date().toISOString(),
              slot: slotFromWhen(input.when),
              name: input.name.trim().slice(0, 80),
              when: input.when.trim().slice(0, 80),
              contact: input.contact.trim().slice(0, 120),
              topic: input.topic.trim().slice(0, 280),
            },
            ...(state.appointments ?? []),
          ].slice(0, 20),
        })),
      markNoticesRead: () =>
        set((state) => ({ ...state, notices: state.notices.map((notice) => ({ ...notice, read: true })) })),
      addBrand: () => {
        const state = get();
        if (state.plan !== "pro") return { ok: false, reason: "El plan Pro permite hasta tres marcas." };
        if (state.files.length >= 3) return { ok: false, reason: "Ya tienes tres marcas." };
        const id = `marca-${state.files.length + 1}`;
        set({ ...state, activeId: id, files: [...state.files, blankFile(id)] });
        return { ok: true };
      },
      setActive: (id) => set((state) => (state.files.some((file) => file.id === id) ? { ...state, activeId: id } : state)),
      markCloudSaved: (at) => set({ cloudSavedAt: at }),
      replaceFromCloud: (payload) =>
        set((state) => ({
          ...state,
          files: payload.files?.length ? payload.files : state.files,
          activeId: payload.activeId || state.activeId,
          plan: payload.plan || state.plan,
          planAt: payload.planAt,
          consents: payload.consents || state.consents,
          events: payload.events || [],
          bornAt: payload.bornAt || state.bornAt,
          support: payload.support || [],
          notices: payload.notices || [],
          appointments: payload.appointments || [],
          diagnoses: payload.diagnoses || [],
          cloudSavedAt: new Date().toISOString(),
        })),
      wipe: () => set((state) => ({ ...initial(), ai: normalizeAi(state.ai), events: [{ name: "datos_borrados", at: new Date().toISOString() }] })),
      cloudPayload: () => {
        const state = get();
        return {
          files: state.files,
          activeId: state.activeId,
          plan: state.plan,
          planAt: state.planAt,
          consents: state.consents,
          events: state.events,
          bornAt: state.bornAt,
          support: state.support,
          notices: state.notices,
          appointments: state.appointments ?? [],
          diagnoses: state.diagnoses ?? [],
        };
      },
      setAi: (patch) =>
        set((state) => {
          const current = normalizeAi(state.ai);
          return {
            ...state,
            ai: normalizeAi({
              ...current,
              ...patch,
              enabled: patch.enabled ? { ...current.enabled, ...patch.enabled } : current.enabled,
              defaults: patch.defaults ? { ...current.defaults, ...patch.defaults } : current.defaults,
              order: patch.order ?? current.order,
              ledger: patch.ledger === undefined ? current.ledger : patch.ledger,
            }),
          };
        }),
      applyTemplate: (id, templateId) =>
        set((state) => {
          const current = fileOf(state);
          if (!current.brand) return state;
          let hits = 0;
          const posts = current.posts.map((post) => {
            if (post.id !== id || post.status === "publicado") return post;
            hits += 1;
            return fillFromTemplate(current.brand!, post, templateId);
          });
          const ai = normalizeAi(state.ai);
          return putFile({ ...state, ai: { ...ai, templateHits: ai.templateHits + hits } }, { ...current, posts });
        }),
      applyModelText: (id, draft) =>
        set((state) => {
          const current = fileOf(state);
          const posts = current.posts.map((post) => {
            if (post.id !== id || post.status === "publicado") return post;
            const slides =
              post.format === "imagen"
                ? []
                : [draft.hook, draft.caption.split("\n")[0] ?? draft.hook, draft.cta].filter(Boolean).slice(0, post.format === "reel" ? 3 : 4);
            return {
              ...post,
              hook: draft.hook,
              caption: draft.caption,
              cta: draft.cta,
              slides,
              origin: "modelo" as const,
              modelId: draft.modelId,
              status: "borrador" as const,
              scheduledAt: null,
              error: null,
              riskAccepted: false,
              versions: [...post.versions, snapshot(post)].slice(-12),
            };
          });
          return withEvent(putFile(state, { ...current, posts }), "regenerate", "modelo");
        }),
    }),
    { name: "bexia-v1", skipHydration: true, merge: (persisted, current) => {
      const saved = persisted as Partial<BexiaState> | undefined;
      const files = (saved?.files ?? current.files).map((file) => ({
        ...file,
        archive: file.archive ?? [],
        networks: {
          ...({ instagram: false, facebook: false, tiktok: false, google: false, at: null } satisfies BrandFile["networks"]),
          ...file.networks,
        },
      }));
      return {
        ...current,
        ...saved,
        files,
        appointments: saved?.appointments ?? [],
        diagnoses: saved?.diagnoses ?? [],
        consents: { ...emptyConsents(), ...saved?.consents },
        ai: normalizeAi(saved?.ai ?? current.ai),
      };
    } },
  ),
);

export function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const unsub = useBexia.persist.onFinishHydration(() => {
      if (alive) setReady(true);
    });
    void useBexia.persist.rehydrate();
    if (useBexia.persist.hasHydrated()) setReady(true);
    return () => {
      alive = false;
      unsub();
    };
  }, []);
  return ready;
}

