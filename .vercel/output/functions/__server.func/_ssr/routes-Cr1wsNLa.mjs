import { o as __toESM } from "../_runtime.mjs";
import { c as sampleBrand, i as createMonth } from "./engine-sGE6C-UA.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useHydrated, i as useBexia, o as PLANS, s as formatEuro, u as withVat } from "./router-FCRKeF3k.mjs";
import { n as Logo } from "./frame-QoxPYsDa.mjs";
import { n as buttonVariants } from "./button-BeqIj2sB.mjs";
import { t as PostCard } from "./post-card-DUI6tCiS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Cr1wsNLa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const trackOnce = useBexia((state) => state.trackOnce);
	const ready = useHydrated();
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		trackOnce("landing_view");
	}, [ready, trackOnce]);
	const brand = sampleBrand();
	const post = createMonth(brand, "preview", 20)[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex items-center gap-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/planes",
					className: "text-blue",
					children: "Precios"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/ayuda",
					className: "text-blue",
					children: "Ayuda"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "contenido",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto grid w-full max-w-5xl items-center gap-10 px-4 pb-12 pt-6 md:grid-cols-2 md:pt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium uppercase tracking-wide text-coral",
							children: "Para autónomos y microempresas"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-5xl text-blue md:text-6xl",
							children: "Pega la web de tu negocio y obtén 20 publicaciones al mes."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-lg text-ink",
							children: "Para Instagram y Facebook. Las revisas tú, por bloques, y nada sale sin tu aprobación."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/brief",
							className: `${buttonVariants({ size: "lg" })} mt-6 w-full sm:w-auto`,
							children: "Pegar la web de mi negocio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "Sin tarjeta para la muestra. Precio con IVA a la vista. Cancelas cuando quieras."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/brief",
							search: { demo: true },
							className: "mt-4 inline-block text-sm font-medium text-blue underline-offset-4 hover:underline",
							children: "Ver el mes de un ejemplo"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm text-muted",
						children: "Así se ve un borrador. Este obrador no existe."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
						post,
						name: brand.name,
						zone: brand.zone
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-y border-line bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid w-full max-w-5xl gap-6 px-4 py-10 md:grid-cols-3",
						children: [
							["01 Brief", "Pegas la dirección. Leemos la página pública y te enseñamos solo lo que hemos encontrado."],
							["02 Banco", "Ves la primera publicación al momento. El resto se revisa en tres bloques: Beneficio, Barrera y Búsqueda."],
							["03 Buzón", "Apruebas, programas y confirmas el envío. Si no das el sí, no se publica."]
						].map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-blue",
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base text-ink",
							children: body
						})] }, title))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto w-full max-w-5xl px-4 py-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl text-blue",
							children: "Hecho para quien no vive en las redes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-2xl text-lg",
							children: "Clínicas, academias, tiendas, restaurantes, consultorías, artesanos y comercios. En español de España, con botones grandes y una sola decisión principal por pantalla."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 grid gap-3 md:grid-cols-2",
							children: [
								"No prometemos seguidores, ventas ni alcance.",
								"No inventamos precios, horarios, premios ni opiniones.",
								"No conectamos Instagram ni Facebook hasta que apruebes al menos un texto.",
								"No usamos tus textos para entrenar modelos salvo que lo actives. Viene apagado."
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-2xl border border-line bg-card px-4 py-3",
								children: item
							}, item))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto w-full max-w-5xl px-4 pb-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl text-blue",
							children: "Precios claros"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/planes",
							className: "text-sm font-medium text-blue",
							children: "Ver condiciones"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 md:grid-cols-3",
						children: PLANS.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-line bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl text-blue",
									children: plan.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 font-display text-4xl tabular-nums text-ink",
									children: plan.monthly === 0 ? "0 €" : formatEuro(plan.monthly)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: plan.monthly === 0 ? "Sin IVA porque no hay cobro." : `${formatEuro(withVat(plan.monthly))} con IVA del 21 % al mes.`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm",
									children: plan.blurb
								})
							]
						}, plan.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto w-full max-w-5xl px-4 pb-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-blue",
						children: "Preguntas cortas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-4 space-y-4",
						children: [
							["¿Se publica solo?", "No. Cada envío pide una confirmación tuya, aunque ya estuviera programado."],
							["¿Pedís la tarjeta para probar?", "No. La muestra son 3 publicaciones aprobables, sin tarjeta."],
							["¿Y si la web no cuenta lo suficiente?", "Te lo decimos y te pedimos que lo completes. No rellenamos huecos con suposiciones."]
						].map(([q, a]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: a
						})] }, q))
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
			className: "border-t border-line px-4 py-6 text-sm text-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-5xl flex-wrap gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BexIA, un servicio de AsExIA" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/privacidad",
						className: "text-blue",
						children: "Privacidad y condiciones"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/mapa",
						className: "text-blue",
						children: "Mapa de producto"
					})
				]
			})
		})
	] });
}
//#endregion
export { Home as component };
