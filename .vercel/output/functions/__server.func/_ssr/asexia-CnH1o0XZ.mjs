import { b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as planById, i as useBexia, l as usedApprovals } from "./router-D7odproE.mjs";
import { t as Frame } from "./frame-BQUqVbPr.mjs";
import { n as durationLabel } from "./view-CrT9EdbS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/asexia-CnH1o0XZ.js
var import_jsx_runtime = require_jsx_runtime();
var stages = [
	["landing_view", "Portada"],
	["url_ok", "Web leída"],
	["marca_lista", "Marca confirmada"],
	["first_post", "Primera pieza"],
	["first_decision", "Primera decisión"],
	["plan_activado", "Plan"],
	["red_conectada", "Red"],
	["programada", "Programada"],
	["publicada", "Publicada"]
];
function AsexiaPage() {
	const state = useBexia();
	const file = state.files.find((item) => item.id === state.activeId) ?? state.files[0];
	const regenerations = state.events.filter((event) => event.name === "regenerate").length;
	const start = state.events.find((event) => event.name === "landing_view")?.at ?? state.bornAt;
	const decision = state.events.find((event) => event.name === "first_decision")?.at;
	const reached = [...stages].reverse().find(([name]) => state.events.some((event) => event.name === name));
	const max = Math.max(1, ...stages.map(([name]) => state.events.filter((event) => event.name === name).length));
	const rows = [
		["Visitas a la portada", String(state.events.filter((event) => event.name === "landing_view").length)],
		["Direcciones válidas", String(state.events.filter((event) => event.name === "url_ok").length)],
		["Llegaron a la primera pieza", state.events.some((event) => event.name === "first_post") ? "Sí" : "No"],
		["Aprobaron o editaron", state.events.some((event) => event.name === "first_decision") ? "Sí" : "No"],
		["Tiempo hasta esa decisión", decision ? durationLabel(start, decision) : "Todavía no"],
		["Plan de pago", state.plan === "gratis" ? "No" : planById(state.plan).name],
		["Programadas", String(file.posts.filter((post) => post.status === "programado").length)],
		["Publicadas", String(file.posts.filter((post) => post.status === "publicado").length)],
		["Regeneraciones / piezas", `${regenerations} / ${Math.max(file.posts.length, 1)}`],
		["Días desde el alta de la sesión", String(Math.max(0, Math.round((Date.now() - new Date(state.bornAt).getTime()) / 864e5)))]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium uppercase tracking-wide text-coral",
			children: "AsExIA"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl text-blue",
			children: "Operación de esta cuenta"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Solo muestra lo que ha pasado en este espacio. No hay datos de otras personas. La retención a 30 días se medirá cuando existan altas reales; aquí ves la edad de esta sesión."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-sm",
			children: [
				"Etapa más lejana: ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: reached?.[1] ?? "Sin empezar"
				}),
				". Aprobaciones usadas: ",
				usedApprovals(file.posts),
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 space-y-3",
			children: stages.map(([name, label]) => {
				const count = state.events.filter((event) => event.name === name).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: count
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 h-2 rounded-full bg-paper-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-blue",
						style: { width: `${count / max * 100}%` }
					})
				})] }, name);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "mt-6 space-y-3",
			children: rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3 border-b border-line pb-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "font-medium tabular-nums",
					children: value
				})]
			}, label))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/mapa",
			className: "mt-6 inline-block text-sm text-blue",
			children: "Volver al mapa de producto"
		})
	] });
}
//#endregion
export { AsexiaPage as component };
