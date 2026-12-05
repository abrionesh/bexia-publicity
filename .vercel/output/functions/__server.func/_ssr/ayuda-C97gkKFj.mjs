import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia } from "./router-D7odproE.mjs";
import { t as Frame } from "./frame-BQUqVbPr.mjs";
import { t as Button } from "./button-BYkXSTua.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ayuda-C97gkKFj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var faqs = [
	["¿Se publica algo sin mí?", "No. Aprobar no publica. Programar tampoco. Publicar pide una confirmación en el momento."],
	["¿Por qué a veces falta un dato?", "Si la web no lo dice, no lo inventamos. Lo verás como hueco en el resumen."],
	["¿Qué hago si una publicación da error?", "En el buzón, filtro Error, está el motivo y el botón Reintentar. El texto no se pierde."],
	["¿Puedo borrar lo que habéis guardado?", "Sí, en Cuenta. También puedes descargar tus datos antes."],
	["¿Prometéis más clientes?", "No. Preparamos contenido revisable. El alcance no se puede garantizar."]
];
function AyudaPage() {
	const addSupport = useBexia((state) => state.addSupport);
	const [message, setMessage] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium uppercase tracking-wide text-coral",
			children: "Ayuda"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl text-blue",
			children: "Te lo explicamos sin rodeos"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "mt-6 space-y-4",
			children: faqs.map(([question, answer]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-line bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "font-medium",
					children: question
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 text-sm text-muted",
					children: answer
				})]
			}, question))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-8 space-y-3",
			onSubmit: (event) => {
				event.preventDefault();
				if (message.trim().length < 8) return;
				addSupport(message.trim(), email.trim());
				setDone(true);
				setMessage("");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-blue",
					children: "Escribir al equipo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Queda guardado en este dispositivo. Si guardas la cuenta, viaja con tus datos. No lo hemos enviado a un servidor de soporte externo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm font-medium",
					children: ["Mensaje", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: `${fieldClass} mt-1 min-h-28 py-2`,
						value: message,
						maxLength: 1e3,
						onChange: (event) => setMessage(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm font-medium",
					children: ["Correo, solo si quieres respuesta", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${fieldClass} mt-1`,
						type: "email",
						value: email,
						onChange: (event) => setEmail(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "Dejar el mensaje"
				}),
				done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sage",
					children: "Mensaje guardado aquí. No ha salido de BexIA."
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/privacidad",
			className: "mt-6 inline-block text-sm text-blue",
			children: "Privacidad y condiciones"
		})
	] });
}
//#endregion
export { AyudaPage as component };
