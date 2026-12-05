import { c as sampleBrand, i as createMonth } from "./engine-2kKwtq_j.mjs";
import { b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as PublicHeader } from "./frame-nYH9jUqO.mjs";
import { n as buttonVariants } from "./button-C-3_KDeL.mjs";
import { n as CHANNEL_LABEL, r as FORMAT_LABEL, t as BLOCKS } from "./labels-DHpELV9P.mjs";
import { t as PostCard } from "./post-card-DlVKMeCN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ejemplo-CNjUSBn6.js
var import_jsx_runtime = require_jsx_runtime();
function EjemploPage() {
	const brand = sampleBrand();
	const posts = createMonth(brand, "preview", 20);
	const first = posts[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicHeader, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "contenido",
		className: "mx-auto w-full max-w-5xl px-4 pb-16 pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium uppercase tracking-wide text-coral",
				children: "Mes de ejemplo"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-blue md:text-5xl",
				children: "Así se ve un mes de Obrador La Miga."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-lg",
				children: "Este obrador no existe. Son 20 borradores para que veas el tono antes de pegar tu web. En la muestra puedes aprobar 3. Con un plan, el mes entero. Nada de esto se publica."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/brief",
					className: `${buttonVariants({ size: "lg" })} w-full sm:w-auto`,
					children: "Pegar la web de mi negocio"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/brief",
					search: { demo: true },
					className: `${buttonVariants({
						size: "lg",
						variant: "quiet"
					})} w-full sm:w-auto`,
					children: "Usar este ejemplo"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Usar el ejemplo abre el resumen para que lo confirmes. No sustituye a tu negocio."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 grid items-start gap-8 md:grid-cols-[minmax(0,20rem)_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm text-muted",
					children: "Así se ve una pieza. El resto del mes está al lado."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
					post: first,
					name: brand.name,
					zone: brand.zone
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-8",
					children: BLOCKS.map((block) => {
						const group = posts.filter((post) => post.block === block.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl text-blue",
								children: block.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: block.line
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-3 space-y-3",
								children: group.map((post, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-2xl border border-line bg-card px-4 py-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-muted",
											children: [
												index + 1,
												". ",
												CHANNEL_LABEL[post.channel],
												" · ",
												FORMAT_LABEL[post.format]
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1 font-medium text-ink",
											children: post.hook
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 whitespace-pre-wrap text-sm text-ink",
											children: post.caption
										})
									]
								}, post.id))
							})
						] }, block.id);
					})
				})]
			})
		]
	})] });
}
//#endregion
export { EjemploPage as component };
