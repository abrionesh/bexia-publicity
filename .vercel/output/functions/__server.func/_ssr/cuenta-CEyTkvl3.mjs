import { o as __toESM } from "../_runtime.mjs";
import { a as hasGateSessionMarker, t as GROK_PROVIDERS } from "./server-EOvXVuHD.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as planById, i as useBexia } from "./router-D7odproE.mjs";
import { i as signOut, r as signIn } from "./client-IWHfIGH2.mjs";
import { a as useCurrentUser, o as useCurrentUserState, t as Frame } from "./frame-BQUqVbPr.mjs";
import { t as Button } from "./button-BYkXSTua.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CbX-Pmcx.mjs";
import { t as createSsrRpc } from "./createSsrRpc-B2Izd0c7.mjs";
import { t as ConfirmDialog } from "./dialog-D3j104GR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cuenta-CEyTkvl3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function resolveSignInGateState(input) {
	if (input.isPending) return "pending";
	return input.hasUser ? "signed_in" : "signed_out";
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
function SignInGate({ children, fallback }) {
	const { user, isPending } = useCurrentUserState();
	const state = resolveSignInGateState({
		isPending,
		hasUser: user !== null
	});
	if (state === "pending") return null;
	if (state === "signed_in") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: fallback ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInButtons, {}) });
}
function SignInButtons() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex w-full max-w-sm flex-col gap-2",
		children: GROK_PROVIDERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => signIn(p.providerId, { callbackURL: "/" }),
			className: "w-full cursor-pointer rounded-md border border-neutral-300 px-4 py-2 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900",
			children: ["Continue with ", p.label]
		}, p.providerId))
	});
}
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
function assertPayload(data) {
	if (!data || typeof data !== "object") throw new Error("Datos no válidos.");
	if (JSON.stringify(data).length > 5e5) throw new Error("El espacio ocupa demasiado. Borra borradores que no necesites.");
	const payload = data;
	if (!Array.isArray(payload.files)) throw new Error("Falta la marca.");
	return payload;
}
var saveWorkspace = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => assertPayload(data)).handler(createSsrRpc("9fc34f050f4a6ade554cd36903afe6d992c3903f88e78238f7fe10c1c9e3adaa"));
var loadWorkspace = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("28984812de247df207c60bbea5e44017e02f1715fe9cd0822eeeb10ba3571169"));
var deleteWorkspace = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("03cc28ca2d0e83fa93bf265cee868e19a12295b457a8554d6f5319564e4ef1a4"));
function CuentaPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium uppercase tracking-wide text-coral",
			children: "Cuenta"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl text-blue",
			children: "Tus datos, a la vista"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Puedes probar el mes sin cuenta. Para guardarlo y volver otro día, entra con correo o Google." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					className: "mt-4 inline-flex min-h-11 items-center font-medium text-blue",
					children: "Guardar con correo o Google"
				})]
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedInAccount, {})
		})
	] });
}
function SignedInAccount() {
	const user = useCurrentUser();
	const plan = useBexia((state) => state.plan);
	const consents = useBexia((state) => state.consents);
	const setConsent = useBexia((state) => state.setConsent);
	const cloudSavedAt = useBexia((state) => state.cloudSavedAt);
	const markCloudSaved = useBexia((state) => state.markCloudSaved);
	const replaceFromCloud = useBexia((state) => state.replaceFromCloud);
	const wipe = useBexia((state) => state.wipe);
	const addBrand = useBexia((state) => state.addBrand);
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [askDelete, setAskDelete] = (0, import_react.useState)(false);
	async function save() {
		if (!consents.privacy || !consents.terms) {
			setMessage("Acepta privacidad y condiciones para guardar la cuenta.");
			return;
		}
		setBusy(true);
		try {
			const result = await saveWorkspace({ data: useBexia.getState().cloudPayload() });
			markCloudSaved(result.savedAt);
			useBexia.getState().track("datos_guardados");
			setMessage("Guardado en tu cuenta. No se usa para entrenar modelos.");
		} catch {
			setMessage("No se ha podido guardar. Comprueba que sigues dentro de la cuenta.");
		} finally {
			setBusy(false);
		}
	}
	async function load() {
		setBusy(true);
		try {
			const result = await loadWorkspace();
			if (!result.payload) {
				setMessage("Esta cuenta todavía no tiene una copia guardada.");
				return;
			}
			replaceFromCloud(result.payload);
			setMessage("Hemos traído la copia de tu cuenta. Sustituye lo que veías en este dispositivo.");
		} catch {
			setMessage("No se ha podido traer la copia.");
		} finally {
			setBusy(false);
		}
	}
	function download() {
		const blob = new Blob([JSON.stringify(useBexia.getState().cloudPayload(), null, 2)], { type: "application/json" });
		const link = document.createElement("a");
		link.href = URL.createObjectURL(blob);
		link.download = "bexia-mis-datos.json";
		link.click();
		URL.revokeObjectURL(link.href);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-line bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: user?.primaryEmail ?? "Sesión iniciada"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: ["Plan ", planById(plan).name]
					}),
					cloudSavedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: ["Última copia: ", new Date(cloudSavedAt).toLocaleString("es-ES")]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1 size-5",
					checked: consents.terms,
					onChange: (event) => setConsent({ terms: event.target.checked })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Acepto las condiciones: revisión humana antes de publicar, sin promesas de resultados." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1 size-5",
					checked: consents.privacy,
					onChange: (event) => setConsent({ privacy: event.target.checked })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "He leído cómo se tratan los datos de mi negocio y acepto guardarlos en mi cuenta." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1 size-5",
					checked: consents.marketing,
					onChange: (event) => setConsent({ marketing: event.target.checked })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quiero novedades por correo. Es opcional y no afecta al servicio." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1 size-5",
					checked: consents.aiTraining,
					onChange: (event) => setConsent({ aiTraining: event.target.checked })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Permitir que mis textos se usen para entrenar modelos. Viene apagado. En esta demostración no se envían a ningún entrenamiento." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 sm:flex-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => void save(),
						disabled: busy,
						children: "Guardar en mi cuenta"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: () => void load(),
						disabled: busy,
						children: "Traer la copia guardada"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: download,
						children: "Descargar mis datos"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "La descarga incluye marca, textos, avisos y consentimientos. No incluye tu contraseña."
			}),
			plan === "pro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				onClick: () => {
					const result = addBrand();
					setMessage(result.ok ? "Nueva marca lista. Pega su web en Brief." : result.reason ?? "No se ha podido crear.");
				},
				children: "Añadir otra marca"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "El plan Pro permite hasta tres marcas."
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: message
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "danger",
				onClick: () => setAskDelete(true),
				children: "Eliminar mis datos de BexIA"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: askDelete,
				title: "Eliminar datos",
				body: "Se borra la marca, las publicaciones y los consentimientos de este dispositivo y de tu cuenta. La cuenta de acceso sigue existiendo: si quieres cerrarla también, escríbenos desde Ayuda.",
				confirmLabel: "Borrar datos",
				danger: true,
				checkLabel: "Entiendo que no se puede deshacer.",
				onClose: () => setAskDelete(false),
				onConfirm: () => {
					deleteWorkspace().catch(() => void 0).finally(() => {
						wipe();
						setAskDelete(false);
						setMessage("Datos borrados de este dispositivo. Si la copia de la cuenta no se pudo alcanzar, escríbenos desde Ayuda.");
					});
				}
			})
		]
	});
}
//#endregion
export { CuentaPage as component };
