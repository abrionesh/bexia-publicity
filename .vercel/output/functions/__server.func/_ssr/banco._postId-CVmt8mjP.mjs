import { o as __toESM } from "../_runtime.mjs";
import { n as safetyIssues, t as postText } from "./safety-fRPQ9oia.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia, n as Route$1 } from "./router-FCRKeF3k.mjs";
import { t as Frame } from "./frame-QoxPYsDa.mjs";
import { t as Button } from "./button-BeqIj2sB.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
import { r as formatWhen } from "./view-CrT9EdbS.mjs";
import { t as ConfirmDialog } from "./dialog-DwI1JBxZ.mjs";
import { t as DraftTools } from "./draft-tools-_SXKbaWK.mjs";
import { t as PostCard } from "./post-card-DUI6tCiS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/banco._postId-CVmt8mjP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EditorPage() {
	const { postId } = Route$1.useParams();
	const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]);
	const post = file.posts.find((item) => item.id === postId);
	const savePost = useBexia((state) => state.savePost);
	const revertPost = useBexia((state) => state.revertPost);
	const schedule = useBexia((state) => state.schedule);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [saved, setSaved] = (0, import_react.useState)("");
	const [when, setWhen] = (0, import_react.useState)("");
	const [ask, setAsk] = (0, import_react.useState)(false);
	const signature = post ? `${post.hook}|${post.caption}|${post.status}|${post.versions.length}|${post.layout}` : "";
	(0, import_react.useEffect)(() => {
		if (!post) return;
		setDraft({
			hook: post.hook,
			caption: post.caption,
			cta: post.cta,
			hashtags: post.hashtags,
			slides: post.slides,
			layout: post.layout,
			riskAccepted: post.riskAccepted
		});
	}, [postId, signature]);
	if (!post || !file.brand) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 2,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-blue",
			children: "No está esta publicación"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/banco",
			className: "mt-4 inline-block text-blue",
			children: "Volver al banco"
		})]
	});
	const current = post;
	const form = draft ?? {
		hook: post.hook,
		caption: post.caption,
		cta: post.cta,
		hashtags: post.hashtags,
		slides: post.slides,
		layout: post.layout,
		riskAccepted: post.riskAccepted
	};
	const preview = {
		...post,
		...form
	};
	const flags = safetyIssues(postText(preview));
	function persist(message) {
		savePost(current.id, form);
		setSaved(message);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 2,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/banco",
				className: "text-sm text-blue",
				children: "Volver al bloque"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-blue",
				children: "Editar con calma"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					"Los cambios no se guardan solos. ",
					form.caption.length,
					" caracteres."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
					post: preview,
					name: file.brand.name,
					zone: file.brand.zone
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraftTools, { postId: post.id }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Composición"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex gap-2",
					children: [
						0,
						1,
						2
					].map((layout) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `min-h-11 flex-1 rounded-xl border ${form.layout === layout ? "border-blue bg-mist" : "border-line bg-card"}`,
						onClick: () => setDraft({
							...form,
							layout
						}),
						children: layout + 1
					}, layout))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm font-medium",
				children: ["Titular de la pieza", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${fieldClass} mt-1`,
					value: form.hook,
					onChange: (event) => setDraft({
						...form,
						hook: event.target.value,
						riskAccepted: false
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm font-medium",
				children: ["Texto", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: `${fieldClass} mt-1 min-h-40 py-2`,
					maxLength: 2200,
					value: form.caption,
					onChange: (event) => setDraft({
						...form,
						caption: event.target.value,
						riskAccepted: false
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm font-medium",
				children: ["Llamada a la acción", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${fieldClass} mt-1`,
					value: form.cta,
					onChange: (event) => setDraft({
						...form,
						cta: event.target.value,
						riskAccepted: false
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm font-medium",
				children: ["Etiquetas, separadas por comas", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: `${fieldClass} mt-1`,
					value: form.hashtags.join(", "),
					onChange: (event) => setDraft({
						...form,
						hashtags: event.target.value.split(",").map((tag) => tag.replace(/#/g, "").trim()).filter(Boolean).slice(0, 8)
					})
				})]
			}),
			form.slides.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: post.format === "reel" ? "Frases del reel" : "Láminas"
				}), form.slides.map((slide, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: slide,
					onChange: (event) => {
						const slides = [...form.slides];
						slides[index] = event.target.value;
						setDraft({
							...form,
							slides,
							riskAccepted: false
						});
					}
				}, `${post.id}-slide-${index}`))]
			}) : null,
			flags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep",
				children: [flags.map((flag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: flag.message }, flag.code)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "mt-1 size-5",
						checked: form.riskAccepted,
						onChange: (event) => setDraft({
							...form,
							riskAccepted: event.target.checked
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confirmo que esta afirmación figura en mi web y puedo respaldarla." })]
				})]
			}) : null,
			saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-sage",
				role: "status",
				children: saved
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				onClick: () => persist("Texto guardado. Sigue en borrador hasta que lo apruebes."),
				children: "Guardar cambios"
			}),
			post.versions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-blue",
					children: "Versiones anteriores"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2",
					children: post.versions.map((version, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border border-line bg-card p-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: formatWhen(version.at)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 line-clamp-3 whitespace-pre-wrap",
								children: version.caption
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-2 font-medium text-blue",
								onClick: () => revertPost(post.id, index),
								children: "Recuperar esta versión"
							})
						]
					}, version.at))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 border-t border-line pt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-blue",
						children: "Hora"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Solo si ya está aprobada y la red de este canal está conectada."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${fieldClass} mt-2`,
						type: "datetime-local",
						value: when,
						onChange: (event) => setWhen(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-3",
						variant: "quiet",
						onClick: () => setAsk(true),
						disabled: !when,
						children: "Programar esta hora"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: ask,
				title: "¿Programamos esta publicación?",
				body: "No se publicará hasta que lo confirmes en el buzón. En esta demostración no sale sola a la red.",
				confirmLabel: "Programar",
				checkLabel: "He revisado el texto y quiero dejarla a esta hora.",
				onClose: () => setAsk(false),
				onConfirm: () => {
					persist("Texto guardado.");
					const result = schedule(post.id, new Date(when).toISOString());
					setSaved(result.ok ? "Quedó programada. La verás en el buzón." : result.reason ?? "No se ha podido programar.");
					setAsk(false);
				}
			})
		]
	});
}
//#endregion
export { EditorPage as component };
