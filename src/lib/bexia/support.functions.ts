import { createServerFn } from "@tanstack/react-start";

const OWNER = "abrionesh";
const REPO = "bexia-publicity";

export type SupportResult = { ok: true; url: string; number: number } | { ok: false; message: string };

function cleanMessage(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, 1000);
}

async function githubToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  const { execFile } = await import("node:child_process");
  return new Promise<string>((resolve, reject) => {
    execFile("gh", ["auth", "token"], { timeout: 8000 }, (error, stdout) => {
      const token = stdout.trim();
      if (error || !token) reject(error ?? new Error("sin sesión"));
      else resolve(token);
    });
  });
}

export const sendSupport = createServerFn({ method: "POST" })
  .validator((data: { message?: string }) => {
    const message = cleanMessage(data?.message);
    if (message.length < 8) throw new Error("Escribe al menos una frase, unos 8 caracteres. Así sabemos qué necesitas.");
    return { message };
  })
  .handler(async ({ data }): Promise<SupportResult> => {
    const title = data.message.split("\n")[0]!.replace(/\s+/g, " ").slice(0, 80);
    const body = `${data.message}\n\n---\nEnviado desde Ayuda de BexIA. El correo no se incluye: el repositorio es público.`;
    let token = "";
    try {
      token = await githubToken();
    } catch {
      return { ok: false, message: "No hay sesión de GitHub en el servidor. El mensaje se queda en este dispositivo." };
    }
    try {
      const response = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/issues`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "User-Agent": "bexia",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        body: JSON.stringify({ title, body }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        return { ok: false, message: `GitHub no ha aceptado el mensaje (${response.status}). Sigue guardado aquí.` };
      }
      const issue = (await response.json()) as { html_url?: string; number?: number };
      if (!issue.html_url || !issue.number) return { ok: false, message: "GitHub no ha devuelto el enlace. Sigue guardado aquí." };
      return { ok: true, url: issue.html_url, number: issue.number };
    } catch {
      return { ok: false, message: "No se ha podido contactar con GitHub. El mensaje sigue guardado aquí." };
    }
  });
