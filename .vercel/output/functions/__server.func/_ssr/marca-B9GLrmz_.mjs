import { o as __toESM } from "../_runtime.mjs";
import { n as safetyIssues } from "./safety-a0zLxAhg.mjs";
import { r as TONES, t as SECTORS } from "./engine-Bp3vd1i_.mjs";
import { S as useNavigate, Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as planById, i as useBexia } from "./router-D7odproE.mjs";
import { t as Frame } from "./frame-BQUqVbPr.mjs";
import { t as Button } from "./button-BYkXSTua.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
import { t as ConfirmDialog } from "./dialog-D3j104GR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marca-B9GLrmz_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MarcaPage() {
	const navigate = useNavigate();
	const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]);
	const plan = useBexia((state) => state.plan);
	const updateBrand = useBexia((state) => state.updateBrand);
	const addService = useBexia((state) => state.addService);
	const removeService = useBexia((state) => state.removeService);
	const generate = useBexia((state) => state.confirmAndGenerate);
	const [checked, setChecked] = (0, import_react.useState)(false);
	const [service, setService] = (0, import_react.useState)("");
	const [ask, setAsk] = (0, import_react.useState)(false);
	const brand = file.brand;
	const protectedPosts = file.posts.some((post) => post.status !== "borrador");
	if (!brand) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 1,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-blue",
				children: "Todavía no hay una marca"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3",
				children: "Empieza por la web. Si no se puede leer, podrás rellenar el resumen a mano."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/brief",
				className: "mt-6 inline-flex min-h-11 items-center font-medium text-blue",
				children: "Pegar la web"
			})
		]
	});
	const valueFlags = safetyIssues(brand.valueProp);
	const canGenerate = checked && brand.name.trim().length >= 2 && (brand.services.length > 0 || brand.valueProp.trim().length > 20);
	function run(mode) {
		generate(mode);
		setAsk(false);
		navigate({ to: "/banco" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 1,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium uppercase tracking-wide text-coral",
				children: "Resumen de marca"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-blue",
				children: "Confirma lo que diremos"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3",
				children: [
					"El tono lo eliges tú: no sale de la web. El plan ",
					planById(plan).name,
					" preparará ",
					plan === "pro" ? "40" : "20",
					" borradores con plantillas, sin llamar a un modelo."
				]
			}),
			brand.source === "ejemplo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-2xl bg-warn-soft px-4 py-3 text-sm text-warn",
				children: "Esto es un ejemplo. El obrador no existe. Cámbialo por tu negocio antes de pensar en publicar."
			}) : null,
			brand.languageNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-2xl bg-mist px-4 py-3 text-sm text-blue",
				children: brand.languageNote
			}) : null,
			brand.sector === "clinica" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep",
				children: "Sector sanitario. No redactaremos diagnósticos médicos, precios de tratamientos ni resultados. Revisa cada texto."
			}) : null,
			brand.sector === "consultoria" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral-deep",
				children: "Servicios profesionales. No escribiremos asesoramiento personalizado ni resultados que tu web no confirme. Un diagnóstico de negocio, si lo dice la página, sí puede quedar."
			}) : null,
			brand.quotes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-2xl border border-line bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Hemos leído esto en la página"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 list-disc space-y-1 pl-5 text-sm text-muted",
					children: brand.quotes.map((quote) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: quote }, quote))
				})]
			}) : null,
			brand.gaps.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [
					"Falta confirmar: ",
					brand.gaps.join(", "),
					". Si lo dejas vacío, no lo mencionaremos."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Nombre del negocio",
						value: brand.name,
						onChange: (name) => updateBrand({ name })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Sector", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${fieldClass} mt-1`,
							value: brand.sector,
							onChange: (event) => updateBrand({ sector: event.target.value }),
							children: SECTORS.map((sector) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: sector.id,
								children: sector.label
							}, sector.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Propuesta de valor", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass} mt-1 min-h-24 py-2`,
							value: brand.valueProp,
							onChange: (event) => updateBrand({ valueProp: event.target.value })
						})]
					}),
					valueFlags.map((flag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-coral",
						children: [flag.message, " Esa frase no se copiará a las publicaciones hasta que la reformules."]
					}, flag.code)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: "Servicios"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Quita los que no lo sean. No añadimos servicios que no estén aquí."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 flex flex-wrap gap-2",
							children: brand.services.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "min-h-9 rounded-full bg-mist px-3 text-sm text-blue",
								onClick: () => removeService(item),
								children: [item, " · quitar"]
							}) }, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								value: service,
								placeholder: "Añadir un servicio real",
								onChange: (event) => setService(event.target.value)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "quiet",
								onClick: () => {
									if (service.trim()) addService(service);
									setService("");
								},
								children: "Añadir"
							})]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Público",
						value: brand.audience,
						onChange: (audience) => updateBrand({ audience }),
						placeholder: "Si lo dejas vacío, no lo mencionamos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Tono", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${fieldClass} mt-1`,
							value: brand.tone,
							onChange: (event) => updateBrand({ tone: event.target.value }),
							children: TONES.map((tone) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: tone.id,
								children: tone.label
							}, tone.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Zona",
						value: brand.zone,
						onChange: (zone) => updateBrand({ zone }),
						placeholder: "Ciudad o barrio, si aplica"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Llamada a la acción",
						value: brand.cta,
						onChange: (cta) => updateBrand({ cta }),
						placeholder: "Qué puede hacer la persona ahora"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-start gap-3 rounded-2xl bg-card p-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "mt-1 size-5 accent-blue",
							checked,
							onChange: (event) => setChecked(event.target.checked)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "He revisado este resumen y es fiel a mi negocio. Entiendo que BexIA no inventará lo que deje vacío." })]
					}),
					!canGenerate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: checked ? "Necesitamos el nombre y al menos una frase o un servicio." : "Marca el visto bueno para generar. Sin eso, no preparamos el mes."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "lg",
						className: "w-full sm:w-auto",
						disabled: !canGenerate,
						onClick: () => protectedPosts ? setAsk(true) : run("replace-drafts"),
						children: "Generar las publicaciones"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: ask,
				title: "Ya hay piezas decididas",
				body: "Las publicadas se quedan. Puedes conservar también las aprobadas o volver a redactar todo lo demás.",
				confirmLabel: "Conservar aprobadas",
				extraLabel: "Redactar el resto de nuevo",
				onExtra: () => run("replace-drafts"),
				onClose: () => setAsk(false),
				onConfirm: () => run("keep-approved")
			})
		]
	});
}
function Field({ label, value, onChange, placeholder }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm font-medium",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: `${fieldClass} mt-1`,
			value,
			placeholder,
			onChange: (event) => onChange(event.target.value)
		})]
	});
}
//#endregion
export { MarcaPage as component };
