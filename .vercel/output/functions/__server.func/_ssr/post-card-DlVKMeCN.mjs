import { o as __toESM } from "../_runtime.mjs";
import { u as originLine } from "./catalog-Bk_T8ann.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Play } from "../_libs/lucide-react.mjs";
import { i as cn } from "./frame-nYH9jUqO.mjs";
import { i as STATUS_LABEL, n as CHANNEL_LABEL, r as FORMAT_LABEL } from "./labels-DHpELV9P.mjs";
import { a as readBlobUrl } from "./media-C4CBDUT3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/post-card-DlVKMeCN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var statusTone = {
	borrador: "bg-paper-2 text-ink",
	aprobado: "bg-sage-soft text-sage",
	programado: "bg-mist text-blue",
	publicado: "bg-sage text-paper",
	error: "bg-coral-soft text-coral-deep"
};
function useMediaUrl(media) {
	const direct = media?.inline || media?.remote || "";
	const [url, setUrl] = (0, import_react.useState)(direct);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setFailed(false);
		if (media?.inline || media?.remote) {
			setUrl(media.inline || media.remote || "");
			return;
		}
		if (!media?.ref) {
			setUrl("");
			return;
		}
		let alive = true;
		let created = "";
		readBlobUrl(media.ref).then((objectUrl) => {
			if (!alive || !objectUrl) return;
			created = objectUrl;
			setUrl(objectUrl);
		}).catch(() => {
			if (alive) setFailed(true);
		});
		return () => {
			alive = false;
			if (created) URL.revokeObjectURL(created);
		};
	}, [
		media?.inline,
		media?.remote,
		media?.ref
	]);
	return {
		url,
		failed,
		setFailed
	};
}
function PostCard({ post, name, zone, onMedia }) {
	const [slide, setSlide] = (0, import_react.useState)(0);
	const slides = post.slides.length > 0 ? post.slides : [post.hook];
	const current = slides[Math.min(slide, slides.length - 1)] ?? post.hook;
	const { url, failed, setFailed } = useMediaUrl(post.media);
	const showMedia = Boolean(url) && !failed;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto w-full max-w-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap items-center gap-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-blue px-3 py-1 text-paper",
						children: CHANNEL_LABEL[post.channel]
					}),
					onMedia ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full bg-paper-2 px-4 text-ink",
						onClick: onMedia,
						children: "Añadir imagen"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-paper-2 px-3 py-1 text-ink",
						children: FORMAT_LABEL[post.format]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("rounded-full px-3 py-1", statusTone[post.status]),
						children: STATUS_LABEL[post.status]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line p-5", post.channel === "facebook" ? "aspect-square" : "aspect-[4/5]", !showMedia && post.layout === 0 && "bg-blue text-paper", !showMedia && post.layout === 1 && "bg-card text-blue", !showMedia && post.layout === 2 && "bg-card text-ink", showMedia && "text-paper"),
				children: [
					showMedia && post.media?.kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						src: url,
						className: "absolute inset-0 h-full w-full object-cover",
						controls: true,
						playsInline: true
					}) : null,
					showMedia && post.media?.kind !== "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: url,
						alt: "",
						className: "absolute inset-0 h-full w-full object-cover",
						onError: () => setFailed(true)
					}) : null,
					showMedia && post.media?.kind !== "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-deep/80 via-transparent to-blue-deep/30" }) : null,
					!showMedia && post.layout === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "-mx-5 -mt-5 mb-4 h-3 bg-coral" }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("relative", showMedia && "pointer-events-none"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("text-sm uppercase tracking-wide", !showMedia && post.layout === 0 ? "text-paper/80" : "text-sage", showMedia && "text-paper"),
								children: post.block === "beneficio" ? "Beneficio" : post.block === "barrera" ? "Barrera" : "Búsqueda"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 font-display text-4xl leading-none",
								children: post.layout === 1 && !showMedia ? post.hook : current
							}),
							post.layout === 1 && !showMedia ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-base text-ink",
								children: current
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("relative", showMedia && "pointer-events-none"),
						children: [
							post.format === "reel" && !showMedia ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: cn("mb-3 flex items-center gap-2 text-sm", post.layout === 0 ? "text-paper" : "text-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Guion de reel, no un vídeo publicado"]
							}) : null,
							failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-sm",
								children: "No se ha podido mostrar el archivo."
							}) : null,
							post.format === "carrusel" && slides.length > 1 && !showMedia ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3 flex items-center gap-1",
								children: slides.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Lámina ${index + 1}`,
									onClick: () => setSlide(index),
									className: "grid size-11 place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-3 rounded-full", index === slide ? "bg-coral" : post.layout === 0 ? "bg-paper/40" : "bg-line") })
								}, `${item}-${index}`))
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: cn("text-sm", !showMedia && post.layout === 0 ? "text-paper" : "text-muted", showMedia && "text-paper"),
								children: [name, zone ? ` · ${zone}` : ""]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 whitespace-pre-wrap text-base text-ink",
				children: post.caption
			}),
			post.hashtags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: post.hashtags.map((tag) => `#${tag}`).join(" ")
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-sage",
				children: ["Llamada: ", post.cta]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: originLine(post)
			}),
			post.media ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					post.media.origin === "ia" ? "Imagen de un modelo gratuito. Revísala." : post.media.origin === "galeria" ? "Galería de BexIA." : "Archivo de este dispositivo.",
					" ",
					post.media.label
				]
			}) : null
		]
	});
}
//#endregion
export { PostCard as t };
