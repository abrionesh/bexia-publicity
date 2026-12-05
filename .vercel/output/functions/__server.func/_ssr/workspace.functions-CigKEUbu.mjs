import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CbX-Pmcx.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workspace.functions-CigKEUbu.js
function assertPayload(data) {
	if (!data || typeof data !== "object") throw new Error("Datos no válidos.");
	if (JSON.stringify(data).length > 5e5) throw new Error("El espacio ocupa demasiado. Borra borradores que no necesites.");
	const payload = data;
	if (!Array.isArray(payload.files)) throw new Error("Falta la marca.");
	return payload;
}
var saveWorkspace_createServerFn_handler = createServerRpc({
	id: "9fc34f050f4a6ade554cd36903afe6d992c3903f88e78238f7fe10c1c9e3adaa",
	name: "saveWorkspace",
	filename: "src/lib/bexia/workspace.functions.ts"
}, (opts) => saveWorkspace.__executeServer(opts));
var saveWorkspace = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => assertPayload(data)).handler(saveWorkspace_createServerFn_handler, async ({ data, context }) => {
	const { getSql } = await import("./db-Do_X5bcI.mjs").then((n) => n.t).then((n) => n.t);
	await (await getSql()).query(`insert into bexia_workspace (user_id, payload, updated_at)
       values ($1, $2::jsonb, now())
       on conflict (user_id) do update set payload = excluded.payload, updated_at = now()`, [context.userId, JSON.stringify(data)]);
	return {
		ok: true,
		savedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
});
var loadWorkspace_createServerFn_handler = createServerRpc({
	id: "28984812de247df207c60bbea5e44017e02f1715fe9cd0822eeeb10ba3571169",
	name: "loadWorkspace",
	filename: "src/lib/bexia/workspace.functions.ts"
}, (opts) => loadWorkspace.__executeServer(opts));
var loadWorkspace = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(loadWorkspace_createServerFn_handler, async ({ context }) => {
	const { getSql } = await import("./db-Do_X5bcI.mjs").then((n) => n.t).then((n) => n.t);
	const row = (await (await getSql()).query("select payload, updated_at from bexia_workspace where user_id = $1", [context.userId]))[0];
	if (!row) return {
		ok: true,
		payload: null,
		updatedAt: null
	};
	return {
		ok: true,
		payload: typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload,
		updatedAt: String(row.updated_at)
	};
});
var deleteWorkspace_createServerFn_handler = createServerRpc({
	id: "03cc28ca2d0e83fa93bf265cee868e19a12295b457a8554d6f5319564e4ef1a4",
	name: "deleteWorkspace",
	filename: "src/lib/bexia/workspace.functions.ts"
}, (opts) => deleteWorkspace.__executeServer(opts));
var deleteWorkspace = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(deleteWorkspace_createServerFn_handler, async ({ context }) => {
	const { getSql } = await import("./db-Do_X5bcI.mjs").then((n) => n.t).then((n) => n.t);
	await (await getSql()).query("delete from bexia_workspace where user_id = $1", [context.userId]);
	return { ok: true };
});
//#endregion
export { deleteWorkspace_createServerFn_handler, loadWorkspace_createServerFn_handler, saveWorkspace_createServerFn_handler };
