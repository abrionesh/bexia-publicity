import { n as HARD_BUDGET_MICRO } from "./catalog-3m0koDpY.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CbX-Pmcx.mjs";
import { t as createSsrRpc } from "./createSsrRpc-B2Izd0c7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/desk.functions-zD28x3F1.js
var aiStatus = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("f85c076d73bc2fba6c8fdae5b5aea73b8e2c62b4a16ad11a9125b952f059fac3"));
function clip(value, max) {
	if (typeof value !== "string") return "";
	return value.replace(/\s+/g, " ").trim().slice(0, max);
}
function asBody(data) {
	if (!data || typeof data !== "object") throw new Error("Faltan los datos del negocio.");
	const maxOutput = data.maxOutput === 120 || data.maxOutput === 240 ? data.maxOutput : 180;
	const channel = data.channel === "facebook" ? "facebook" : "instagram";
	const block = data.block === "barrera" || data.block === "busqueda" ? data.block : "beneficio";
	return {
		name: clip(data.name, 80),
		sector: clip(data.sector, 80),
		sensitive: Boolean(data.sensitive),
		valueProp: clip(data.valueProp, 280),
		service: clip(data.service, 80),
		audience: clip(data.audience, 120),
		zone: clip(data.zone, 80),
		cta: clip(data.cta, 140),
		tone: clip(data.tone, 40),
		channel,
		block,
		templateName: clip(data.templateName, 80) || "Plantilla",
		draftHook: clip(data.draftHook, 80),
		draftCaption: clip(data.draftCaption, 700),
		order: Array.isArray(data.order) ? data.order.filter((id) => typeof id === "string").slice(0, 8) : [],
		enabled: Array.isArray(data.enabled) ? data.enabled.filter((id) => typeof id === "string").slice(0, 8) : [],
		allowPaid: Boolean(data.allowPaid),
		paused: Boolean(data.paused),
		dailyCap: Math.min(20, Math.max(1, Math.round(Number(data.dailyCap) || 8))),
		maxOutput,
		budgetMicroEur: Math.min(HARD_BUDGET_MICRO, Math.max(0, Math.round(Number(data.budgetMicroEur) || 0))),
		groqKey: clip(data.groqKey, 200),
		geminiKey: clip(data.geminiKey, 200)
	};
}
var polishDraft = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => asBody(data)).handler(createSsrRpc("4dc48af1c7f1436f9eeccd489fdb07bb8b7be77a296eebe209dc4a66924149b8"));
//#endregion
export { polishDraft as n, aiStatus as t };
