import { o as __toESM } from "../_runtime.mjs";
import { c as modelById, f as planCalls, l as normalizeAi } from "./catalog-Bk_T8ann.mjs";
import { n as TEMPLATES } from "./engine-Bp3vd1i_.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia } from "./router-D7odproE.mjs";
import { t as Button } from "./button-BYkXSTua.mjs";
import { n as polishDraft } from "./desk.functions-OUMujI_P.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/draft-tools-C5adxPce.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DraftTools({ postId }) {
	const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]);
	const aiRaw = useBexia((state) => state.ai);
	const ai = (0, import_react.useMemo)(() => normalizeAi(aiRaw), [aiRaw]);
	const setAi = useBexia((state) => state.setAi);
	const applyTemplate = useBexia((state) => state.applyTemplate);
	const applyModelText = useBexia((state) => state.applyModelText);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const post = file.posts.find((item) => item.id === postId);
	const brand = file.brand;
	if (!post || !brand || post.status === "publicado") return null;
	const templates = TEMPLATES.filter((item) => item.block === post.block);
	const selected = templates.some((item) => item.id === post.templateId) ? post.templateId : ai.defaults[post.block];
	const route = planCalls({
		order: ai.order,
		enabled: ai.enabled,
		allowPaid: ai.allowPaid,
		paused: ai.paused,
		hasXai: true,
		hasGroq: ai.groqKey.length > 10,
		hasGemini: ai.geminiKey.length > 10,
		dayCalls: ai.ledger?.dayCalls ?? 0,
		dailyCap: ai.dailyCap,
		spentMicro: ai.ledger?.microEur ?? 0,
		budgetMicro: ai.budgetMicroEur,
		maxOutput: ai.maxOutput
	});
	const next = modelById(route.calls[0] ?? "");
	async function polish() {
		const current = templates.find((item) => item.id === selected);
		setBusy(true);
		setMessage("");
		try {
			const result = await polishDraft({ data: {
				name: brand.name,
				sector: brand.sectorLabel,
				sensitive: brand.sensitive,
				valueProp: brand.valueProp,
				service: brand.services[0] ?? "",
				audience: brand.audience,
				zone: brand.zone,
				cta: brand.cta,
				tone: brand.tone,
				channel: post.channel,
				block: post.block,
				templateName: current?.name ?? "Plantilla",
				draftHook: post.hook,
				draftCaption: post.caption,
				order: ai.order,
				enabled: Object.entries(ai.enabled).filter(([, on]) => on).map(([id]) => id),
				allowPaid: ai.allowPaid,
				paused: ai.paused,
				dailyCap: ai.dailyCap,
				maxOutput: ai.maxOutput,
				budgetMicroEur: ai.budgetMicroEur,
				groqKey: ai.groqKey,
				geminiKey: ai.geminiKey
			} });
			setAi({
				ledger: result.ledger,
				lastNote: result.ok ? result.note : result.message
			});
			if (!result.ok) {
				setMessage(result.message);
				return;
			}
			applyModelText(post.id, {
				hook: result.hook,
				caption: result.caption,
				cta: result.cta,
				modelId: result.modelId
			});
			setMessage(result.note);
		} catch {
			setMessage("Entra en la cuenta para llamar a un modelo. La plantilla no gasta y no pide cuenta.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 rounded-2xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: "Cómo se redacta esta pieza"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "La plantilla no llama a nadie. Pulir recorre el orden de Administración, se detiene en el primero que responda y sustituye el texto guardado."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm font-medium",
				children: ["Plantilla", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: `${fieldClass} mt-1`,
					value: selected,
					onChange: (event) => {
						applyTemplate(post.id, event.target.value);
						setMessage("Plantilla aplicada. 0 €.");
					},
					children: templates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item.id,
						children: item.name
					}, item.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-col gap-2 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					disabled: busy,
					onClick: () => {
						applyTemplate(post.id, selected);
						setMessage("Plantilla aplicada. 0 €.");
					},
					children: "Aplicar plantilla"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					disabled: busy || Boolean(route.blocked),
					onClick: () => void polish(),
					children: busy ? "Llamando…" : next ? `Pulir con ${next.label}` : "Pulir con IA"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: route.blocked ? route.blocked : next ? `${next.provider}. ${next.paid ? "De pago, dentro del tope." : "Cuota gratuita: 0 €."} Máximo ${ai.maxOutput} tokens de salida.` : "No hay un modelo remoto disponible."
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-blue",
				role: "status",
				children: message
			}) : null
		]
	});
}
//#endregion
export { DraftTools as t };
