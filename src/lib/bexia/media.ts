import type { Channel, Post, PostMedia } from "./types";

const CHANNELS: Channel[] = ["instagram", "facebook", "tiktok", "google"];

export function channelsOf(post: Pick<Post, "channel" | "channels">): Channel[] {
  const list = (post.channels ?? []).filter((item): item is Channel => CHANNELS.includes(item));
  if (list.length > 0) return list;
  return CHANNELS.includes(post.channel) ? [post.channel] : ["instagram"];
}

function withoutTail(caption: string) {
  return caption
    .replace(/\n*Más contexto en la web de [^.\n]+\.?\s*/g, "\n\n")
    .replace(/\n*Si quieres el detalle, está en la web de [^.\n]+\.?\s*/g, "\n\n")
    .replace(/\n*No añadimos nada que no esté ahí\.?\s*/g, "\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function leadOf(caption: string, name: string) {
  return (caption.split(/\n\n+/)[0] ?? `${name}.`).split(/(?<=[.!?])\s+/)[0] ?? caption;
}

export function viewFor(post: Post, channel: Channel, name: string): Post {
  const stripped = withoutTail(post.caption);
  const legal = stripped.split(/\n\n+/).find((part) => part.startsWith("Información general")) ?? "";
  if (channel === "facebook") {
    const caption = [leadOf(stripped, name), `Si quieres el detalle, está en la web de ${name}. No añadimos nada que no esté ahí.`, legal]
      .filter(Boolean)
      .join("\n\n");
    return { ...post, channel, caption, hashtags: post.hashtags.slice(0, 2) };
  }
  if (channel === "tiktok") {
    return { ...post, channel, format: "reel", caption: [leadOf(stripped, name), legal].filter(Boolean).join("\n\n"), hashtags: post.hashtags.slice(0, 3) };
  }
  if (channel === "google") {
    const place = stripped.split(/\n\n+/).find((part) => part.startsWith(name)) ?? "";
    const caption = [leadOf(stripped, name), place === leadOf(stripped, name) ? "" : place, legal].filter(Boolean).join("\n\n");
    return { ...post, channel, format: "imagen", caption, hashtags: [] };
  }
  return { ...post, channel, caption: stripped, hashtags: post.hashtags.slice(0, 5) };
}

function svg(body: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">${body}</svg>`,
  )}`;
}

export function galleryFor(name: string): { label: string; media: PostMedia }[] {
  const safe = name.replace(/[<>&]/g, "").slice(0, 28) || "Tu negocio";
  const caption = `<text x="64" y="920" fill="#F4EFE6" font-family="Georgia, serif" font-size="42">${safe}</text>`;
  const plates = [
    ["Azul", `<rect width="800" height="1000" fill="#0E3A5B"/>${caption}`],
    ["Coral", `<rect width="800" height="1000" fill="#F4EFE6"/><rect y="760" width="800" height="240" fill="#C4513C"/>${caption}`],
    ["Papel", `<rect width="800" height="1000" fill="#F7F1E8"/><circle cx="620" cy="220" r="140" fill="#0E3A5B"/><text x="64" y="920" fill="#0E3A5B" font-family="Georgia, serif" font-size="42">${safe}</text>`],
    ["Bloques", `<rect width="800" height="1000" fill="#14324A"/><rect x="70" y="120" width="280" height="360" fill="#C4513C"/><rect x="390" y="280" width="320" height="220" fill="#F4EFE6"/>${caption}`],
    ["Franja", `<rect width="800" height="1000" fill="#F4EFE6"/><rect x="0" y="0" width="800" height="28" fill="#C4513C"/><text x="64" y="520" fill="#0E3A5B" font-family="Georgia, serif" font-size="64">${safe}</text>`],
    ["Señal", `<rect width="800" height="1000" fill="#1F6B4A"/><circle cx="400" cy="420" r="180" fill="#F4EFE6"/>${caption}`],
  ] as const;
  return plates.map(([label, body]) => ({
    label,
    media: { kind: "image", label, origin: "galeria", inline: svg(body) },
  }));
}

export function aiImageUrl(hook: string) {
  const prompt = `Quiet daylight photograph of a small local business interior in Spain, natural light, no text, no logos, no watermarks, no recognizable faces. Subject: ${hook.slice(0, 80)}`;
  const seed = Math.floor(Math.random() * 9000) + 1;
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=768&height=960&nologo=true&model=flux&seed=${seed}`;
}

function db() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("bexia-media", 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("files")) request.result.createObjectStore("files");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("No se ha podido abrir el archivo local."));
  });
}

export async function putBlob(ref: string, blob: Blob) {
  const database = await db();
  await new Promise<void>((resolve, reject) => {
    const tx = database.transaction("files", "readwrite");
    tx.objectStore("files").put(blob, ref);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("No se ha guardado el archivo."));
  });
  database.close();
}

export async function readBlobUrl(ref: string) {
  const database = await db();
  const blob = await new Promise<Blob | null>((resolve, reject) => {
    const tx = database.transaction("files", "readonly");
    const request = tx.objectStore("files").get(ref);
    request.onsuccess = () => resolve((request.result as Blob | undefined) ?? null);
    request.onerror = () => reject(request.error ?? new Error("No se ha podido leer el archivo."));
  });
  database.close();
  return blob ? URL.createObjectURL(blob) : null;
}

async function compress(file: File, max: number, quality: number) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Este navegador no puede preparar la imagen.");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", quality);
}

export async function mediaFromFile(file: File): Promise<PostMedia> {
  if (file.type.startsWith("video/")) {
    if (file.size > 12 * 1024 * 1024) throw new Error("El vídeo pasa de 12 MB. Elige uno más corto.");
    const ref = `vid-${crypto.randomUUID()}`;
    await putBlob(ref, file);
    return { kind: "video", label: file.name || "Vídeo", origin: "subida", ref };
  }
  if (!file.type.startsWith("image/")) throw new Error("Elige una imagen o un vídeo.");
  if (file.size > 15 * 1024 * 1024) throw new Error("La imagen es demasiado grande.");
  const inline = await compress(file, 960, 0.72);
  if (inline.length < 140_000) return { kind: "image", label: file.name || "Imagen", origin: "subida", inline };
  const ref = `img-${crypto.randomUUID()}`;
  const blob = await (await fetch(inline)).blob();
  await putBlob(ref, blob);
  return { kind: "image", label: file.name || "Imagen", origin: "subida", ref };
}
