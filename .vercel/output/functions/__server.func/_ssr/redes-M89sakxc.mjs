import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Facebook, s as Instagram } from "../_libs/lucide-react.mjs";
import { i as useBexia } from "./router-FCRKeF3k.mjs";
import { t as Frame } from "./frame-QoxPYsDa.mjs";
import { n as buttonVariants, t as Button } from "./button-BeqIj2sB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/redes-M89sakxc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var permissions = [
	"Publicar solo el contenido que confirmes en cada ocasión.",
	"Ver el nombre de la cuenta profesional o de la página.",
	"No pedimos mensajes privados, lista de amistades ni acceso a anuncios."
];
function RedesPage() {
	const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]);
	const connect = useBexia((state) => state.connect);
	const disconnect = useBexia((state) => state.disconnect);
	const approved = file.posts.some((post) => post.status !== "borrador");
	const [accepted, setAccepted] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	function onConnect(channel) {
		const result = connect(channel);
		setMessage(result.ok ? "Conexión de demostración guardada. No hay token real de Meta." : result.reason ?? "No se ha conectado.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium uppercase tracking-wide text-coral",
			children: "Redes"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl text-blue",
			children: "Instagram y Facebook, después de aprobar"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3",
			children: "En producción se usaría la API oficial de Meta. Aquí simulamos el permiso para que veas qué se pediría y qué no."
		}),
		!approved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-2xl bg-mist px-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Primero aprueba al menos una publicación. Así conectas las redes cuando ya has visto el contenido." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/banco",
				className: `${buttonVariants()} mt-4`,
				children: "Ir a revisar"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 list-disc space-y-1 pl-5 text-sm",
				children: permissions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 flex items-start gap-3 rounded-2xl bg-card p-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1 size-5 accent-blue",
					checked: accepted,
					onChange: (event) => setAccepted(event.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entiendo que BexIA solo publicará lo que yo confirme en cada ocasión." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, {
						className: "size-5",
						"aria-hidden": "true"
					}),
					name: "Instagram",
					on: file.networks.instagram,
					disabled: !accepted,
					onConnect: () => onConnect("instagram"),
					onDisconnect: () => disconnect("instagram")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, {
						className: "size-5",
						"aria-hidden": "true"
					}),
					name: "Facebook",
					on: file.networks.facebook,
					disabled: !accepted,
					onConnect: () => onConnect("facebook"),
					onDisconnect: () => disconnect("facebook")
				})]
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm",
				children: message
			}) : null
		] })
	] });
}
function Network({ icon, name, on, disabled, onConnect, onDisconnect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-2xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 font-medium text-blue",
				children: [icon, name]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: on ? "Conectada en demostración." : "Sin conectar."
			}),
			on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				variant: "quiet",
				onClick: onDisconnect,
				children: "Desconectar"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "mt-3",
				disabled,
				onClick: onConnect,
				children: ["Conectar ", name]
			})
		]
	});
}
//#endregion
export { RedesPage as component };
