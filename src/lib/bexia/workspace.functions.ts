import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { CloudPayload } from "./store";

function assertPayload(data: unknown): CloudPayload {
  if (!data || typeof data !== "object") throw new Error("Datos no válidos.");
  const raw = JSON.stringify(data);
  if (raw.length > 500_000) throw new Error("El espacio ocupa demasiado. Borra borradores que no necesites.");
  const payload = data as CloudPayload;
  if (!Array.isArray(payload.files)) throw new Error("Falta la marca.");
  return payload;
}

export const saveWorkspace = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: CloudPayload) => assertPayload(data))
  .handler(async ({ data, context }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql.query(
      `insert into bexia_workspace (user_id, payload, updated_at)
       values ($1, $2::jsonb, now())
       on conflict (user_id) do update set payload = excluded.payload, updated_at = now()`,
      [context.userId, JSON.stringify(data)],
    );
    return { ok: true as const, savedAt: new Date().toISOString() };
  });

export const loadWorkspace = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql.query<{ payload: CloudPayload | string; updated_at: string }>(
      "select payload, updated_at from bexia_workspace where user_id = $1",
      [context.userId],
    );
    const row = rows[0];
    if (!row) return { ok: true as const, payload: null, updatedAt: null };
    const payload = typeof row.payload === "string" ? (JSON.parse(row.payload) as CloudPayload) : row.payload;
    return { ok: true as const, payload, updatedAt: String(row.updated_at) };
  });

export const deleteWorkspace = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql.query("delete from bexia_workspace where user_id = $1", [context.userId]);
    return { ok: true as const };
  });
