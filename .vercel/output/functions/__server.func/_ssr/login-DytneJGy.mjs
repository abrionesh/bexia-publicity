import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, Z as require_react, b as Link, p as useRouterState, w as require_jsx_runtime, x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia } from "./router-Ca5j3nci.mjs";
import { r as signIn, t as authClient } from "./client-IWHfIGH2.mjs";
import { n as Logo, o as useCurrentUserState } from "./frame-nYH9jUqO.mjs";
import { t as Button } from "./button-C-3_KDeL.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DytneJGy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function human(message) {
	const lower = message.toLowerCase();
	if (lower.includes("popup") || lower.includes("pop-up")) return "El navegador ha bloqueado la ventana de Google. Permite ventanas emergentes e inténtalo de nuevo.";
	if (lower.includes("cancel")) return "Has cerrado el acceso con Google antes de terminar.";
	if (lower.includes("exist")) return "Ya hay una cuenta con ese correo. Entra con la contraseña.";
	if (lower.includes("password") || lower.includes("invalid")) return "Correo o contraseña incorrectos, o la contraseña tiene menos de 8 caracteres.";
	if (lower.includes("origin")) return "No se ha podido abrir el acceso desde esta ventana. Recarga e inténtalo otra vez.";
	return "No se ha podido entrar. Revisa los datos e inténtalo de nuevo.";
}
function LoginPage() {
	const { user, isPending } = useCurrentUserState();
	const navigate = useNavigate();
	const setConsent = useBexia((state) => state.setConsent);
	const alta = useRouterState({ select: (state) => state.location.searchStr.includes("alta=1") });
	const [mode, setMode] = (0, import_react.useState)(alta ? "crear" : "entrar");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [privacy, setPrivacy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-md px-4 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-40 rounded-full bg-paper-2" })
	});
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/cuenta" });
	async function submit(event) {
		event.preventDefault();
		setError("");
		if (password.length < 8) {
			setError("La contraseña debe tener al menos 8 caracteres.");
			return;
		}
		if (mode === "crear" && !privacy) {
			setError("Para crear la cuenta hace falta aceptar la privacidad.");
			return;
		}
		setBusy(true);
		try {
			const result = mode === "crear" ? await authClient.signUp.email({
				email,
				password,
				name: name || email
			}) : await authClient.signIn.email({
				email,
				password
			});
			if (result.error) {
				setError(human(result.error.message ?? ""));
				return;
			}
			if (mode === "crear") setConsent({
				privacy: true,
				terms: true
			});
			await navigate({ to: "/cuenta" });
		} catch (caught) {
			setError(human(caught instanceof Error ? caught.message : ""));
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen w-full max-w-md flex-col px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-8 font-display text-4xl text-blue",
				children: mode === "crear" ? "Guarda tu mes" : "Entra en tu cuenta"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3",
				children: "Puedes ver el contenido antes de crear la cuenta. El acceso sirve para no perder el trabajo."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-6 w-full",
				variant: "quiet",
				onClick: () => {
					signIn("grok-google", { callbackURL: "/cuenta" }).catch((caught) => {
						setError(human(caught instanceof Error ? caught.message : ""));
					});
				},
				children: "Continuar con Google"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (event) => void submit(event),
				className: "mt-6 space-y-3",
				children: [
					mode === "crear" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Nombre", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass} mt-1`,
							value: name,
							onChange: (event) => setName(event.target.value),
							autoComplete: "name"
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Correo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass} mt-1`,
							type: "email",
							required: true,
							autoComplete: "email",
							value: email,
							onChange: (event) => setEmail(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Contraseña", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass} mt-1`,
							type: "password",
							required: true,
							minLength: 8,
							autoComplete: mode === "crear" ? "new-password" : "current-password",
							value: password,
							onChange: (event) => setPassword(event.target.value)
						})]
					}),
					mode === "crear" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-start gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "mt-1 size-5",
							checked: privacy,
							onChange: (event) => setPrivacy(event.target.checked)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Acepto la ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/privacidad",
								className: "text-blue",
								children: "privacidad y las condiciones"
							}),
							"."
						] })]
					}) : null,
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-coral",
						role: "alert",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "w-full",
						disabled: busy,
						children: busy ? "Un momento…" : mode === "crear" ? "Crear cuenta" : "Entrar"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 text-left text-sm text-blue",
				onClick: () => setMode(mode === "crear" ? "entrar" : "crear"),
				children: mode === "crear" ? "Ya tengo cuenta" : "Crear una cuenta"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/brief",
				className: "mt-6 text-sm text-muted",
				children: "Seguir sin cuenta"
			})
		]
	});
}
//#endregion
export { LoginPage as component };
