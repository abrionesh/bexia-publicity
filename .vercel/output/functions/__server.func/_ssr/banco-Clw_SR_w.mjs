import { o as __toESM } from "../_runtime.mjs";
import { n as safetyIssues, t as postText } from "./safety-fRPQ9oia.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as planById, i as useBexia, l as usedApprovals } from "./router-FCRKeF3k.mjs";
import { r as cn, t as Frame } from "./frame-QoxPYsDa.mjs";
import { n as buttonVariants, t as Button } from "./button-BeqIj2sB.mjs";
import { t as BLOCKS } from "./labels-DHpELV9P.mjs";
import { i as visibleInBlock, t as currentPost } from "./view-CrT9EdbS.mjs";
import { t as ConfirmDialog } from "./dialog-DwI1JBxZ.mjs";
import { t as DraftTools } from "./draft-tools-_SXKbaWK.mjs";
import { t as PostCard } from "./post-card-DUI6tCiS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/banco-Clw_SR_w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BancoPage() {
	const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]);
	const plan = useBexia((state) => state.plan);
	const setBlock = useBexia((state) => state.setBlock);
	const approve = useBexia((state) => state.approve);
	const focusNext = useBexia((state) => state.focusNext);
	const focusPost = useBexia((state) => state.focusPost);
	const regenerateOne = useBexia((state) => state.regenerateOne);
	const regenerateBlock = useBexia((state) => state.regenerateBlock);
	const savePost = useBexia((state) => state.savePost);
	const extendMonth = useBexia((state) => state.extendMonth);
	const [message, setMessage] = (0, import_react.useState)("");
	const [regenBlock, setRegenBlock] = (0, import_react.useState)(false);
	if (!file.brand || file.phase === "empty") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 2,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-blue",
				children: "El banco está vacío"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3",
				children: "Primero confirma la marca. La primera publicación aparece en cuanto está lista."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/brief",
				className: `${buttonVariants()} mt-6`,
				children: "Empezar por la web"
			})
		]
	});
	if (file.phase === "brand" || file.posts.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 2,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-blue",
				children: "Falta generar el mes"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3",
				children: [
					"El resumen de ",
					file.brand.name,
					" está listo. Genera los borradores cuando lo hayas revisado."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/marca",
				className: `${buttonVariants()} mt-6`,
				children: "Volver al resumen"
			})
		]
	});
	const post = currentPost(file);
	const visible = visibleInBlock(file);
	const flags = post ? safetyIssues(postText(post)) : [];
	const allowance = planById(plan).approvals;
	const used = usedApprovals(file.posts);
	const limit = used >= allowance;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 2,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium uppercase tracking-wide text-coral",
				children: "Banco · método BBB"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-blue",
				children: "Revisa un bloque, no las veinte de golpe"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				"aria-live": "polite",
				children: file.phase === "generating" ? `Lista ${file.revealed} de ${file.posts.length}. Puedes revisar la primera mientras preparamos el resto.` : `${file.posts.length} borradores preparados. Aprobadas ${used} de ${allowance} en el plan ${planById(plan).name}.`
			}),
			file.brand.source === "ejemplo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 rounded-2xl bg-warn-soft px-4 py-3 text-sm text-warn",
				children: "Contenido de ejemplo. No corresponde a un cliente real."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Redactado solo con los datos confirmados. Revísalo antes de aprobar."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 h-2 overflow-hidden rounded-full bg-paper-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-sage",
					style: { width: `${Math.round(file.revealed / file.posts.length * 100)}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid gap-2 sm:grid-cols-3",
				children: BLOCKS.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setBlock(block.id),
					className: cn("rounded-2xl border px-3 py-3 text-left", file.activeBlock === block.id ? "border-blue bg-blue text-paper" : "border-line bg-card text-ink"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: block.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("mt-1 block text-sm", file.activeBlock === block.id ? "text-paper/80" : "text-muted"),
						children: block.line
					})]
				}, block.id))
			}),
			post ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
						post,
						name: file.brand.name,
						zone: file.brand.zone
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraftTools, { postId: post.id }),
					flags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep",
						children: [flags.map((flag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: flag.message }, flag.code)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								className: "mt-1 size-5",
								checked: post.riskAccepted,
								onChange: (event) => savePost(post.id, { riskAccepted: event.target.checked })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confirmo que esta afirmación figura en mi web y puedo respaldarla." })]
						})]
					}) : null,
					message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-coral",
						role: "status",
						children: message
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-2 sm:flex-row",
						children: [
							post.status === "borrador" || post.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "lg",
								disabled: flags.length > 0 && !post.riskAccepted,
								onClick: () => {
									const result = approve(post.id);
									if (!result.ok) setMessage(result.reason ?? "No se ha podido aprobar.");
									else {
										setMessage("");
										focusNext();
									}
								},
								children: limit ? "Límite del plan alcanzado" : "Aprobar publicación"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "lg",
								variant: "quiet",
								onClick: () => focusNext(),
								children: "Siguiente en el bloque"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/banco/$postId",
								params: { postId: post.id },
								className: buttonVariants({ variant: "quiet" }),
								children: "Editar texto"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								disabled: post.status === "publicado",
								onClick: () => {
									regenerateOne(post.id);
									setMessage("Hay una versión nueva. La anterior queda en el historial.");
								},
								children: "Otra versión"
							})
						]
					}),
					limit && post.status === "borrador" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/planes",
						className: "mt-3 inline-block text-sm font-medium text-blue",
						children: "Ver planes para aprobar más"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 flex gap-2 overflow-x-auto pb-2",
						children: visible.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => focusPost(item.id),
							className: cn("min-h-11 min-w-11 rounded-full border px-3 text-sm", item.id === post.id ? "border-blue bg-mist text-blue" : "border-line bg-card"),
							children: index + 1
						}) }, item.id))
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-muted",
				children: "Este bloque todavía se está preparando."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-2 border-t border-line pt-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-left font-medium text-blue",
						onClick: () => setRegenBlock(true),
						children: "Regenerar este bloque"
					}),
					plan === "pro" && file.posts.length < 40 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-left font-medium text-blue",
						onClick: () => extendMonth(),
						children: "Preparar las otras 20 del plan Pro"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/buzon",
						className: "text-muted",
						children: "Ir al buzón cuando hayas aprobado alguna"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: regenBlock,
				title: "Regenerar el bloque",
				body: "Los borradores de este bloque cambian. Las ya publicadas no se tocan.",
				confirmLabel: "Solo borradores",
				extraLabel: "Incluir aprobadas",
				onClose: () => setRegenBlock(false),
				onConfirm: () => {
					regenerateBlock(file.activeBlock, false);
					setRegenBlock(false);
				},
				onExtra: () => {
					regenerateBlock(file.activeBlock, true);
					setRegenBlock(false);
				}
			})
		]
	});
}
//#endregion
export { BancoPage as component };
