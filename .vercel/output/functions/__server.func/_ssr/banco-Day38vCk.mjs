import { o as __toESM } from "../_runtime.mjs";
import { n as safetyIssues, t as postText } from "./safety-a0zLxAhg.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as planById, i as useBexia, l as usedApprovals } from "./router-Ca5j3nci.mjs";
import { i as cn, t as Frame } from "./frame-nYH9jUqO.mjs";
import { n as buttonVariants, t as Button } from "./button-C-3_KDeL.mjs";
import { t as BLOCKS } from "./labels-DHpELV9P.mjs";
import { i as visibleInBlock, t as currentPost } from "./view-CrT9EdbS.mjs";
import { t as ConfirmDialog } from "./dialog-Cdpjdb8-.mjs";
import { t as DraftTools } from "./draft-tools-BSS9x_DW.mjs";
import { i as mediaFromFile, n as channelsOf, o as viewFor, r as galleryFor, t as aiImageUrl } from "./media-C4CBDUT3.mjs";
import { t as PostCard } from "./post-card-DlVKMeCN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/banco-Day38vCk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NETWORKS = [{
	id: "instagram",
	label: "Instagram"
}, {
	id: "facebook",
	label: "Facebook"
}];
function PieceMedia({ post, name, open, onOpen, onChange }) {
	const input = (0, import_react.useRef)(null);
	const [gallery, setGallery] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [askAi, setAskAi] = (0, import_react.useState)(false);
	const channels = channelsOf(post);
	const locked = post.status === "publicado";
	function toggle(id) {
		const next = channels.includes(id) ? channels.filter((item) => item !== id) : [...channels, id];
		if (next.length === 0) {
			setNote("Tiene que quedar al menos una red.");
			return;
		}
		setNote(next.length > 1 ? "Misma pieza, ajustada a cada red." : "");
		onChange({ channels: next });
	}
	async function onFile(file) {
		if (!file || locked) return;
		setBusy(true);
		setNote("");
		try {
			const media = await mediaFromFile(file);
			onChange({
				media,
				format: media.kind === "video" ? "reel" : post.format === "reel" ? "imagen" : post.format
			});
			setNote(media.kind === "video" ? "Vídeo listo en este dispositivo. No se publica solo." : "Imagen lista. No se publica sola.");
			onOpen();
		} catch (error) {
			setNote(error instanceof Error ? error.message : "No se ha podido usar ese archivo.");
		} finally {
			setBusy(false);
		}
	}
	function useMedia(media, message) {
		if (locked) return;
		onChange({
			media,
			format: media.kind === "video" ? "reel" : post.format === "reel" ? "imagen" : post.format
		});
		setNote(message);
		setGallery(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: "Redes de esta pieza"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: NETWORKS.map((item) => {
					const on = channels.includes(item.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						disabled: locked,
						className: cn("min-h-11 rounded-full px-4 text-sm", on ? "bg-blue text-paper" : "border border-line bg-card text-ink"),
						onClick: () => toggle(item.id),
						children: item.label
					}, item.id);
				})
			}),
			channels.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: channels.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: cn("min-h-11 rounded-full px-4 text-sm", post.channel === item ? "bg-mist text-blue" : "border border-line bg-card"),
					onClick: () => onChange({ channel: item }),
					children: ["Ver como ", item === "instagram" ? "Instagram" : "Facebook"]
				}, item))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Marcar la red aquí no la conecta. Solo indica para qué red está esta pieza. Conectar la cuenta se hace en Redes, después de aprobar."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Instagram va en vertical, con el texto completo y hasta cinco etiquetas. Facebook va más cuadrada, con dos etiquetas y un texto corto que remite a la web."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				id: "pieza-archivo",
				hidden: !open,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "Imagen o vídeo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-12 rounded-full bg-blue px-4 text-paper",
								disabled: locked || busy,
								onClick: () => input.current?.click(),
								children: busy ? "Preparando el archivo…" : "Subir imagen o vídeo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-12 rounded-full border border-line bg-card px-4 text-blue",
								disabled: locked,
								onClick: () => setGallery((value) => !value),
								children: "Elegir de la galería"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-12 rounded-full border border-line bg-card px-4 text-blue",
								disabled: locked || busy,
								onClick: () => setAskAi(true),
								children: "Generar imagen con IA"
							})
						]
					}),
					askAi ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 rounded-2xl bg-mist px-4 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La imagen se pide fuera de este dispositivo, a un modelo gratuito. Solo enviamos el titular de la pieza, no tu web ni datos de clientes. No es una foto de tu local." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-col gap-2 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-full bg-blue px-4 text-paper",
								disabled: locked || busy,
								onClick: () => {
									useMedia({
										kind: "image",
										label: "Imagen generada",
										origin: "ia",
										remote: aiImageUrl(post.hook)
									}, "Imagen pedida. Revísala: no es una foto de tu local.");
									setAskAi(false);
								},
								children: "Pedir la imagen"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-full border border-line bg-card px-4",
								onClick: () => setAskAi(false),
								children: "Ahora no"
							})]
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: input,
						type: "file",
						accept: "image/*,video/*",
						className: "sr-only",
						onChange: (event) => {
							onFile(event.target.files?.[0]);
							event.target.value = "";
						}
					}),
					gallery ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid grid-cols-3 gap-2",
						children: galleryFor(name).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-full overflow-hidden rounded-xl border border-line",
							onClick: () => useMedia(item.media, `${item.label} de la galería. Sin fotos de terceros.`),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.media.inline,
								alt: "",
								className: "aspect-[4/5] w-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block px-2 py-1 text-sm",
								children: item.label
							})]
						}) }, item.label))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "La galería es de BexIA: formas propias, sin marcas ajenas. El vídeo no se genera, lo subes tú, y se queda en este dispositivo. Añadir un archivo no publica nada."
					}),
					post.media ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-2 min-h-11 text-sm font-medium text-coral",
						disabled: locked,
						onClick: () => onChange({
							media: null,
							format: post.media?.kind === "video" ? "imagen" : post.format
						}),
						children: "Quitar archivo"
					}) : null
				]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-blue",
				role: "status",
				children: note
			}) : null
		]
	});
}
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
	const setPiece = useBexia((state) => state.setPiece);
	const [message, setMessage] = (0, import_react.useState)("");
	const [tone, setTone] = (0, import_react.useState)("ok");
	const [regenBlock, setRegenBlock] = (0, import_react.useState)(false);
	const [mediaOpen, setMediaOpen] = (0, import_react.useState)(false);
	const [toolsOpen, setToolsOpen] = (0, import_react.useState)(false);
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
	const shown = post ? viewFor(post, channelsOf(post).includes(post.channel) ? post.channel : channelsOf(post)[0], file.brand.name) : null;
	const visible = visibleInBlock(file);
	const flags = shown ? safetyIssues(postText(shown)) : [];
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
			shown && post ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
						post: shown,
						name: file.brand.name,
						zone: file.brand.zone,
						onMedia: () => {
							setMediaOpen(true);
							window.setTimeout(() => {
								document.getElementById("pieza-archivo")?.scrollIntoView({
									behavior: "smooth",
									block: "center"
								});
							}, 50);
						}
					}),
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fixed inset-x-0 bottom-[4.5rem] z-20 border-t border-line bg-card/95 px-4 py-3 md:bottom-0 md:left-60",
						children: [message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mb-2 text-sm", tone === "ok" ? "text-sage" : "text-coral"),
							role: "status",
							children: message
						}) : null, post.status === "borrador" || post.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							className: "w-full md:w-auto",
							disabled: flags.length > 0 && !post.riskAccepted,
							onClick: () => {
								const result = approve(post.id);
								if (!result.ok) {
									setTone("bad");
									setMessage(result.reason ?? "No se ha podido aprobar.");
								} else {
									setTone("ok");
									setMessage("Quedó aprobada. No se ha publicado.");
								}
							},
							children: limit ? "Límite del plan alcanzado" : "Aprobar publicación"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							className: "w-full md:w-auto",
							variant: "quiet",
							onClick: () => focusNext(),
							children: "Siguiente en el bloque"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-col gap-2 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/banco/$postId",
							params: { postId: post.id },
							className: buttonVariants({ variant: "quiet" }),
							children: "Editar texto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							disabled: post.status === "publicado",
							onClick: () => {
								regenerateOne(post.id);
								setTone("ok");
								setMessage("Hay una versión nueva. La anterior queda en el historial.");
							},
							children: "Otra versión"
						})]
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-col gap-2 border-t border-line pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 text-left font-medium text-blue",
							onClick: () => setMediaOpen((open) => !open),
							children: mediaOpen ? "Ocultar imagen y redes" : "Imagen, vídeo y redes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 text-left font-medium text-blue",
							onClick: () => setToolsOpen((open) => !open),
							children: toolsOpen ? "Ocultar la redacción" : "Cambiar la redacción"
						})]
					}),
					mediaOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieceMedia, {
						post,
						name: file.brand.name,
						open: true,
						onOpen: () => setMediaOpen(true),
						onChange: (patch) => setPiece(post.id, patch)
					}) : null,
					toolsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraftTools, { postId: post.id }) : null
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28" }),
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
