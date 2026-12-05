import { createServerFn } from "@tanstack/react-start";
import { parseBusinessPage } from "./parse-page";
import type { Brand } from "./types";

export type AnalyzeResponse = { ok: true; brand: Brand } | { ok: false; message: string };

function isBlockedIp(address: string) {
  const ip = address.toLowerCase();
  if (ip === "::1" || ip === "0.0.0.0") return true;
  if (ip.startsWith("fe80:") || ip.startsWith("fc") || ip.startsWith("fd")) return true;
  const match = ip.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (!match) return false;
  const a = Number(match[1]);
  const b = Number(match[2]);
  if (a === 10 || a === 127 || a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

async function assertPublic(url: URL) {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Solo aceptamos direcciones http o https.");
  }
  if (url.username || url.password) throw new Error("La dirección no puede llevar usuario ni contraseña.");
  if (url.port && url.port !== "80" && url.port !== "443") {
    throw new Error("Usa la dirección pública del negocio, sin puertos internos.");
  }
  const host = url.hostname.toLowerCase();
  if (!host.includes(".") || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Esa dirección no parece una web pública.");
  }
  const { lookup } = await import("node:dns/promises");
  const records = await lookup(host, { all: true });
  if (records.length === 0 || records.some((record) => isBlockedIp(record.address))) {
    throw new Error("No leemos direcciones internas o privadas.");
  }
}

async function readLimited(response: Response, max: number) {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let size = 0;
  let out = "";
  while (size < max) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    out += decoder.decode(value, { stream: true });
    if (size >= max) {
      await reader.cancel();
      break;
    }
  }
  return out;
}

export const analyzeUrl = createServerFn({ method: "POST" })
  .validator((data: { url: string }) => {
    if (!data || typeof data.url !== "string" || data.url.length > 300) {
      throw new Error("Pega una dirección completa, por ejemplo https://tunegocio.es");
    }
    return { url: data.url.trim() };
  })
  .handler(async ({ data }): Promise<AnalyzeResponse> => {
    let current: URL;
    try {
      current = new URL(data.url);
    } catch {
      return { ok: false, message: "Esa dirección no es válida. Revisa que lleve el dominio, por ejemplo tunegocio.es." };
    }
    try {
      for (let hop = 0; hop < 3; hop += 1) {
        await assertPublic(current);
        const response = await fetch(current, {
          redirect: "manual",
          signal: AbortSignal.timeout(8000),
          headers: {
            Accept: "text/html,application/xhtml+xml",
            "User-Agent": "BexIA/0.1 (lectura pedida por el dueno del negocio)",
          },
        });
        if (response.status >= 300 && response.status < 400) {
          const location = response.headers.get("location");
          if (!location) return { ok: false, message: "La web redirige sin decir a dónde. Prueba con la dirección final." };
          current = new URL(location, current);
          continue;
        }
        if (!response.ok) {
          return {
            ok: false,
            message: `La web ha respondido ${response.status}. Puede estar caída. Prueba de nuevo o rellena el resumen a mano.`,
          };
        }
        const type = response.headers.get("content-type") ?? "";
        if (!type.includes("html") && !type.includes("text/plain") && type !== "") {
          return { ok: false, message: "Esa dirección no parece una página web. Pega la home del negocio." };
        }
        const html = await readLimited(response, 400_000);
        if (html.trim().length < 40) {
          return { ok: false, message: "La página ha llegado casi vacía. Rellena el resumen a mano." };
        }
        return { ok: true, brand: parseBusinessPage(html, current.toString()) };
      }
      return { ok: false, message: "La web da demasiadas vueltas. Pega la dirección final o rellena el resumen a mano." };
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (/abort|timeout/i.test(message)) {
        return { ok: false, message: "La web ha tardado demasiado. Prueba otra vez o rellena el resumen a mano." };
      }
      if (message) return { ok: false, message };
      return { ok: false, message: "No hemos podido leer esa web. Prueba de nuevo o rellena el resumen a mano." };
    }
  });
