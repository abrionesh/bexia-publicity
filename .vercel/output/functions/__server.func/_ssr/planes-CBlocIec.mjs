import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia, o as PLANS, s as formatEuro, u as withVat } from "./router-D7odproE.mjs";
import { t as Frame } from "./frame-BQUqVbPr.mjs";
import { t as Button } from "./button-BYkXSTua.mjs";
import { t as ConfirmDialog } from "./dialog-D3j104GR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/planes-CBlocIec.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PlanesPage() {
	const current = useBexia((state) => state.plan);
	const setPlan = useBexia((state) => state.setPlan);
	const [pick, setPick] = (0, import_react.useState)(null);
	const chosen = PLANS.find((plan) => plan.id === pick);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium uppercase tracking-wide text-coral",
			children: "Precio"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl text-blue",
			children: "Lo que cuesta, con IVA"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3",
			children: "No cobramos antes de que veas una muestra útil. La muestra no pide tarjeta. La renovación es mensual y no hay permanencia."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-4 list-disc space-y-2 pl-5 text-sm text-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Si cancelas, sigues con el plan hasta el final del periodo ya pagado." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Reembolso íntegro en 14 días si todavía no has publicado ninguna pieza." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Si ya se publicó alguna, ese periodo no se reembolsa." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "En esta demostración no se cobra nada ni se pide tarjeta." })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 space-y-3",
			children: PLANS.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-blue",
							children: plan.name
						}), current === plan.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-sage",
							children: "Plan actual"
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-4xl tabular-nums",
						children: plan.monthly === 0 ? "0 €" : formatEuro(plan.monthly)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: plan.monthly === 0 ? "Sin IVA, porque no hay cobro." : `+ IVA 21 % · ${formatEuro(withVat(plan.monthly))} al mes, impuestos incluidos.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3",
						children: plan.blurb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							"Hasta ",
							plan.approvals,
							" aprobaciones y ",
							plan.brands === 1 ? "una marca" : `${plan.brands} marcas`,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4",
						variant: current === plan.id ? "quiet" : "primary",
						onClick: () => setPick(plan.id),
						children: plan.monthly === 0 ? "Usar la muestra" : "Ver este plan"
					})
				]
			}, plan.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: Boolean(chosen),
			title: chosen ? `Activar ${chosen.name}` : "",
			body: chosen ? chosen.monthly === 0 ? "Vuelves a la muestra. Lo ya aprobado sigue guardado, pero no podrás aprobar más de 3." : `${formatEuro(chosen.monthly)} al mes más IVA, ${formatEuro(withVat(chosen.monthly))} en total. Se renovaría cada mes hasta cancelar. En el servicio real el cobro lo haría Stripe, con factura española. Aquí no se cobra.` : "",
			confirmLabel: "Activar en demostración",
			checkLabel: "Entiendo que hoy no hay cobro y que, en el servicio real, se renovaría hasta que cancele.",
			onClose: () => setPick(null),
			onConfirm: () => {
				if (chosen) setPlan(chosen.id);
				setPick(null);
			}
		})
	] });
}
//#endregion
export { PlanesPage as component };
