import { o as __toESM } from "../_runtime.mjs";
import { u as originLine } from "./catalog-3m0koDpY.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Play } from "../_libs/lucide-react.mjs";
import { r as cn } from "./frame-QoxPYsDa.mjs";
import { i as STATUS_LABEL, n as CHANNEL_LABEL, r as FORMAT_LABEL } from "./labels-DHpELV9P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/post-card-DUI6tCiS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var statusTone = {
	borrador: "bg-paper-2 text-ink",
	aprobado: "bg-sage-soft text-sage",
	programado: "bg-mist text-blue",
	publicado: "bg-sage text-paper",
	error: "bg-coral-soft text-coral-deep"
};
function PostCard({ post, name, zone }) {
	const [slide, setSlide] = (0, import_react.useState)(0);
	const slides = post.slides.length > 0 ? post.slides : [post.hook];
	const current = slides[Math.min(slide, slides.length - 1)] ?? post.hook;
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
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
				className: cn("flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl border border-line p-5", post.layout === 0 && "bg-blue text-paper", post.layout === 1 && "bg-card text-blue", post.layout === 2 && "bg-card text-ink"),
				children: [
					post.layout === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "-mx-5 -mt-5 mb-4 h-3 bg-coral" }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("text-sm uppercase tracking-wide", post.layout === 0 ? "text-paper/80" : "text-sage"),
							children: post.block === "beneficio" ? "Beneficio" : post.block === "barrera" ? "Barrera" : "Búsqueda"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-display text-4xl leading-none",
							children: post.layout === 1 ? post.hook : current
						}),
						post.layout === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base text-ink",
							children: current
						}) : null
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						post.format === "reel" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: cn("mb-3 flex items-center gap-2 text-sm", post.layout === 0 ? "text-paper" : "text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "size-4",
								"aria-hidden": "true"
							}), "Guion de reel, no un vídeo publicado"]
						}) : null,
						post.format === "carrusel" && slides.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 flex items-center gap-2",
							children: slides.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Lámina ${index + 1}`,
								onClick: () => setSlide(index),
								className: cn("size-3 rounded-full", index === slide ? "bg-coral" : post.layout === 0 ? "bg-paper/40" : "bg-line")
							}, `${item}-${index}`))
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: cn("text-sm", post.layout === 0 ? "text-paper" : "text-muted"),
							children: [name, zone ? ` · ${zone}` : ""]
						})
					] })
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
			})
		]
	});
}
//#endregion
export { PostCard as t };
