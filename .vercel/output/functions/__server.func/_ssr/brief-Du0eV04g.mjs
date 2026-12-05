import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia, r as Route$11 } from "./router-D7odproE.mjs";
import { t as Frame } from "./frame-BQUqVbPr.mjs";
import { t as Button } from "./button-BYkXSTua.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as createSsrRpc } from "./createSsrRpc-B2Izd0c7.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brief-Du0eV04g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var analyzeUrl = createServerFn({ method: "POST" }).validator((data) => {
	if (!data || typeof data.url !== "string" || data.url.length > 300) throw new Error("Pega una dirección completa, por ejemplo https://tunegocio.es");
	return { url: data.url.trim() };
}).handler(createSsrRpc("6106156c48806e7ffc0cd6e14bc3e673f2ff34ac1721e1125c34b51ecc102f84"));
function normalizeUrl(input) {
	const trimmed = input.trim();
	if (!trimmed) return null;
	const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const url = new URL(withProtocol);
		if (!url.hostname.includes(".")) return null;
		return url.toString();
	} catch {
		return null;
	}
}
function BriefPage() {
	const demo = Route$11.useSearch().demo;
	const navigate = useNavigate();
	const loadSample = useBexia((state) => state.loadSample);
	const startManual = useBexia((state) => state.startManual);
	const track = useBexia((state) => state.track);
	const [value, setValue] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!demo) return;
		if (loadSample()) navigate({
			to: "/marca",
			replace: true
		});
		else setError("Ya tienes publicaciones aprobadas. Termina ese mes o bórralo desde Cuenta antes de cargar el ejemplo.");
	}, [
		demo,
		loadSample,
		navigate
	]);
	async function onSubmit(event) {
		event.preventDefault();
		const url = normalizeUrl(value);
		if (!url) {
			setError("Pega la dirección completa, por ejemplo https://tunegocio.es");
			return;
		}
		setBusy(true);
		setError("");
		try {
			const result = await analyzeUrl({ data: { url } });
			if (!result.ok) {
				track("url_error");
				setError(result.message);
				return;
			}
			useBexia.getState().applyBrand(result.brand);
			await navigate({ to: "/marca" });
		} catch {
			track("url_error");
			setError("No hemos podido leer esa web. Prueba de nuevo o rellena el resumen a mano.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 1,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium uppercase tracking-wide text-coral",
				children: "Brief"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-blue",
				children: "Pega la web de tu negocio"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg",
				children: "Leemos la página pública para proponerte un resumen. No guardamos el HTML y no publicamos nada."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "mt-6 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-sm font-medium",
						htmlFor: "web",
						children: "Dirección de la web"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "web",
						name: "url",
						inputMode: "url",
						autoCapitalize: "none",
						autoCorrect: "off",
						placeholder: "https://tunegocio.es",
						className: fieldClass,
						value,
						onChange: (event) => setValue(event.target.value),
						"aria-describedby": error ? "web-error" : void 0
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "web-error",
						className: "text-sm text-coral",
						role: "alert",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "lg",
						className: "w-full sm:w-auto",
						disabled: busy,
						children: busy ? "Leyendo la página…" : "Leer mi web"
					})
				]
			}),
			busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-6 space-y-2 text-sm text-muted",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Comprobando que la dirección es pública." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Leyendo el texto visible." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Separando lo que dice la web de lo que falta." })
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-left font-medium text-blue",
						onClick: () => {
							if (loadSample()) navigate({ to: "/marca" });
							else setError("Ya tienes publicaciones aprobadas. No sustituimos ese mes por el ejemplo.");
						},
						children: "Probar con el obrador de ejemplo"
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-left font-medium text-blue",
						onClick: () => {
							const url = normalizeUrl(value) ?? "https://tunegocio.es";
							startManual(url);
							navigate({ to: "/marca" });
						},
						children: "Rellenar el resumen a mano"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-muted",
						children: "Volver al inicio"
					})
				]
			})
		]
	});
}
//#endregion
export { BriefPage as component };
