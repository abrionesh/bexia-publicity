import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia } from "./router-Ca5j3nci.mjs";
import { t as Frame } from "./frame-nYH9jUqO.mjs";
import { t as Button } from "./button-C-3_KDeL.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as createSsrRpc } from "./createSsrRpc-B2Izd0c7.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ayuda-BWXx-qeD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cleanMessage(value) {
	if (typeof value !== "string") return "";
	return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, 1e3);
}
var sendSupport = createServerFn({ method: "POST" }).validator((data) => {
	const message = cleanMessage(data?.message);
	if (message.length < 8) throw new Error("Escribe al menos una frase, unos 8 caracteres. Así sabemos qué necesitas.");
	return { message };
}).handler(createSsrRpc("f6a59c94b58565b98ade507eebff3277321ab8508bf5db9c4454ed96f5c21200"));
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
	const [done, setDone] = (0, import_react.useState)("");
	const [formError, setFormError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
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
				if (message.trim().length < 8) {
					setFormError("Escribe al menos una frase, unos 8 caracteres. Así sabemos qué necesitas.");
					setDone("");
					return;
				}
				const text = message.trim();
				const reply = email.trim();
				setBusy(true);
				setFormError("");
				setDone("");
				sendSupport({ data: { message: text } }).then((result) => {
					addSupport(text, reply);
					setMessage("");
					if (result.ok) setDone(result.url);
					else setFormError(result.message);
				}).catch(() => {
					addSupport(text, reply);
					setMessage("");
					setFormError("No se ha podido enviar a GitHub. El mensaje queda guardado en este dispositivo.");
				}).finally(() => setBusy(false));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-blue",
					children: "Escribir al equipo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Se abre una incidencia pública en GitHub. No escribas datos de clientes ni contraseñas: cualquiera puede leerla. El correo se queda en este dispositivo y no se publica."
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
					disabled: busy,
					children: busy ? "Enviando a GitHub…" : "Enviar a GitHub"
				}),
				formError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-coral",
					role: "alert",
					children: formError
				}) : null,
				done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-sage",
					role: "status",
					children: [
						"Mensaje enviado.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: done,
							className: "font-medium text-blue",
							target: "_blank",
							rel: "noreferrer",
							children: "Verlo en GitHub"
						})
					]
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
