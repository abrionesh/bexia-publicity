import { a as costMicroEur, c as modelById, f as planCalls, i as buildUserPrompt, n as HARD_BUDGET_MICRO, p as readDraftJson, t as FIXED_INSTRUCTION } from "./catalog-3m0koDpY.mjs";
import { n as safetyIssues, t as postText } from "./safety-fRPQ9oia.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CbX-Pmcx.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/desk.functions-BRdp07Q8.js
function madridParts(date = /* @__PURE__ */ new Date()) {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Europe/Madrid",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(date);
	const pick = (type) => parts.find((part) => part.type === type)?.value ?? "00";
	const day = `${pick("year")}-${pick("month")}-${pick("day")}`;
	return {
		month: day.slice(0, 7),
		day
	};
}
function toLedger(row, stamp = madridParts()) {
	if (!row || row.month !== stamp.month) return {
		month: stamp.month,
		day: stamp.day,
		calls: 0,
		dayCalls: 0,
		tokensIn: 0,
		tokensOut: 0,
		microEur: 0
	};
	const sameDay = row.day === stamp.day;
	return {
		month: row.month,
		day: stamp.day,
		calls: Number(row.calls) || 0,
		dayCalls: sameDay ? Number(row.day_calls) || 0 : 0,
		tokensIn: Number(row.tokens_in) || 0,
		tokensOut: Number(row.tokens_out) || 0,
		microEur: Number(row.micro_eur) || 0
	};
}
async function readLedger(userId) {
	const { getSql } = await import("./db-Do_X5bcI.mjs").then((n) => n.t).then((n) => n.t);
	return toLedger((await (await getSql()).query("select month, day, calls, day_calls, tokens_in, tokens_out, micro_eur from bexia_ai_ledger where user_id = $1 and month = $2", [userId, madridParts().month]))[0]);
}
async function addUsage(userId, tokensIn, tokensOut, microEur) {
	const { getSql } = await import("./db-Do_X5bcI.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	const stamp = madridParts();
	return toLedger((await sql.query(`insert into bexia_ai_ledger (user_id, month, day, calls, day_calls, tokens_in, tokens_out, micro_eur)
     values ($1, $2, $3, 1, 1, $4, $5, $6)
     on conflict (user_id, month) do update set
       calls = bexia_ai_ledger.calls + 1,
       day = excluded.day,
       day_calls = case when bexia_ai_ledger.day = excluded.day then bexia_ai_ledger.day_calls + 1 else 1 end,
       tokens_in = bexia_ai_ledger.tokens_in + excluded.tokens_in,
       tokens_out = bexia_ai_ledger.tokens_out + excluded.tokens_out,
       micro_eur = bexia_ai_ledger.micro_eur + excluded.micro_eur,
       updated_at = now()
     returning month, day, calls, day_calls, tokens_in, tokens_out, micro_eur`, [
		userId,
		stamp.month,
		stamp.day,
		tokensIn,
		tokensOut,
		microEur
	]))[0], stamp);
}
var aiStatus_createServerFn_handler = createServerRpc({
	id: "f85c076d73bc2fba6c8fdae5b5aea73b8e2c62b4a16ad11a9125b952f059fac3",
	name: "aiStatus",
	filename: "src/lib/bexia/ai/desk.functions.ts"
}, (opts) => aiStatus.__executeServer(opts));
var aiStatus = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(aiStatus_createServerFn_handler, async ({ context }) => {
	const ledger = await readLedger(context.userId);
	return {
		ok: true,
		xai: Boolean(process.env.XAI_API_KEY),
		ledger
	};
});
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
async function openAiChat(url, key, model, system, user, maxOutput) {
	const headers = { "Content-Type": "application/json" };
	if (key) headers.Authorization = `Bearer ${key}`;
	let response;
	try {
		response = await fetch(url, {
			method: "POST",
			headers,
			signal: AbortSignal.timeout(18e3),
			body: JSON.stringify({
				model,
				temperature: .3,
				max_tokens: maxOutput,
				messages: [{
					role: "system",
					content: system
				}, {
					role: "user",
					content: user
				}]
			})
		});
	} catch {
		return {
			ok: false,
			message: "No ha respondido a tiempo."
		};
	}
	if (!response.ok) return {
		ok: false,
		message: `Ha respondido ${response.status}.`
	};
	const body = await response.json();
	const text = body.choices?.[0]?.message?.content ?? "";
	return {
		ok: true,
		text,
		tokensIn: body.usage?.prompt_tokens ?? Math.ceil((system.length + user.length) / 4),
		tokensOut: body.usage?.completion_tokens ?? Math.ceil(text.length / 4)
	};
}
async function geminiChat(key, model, system, user, maxOutput) {
	let response;
	try {
		response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			signal: AbortSignal.timeout(18e3),
			body: JSON.stringify({
				systemInstruction: { parts: [{ text: system }] },
				contents: [{
					role: "user",
					parts: [{ text: user }]
				}],
				generationConfig: {
					temperature: .3,
					maxOutputTokens: maxOutput,
					responseMimeType: "application/json"
				}
			})
		});
	} catch {
		return {
			ok: false,
			message: "No ha respondido a tiempo."
		};
	}
	if (!response.ok) return {
		ok: false,
		message: `Ha respondido ${response.status}.`
	};
	const body = await response.json();
	const text = body.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("") ?? "";
	return {
		ok: true,
		text,
		tokensIn: body.usageMetadata?.promptTokenCount ?? Math.ceil((system.length + user.length) / 4),
		tokensOut: body.usageMetadata?.candidatesTokenCount ?? Math.ceil(text.length / 4)
	};
}
async function callModel(id, system, user, maxOutput, groqKey, geminiKey) {
	const model = modelById(id);
	if (!model) return {
		ok: false,
		message: "Modelo desconocido."
	};
	if (id === "pollinations-fast") return openAiChat("https://text.pollinations.ai/openai", null, model.remoteModel, system, user, maxOutput);
	if (id === "groq-llama") return openAiChat("https://api.groq.com/openai/v1/chat/completions", groqKey, model.remoteModel, system, user, maxOutput);
	if (id === "gemini-flash") return geminiChat(geminiKey, model.remoteModel, system, user, maxOutput);
	if (id === "grok-cheap") {
		const apiKey = process.env.XAI_API_KEY;
		if (!apiKey) return {
			ok: false,
			message: "Sin clave de la plataforma."
		};
		return openAiChat("https://api.x.ai/v1/chat/completions", apiKey, model.remoteModel, system, user, maxOutput);
	}
	return {
		ok: false,
		message: "Ese modelo no se llama desde aquí."
	};
}
var polishDraft_createServerFn_handler = createServerRpc({
	id: "4dc48af1c7f1436f9eeccd489fdb07bb8b7be77a296eebe209dc4a66924149b8",
	name: "polishDraft",
	filename: "src/lib/bexia/ai/desk.functions.ts"
}, (opts) => polishDraft.__executeServer(opts));
var polishDraft = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => asBody(data)).handler(polishDraft_createServerFn_handler, async ({ data, context }) => {
	if (!data.name || !data.draftHook) return {
		ok: false,
		message: "Falta el borrador de la plantilla.",
		ledger: await readLedger(context.userId)
	};
	const ledger = await readLedger(context.userId);
	const enabled = {};
	for (const id of data.order) enabled[id] = data.enabled.includes(id);
	const route = planCalls({
		order: data.order,
		enabled,
		allowPaid: data.allowPaid,
		paused: data.paused,
		hasXai: Boolean(process.env.XAI_API_KEY),
		hasGroq: data.groqKey.length > 10,
		hasGemini: data.geminiKey.length > 10,
		dayCalls: ledger.dayCalls,
		dailyCap: data.dailyCap,
		spentMicro: ledger.microEur,
		budgetMicro: data.budgetMicroEur,
		maxOutput: data.maxOutput
	});
	if (route.blocked) return {
		ok: false,
		message: route.blocked,
		notes: route.notes,
		ledger
	};
	const user = buildUserPrompt(data);
	const notes = [...route.notes];
	let latest = ledger;
	for (const id of route.calls) {
		const hit = await callModel(id, FIXED_INSTRUCTION, user, data.maxOutput, data.groqKey, data.geminiKey);
		const model = modelById(id);
		const label = model?.label ?? id;
		if (!hit.ok) {
			latest = await addUsage(context.userId, 0, 0, 0);
			notes.push(`${label}: ${hit.message}`);
			continue;
		}
		const micro = costMicroEur(id, hit.tokensIn, hit.tokensOut);
		latest = await addUsage(context.userId, hit.tokensIn, hit.tokensOut, micro);
		const draft = readDraftJson(hit.text);
		if (!draft) {
			notes.push(`${label}: no ha devuelto un texto usable. No se reintenta de pago.`);
			if (model?.paid) break;
			continue;
		}
		const flags = safetyIssues(postText({
			...draft,
			slides: []
		}));
		if (flags.length > 0) return {
			ok: false,
			message: `${label} ha añadido algo que no podemos publicar (${flags[0].message}) Se queda la plantilla. La llamada sí ha contado.`,
			notes,
			ledger: latest
		};
		const price = model?.paid ? "de pago" : "0 €";
		return {
			ok: true,
			hook: draft.hook,
			caption: draft.caption,
			cta: draft.cta || data.cta,
			modelId: id,
			note: `${label} ha reescrito la pieza. ${hit.tokensIn.toLocaleString("es-ES")} tokens de entrada, ${hit.tokensOut.toLocaleString("es-ES")} de salida. ${price}.`,
			notes,
			ledger: latest
		};
	}
	return {
		ok: false,
		message: "Ningún modelo ha dejado un texto usable. Se queda la plantilla.",
		notes,
		ledger: latest
	};
});
//#endregion
export { aiStatus_createServerFn_handler, polishDraft_createServerFn_handler };
