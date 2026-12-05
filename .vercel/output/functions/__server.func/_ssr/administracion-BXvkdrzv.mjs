import { o as __toESM } from "../_runtime.mjs";
import { c as modelById, d as paidCeilingMicro, l as normalizeAi, n as HARD_BUDGET_MICRO, o as formatEur, r as MODELS, s as formatTokens, t as FIXED_INSTRUCTION } from "./catalog-Bk_T8ann.mjs";
import { l as sampleFromTemplate, n as TEMPLATES } from "./engine-Bp3vd1i_.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia } from "./router-D7odproE.mjs";
import { i as cn, t as Frame } from "./frame-BQUqVbPr.mjs";
import { t as Button } from "./button-BYkXSTua.mjs";
import { t as aiStatus } from "./desk.functions-OUMujI_P.mjs";
import { a as fieldClass } from "./labels-DHpELV9P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/administracion-BXvkdrzv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BLOCKS = [
	{
		id: "beneficio",
		title: "Beneficio"
	},
	{
		id: "barrera",
		title: "Barrera"
	},
	{
		id: "busqueda",
		title: "Búsqueda"
	}
];
function AdminPage() {
	const aiRaw = useBexia((state) => state.ai);
	const ai = (0, import_react.useMemo)(() => normalizeAi(aiRaw), [aiRaw]);
	const setAi = useBexia((state) => state.setAi);
	const brand = useBexia((state) => {
		return (state.files.find((item) => item.id === state.activeId) ?? state.files[0]).brand;
	});
	const [session, setSession] = (0, import_react.useState)("checking");
	const [xai, setXai] = (0, import_react.useState)(false);
	const ledger = ai.ledger;
	const spent = ledger?.microEur ?? 0;
	const budget = ai.budgetMicroEur;
	const ratio = budget > 0 ? Math.min(100, Math.round(spent / budget * 100)) : spent > 0 ? 100 : 0;
	const monthPosts = 20;
	const avoided = paidCeilingMicro(ai.maxOutput) * monthPosts;
	(0, import_react.useEffect)(() => {
		let alive = true;
		aiStatus().then((result) => {
			if (!alive) return;
			setXai(result.xai);
			useBexia.getState().setAi({ ledger: result.ledger });
			setSession("in");
		}).catch(() => {
			if (!alive) return;
			setSession("out");
		});
		return () => {
			alive = false;
		};
	}, []);
	function move(id, dir) {
		if (id === "plantilla") return;
		const order = [...ai.order];
		const index = order.indexOf(id);
		const next = index + dir;
		if (index < 1 || next < 1 || next >= order.length) return;
		const copy = [...order];
		const swap = copy[index];
		copy[index] = copy[next];
		copy[next] = swap;
		setAi({ order: copy });
	}
	const sampleBrand = brand ?? {
		url: "",
		source: "ejemplo",
		language: "es",
		languageNote: "",
		name: "Obrador La Miga",
		sector: "restaurante",
		sectorLabel: "Restaurante",
		sensitive: false,
		valueProp: "Pan de masa madre, horneado cada mañana.",
		services: ["Pan de masa madre"],
		audience: "vecinos",
		tone: "equilibrado",
		zone: "Lavapiés",
		cta: "Pasar por el obrador",
		quotes: [],
		gaps: [],
		logoUrl: null,
		accent: null,
		confirmed: false
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium uppercase tracking-wide text-coral",
			children: "Administración"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl text-blue",
			children: "Qué modelo escribe, y cuánto cuesta"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3",
			children: "El mes se rellena con plantillas. Un modelo solo entra si pulsas Pulir en una pieza. Primero lo gratis. Grok va al final y nace apagado en el pago."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-6 rounded-2xl border border-line bg-card p-4",
			"aria-label": "Gasto del mes",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-blue",
						children: "Este mes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm tabular-nums text-muted",
						children: ledger?.month ?? "sin cuenta"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 font-display text-4xl tabular-nums text-blue",
					children: [
						formatEur(spent),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-sans text-base text-muted",
							children: ["de ", formatEur(budget)]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 h-2 overflow-hidden rounded-full bg-paper-2",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("h-full", ratio > 85 ? "bg-coral" : "bg-sage"),
						style: { width: `${ratio}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid grid-cols-2 gap-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Llamadas hoy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-medium tabular-nums",
							children: [
								ledger?.dayCalls ?? 0,
								" de ",
								ai.dailyCap
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Llamadas del mes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium tabular-nums",
							children: ledger?.calls ?? 0
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Tokens de entrada"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium tabular-nums",
							children: formatTokens(ledger?.tokensIn ?? 0)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Tokens de salida"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium tabular-nums",
							children: formatTokens(ledger?.tokensOut ?? 0)
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						"Plantillas aplicadas en este dispositivo: ",
						ai.templateHits,
						". Ahorro frente a pulir ",
						monthPosts,
						" piezas con Grok: unos ",
						formatEur(avoided),
						". La cifra es una estimación a 0,92 EUR por USD, no una factura."
					]
				}),
				ai.lastNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-blue",
					children: ai.lastNote
				}) : null,
				session === "out" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-warn",
					children: "Entra en la cuenta para ver el gasto real. Las plantillas de este dispositivo se cuentan igual."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						"Clave de Grok en la plataforma:",
						" ",
						session === "checking" ? "comprobando…" : session === "out" ? "entra para verla" : xai ? "sí" : "no",
						". No se muestra."
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-blue",
					children: "Orden de llamada"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "La plantilla siempre es la primera y no se mueve. El pulido prueba como mucho los dos siguientes que estén disponibles."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 space-y-3",
					children: ai.order.map((id, index) => {
						const model = modelById(id);
						if (!model) return null;
						const on = ai.enabled[id] !== false;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-line bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted",
										children: [
											index + 1,
											". ",
											model.provider,
											model.paid ? " · de pago" : " · 0 €"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: model.label
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex min-h-11 items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											className: "size-5",
											checked: id === "plantilla" ? true : on,
											disabled: id === "plantilla",
											onChange: (event) => setAi({ enabled: { [id]: event.target.checked } })
										}), "Activo"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: model.detail
								}),
								id !== "plantilla" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "quiet",
										disabled: index <= 1,
										onClick: () => move(id, -1),
										children: "Subir"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "quiet",
										disabled: index === ai.order.length - 1,
										onClick: () => move(id, 1),
										children: "Bajar"
									})]
								}) : null
							]
						}, id);
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl text-blue",
				children: "Controles de llamada"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-4 rounded-2xl border border-line bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "mt-1 size-5",
							checked: ai.paused,
							onChange: (event) => setAi({ paused: event.target.checked })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: "Pausar llamadas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-muted",
							children: "Ni gratis ni de pago. Las plantillas siguen funcionando."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "mt-1 size-5",
							checked: ai.allowPaid,
							onChange: (event) => setAi({ allowPaid: event.target.checked })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: "Permitir Grok de pago"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block text-sm text-muted",
							children: [
								"Solo si los anteriores fallan o los apagas. Techo de una llamada: ",
								formatEur(paidCeilingMicro(ai.maxOutput)),
								". El servidor no deja pasar de ",
								formatEur(HARD_BUDGET_MICRO),
								"."
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Llamadas al día", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${fieldClass} mt-1`,
							value: ai.dailyCap,
							onChange: (event) => setAi({ dailyCap: Number(event.target.value) }),
							children: [
								4,
								8,
								12,
								20
							].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value,
								children: value
							}, value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Tokens de salida, como máximo", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${fieldClass} mt-1`,
							value: ai.maxOutput,
							onChange: (event) => setAi({ maxOutput: Number(event.target.value) }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: 120,
									children: "120 · más barato"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: 180,
									children: "180 · suficiente para un pie"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: 240,
									children: "240 · el tope"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium",
						children: ["Presupuesto del mes para Grok", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass} mt-1`,
							type: "number",
							min: 0,
							max: 2,
							step: .1,
							value: (ai.budgetMicroEur / 1e6).toFixed(2),
							onChange: (event) => setAi({ budgetMicroEur: Math.round(Number(event.target.value) * 1e6) })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Cada llamada es un clic. No hay llamada al abrir una página ni al generar el mes."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-blue",
					children: "Plantillas"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Nueve textos fijos. El mes rota entre ellos. La marcada en cada bloque es la que propone el banco. No envían nada."
				}),
				BLOCKS.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-medium uppercase tracking-wide text-muted",
						children: block.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 space-y-2",
						children: TEMPLATES.filter((item) => item.block === block.id).map((item) => {
							const chosen = ai.defaults[block.id] === item.id;
							const preview = sampleFromTemplate(sampleBrand, item.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setAi({ defaults: {
									...ai.defaults,
									[block.id]: item.id
								} }),
								className: cn("w-full rounded-2xl border p-4 text-left", chosen ? "border-blue bg-mist" : "border-line bg-card"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: item.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-sm text-muted",
										children: item.line
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-2 block text-sm text-blue",
										children: preview.hook
									})
								]
							}, item.id);
						})
					})]
				}, block.id))
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-blue",
					children: "Texto fijo de la llamada"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "No se manda la web. Solo el nombre, un servicio, la propuesta, el público, la zona, la llamada y el borrador de la plantilla. La instrucción no se edita: así no crece el prompt."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 rounded-2xl bg-paper-2 p-4 text-sm",
					children: FIXED_INSTRUCTION
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-blue",
					children: "Claves opcionales"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Groq y Gemini son gratis dentro de su cuota. La clave se queda en este dispositivo y no entra en la copia de la cuenta."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm font-medium",
					children: ["Clave de Groq", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${fieldClass} mt-1`,
						type: "password",
						autoComplete: "off",
						value: ai.groqKey,
						placeholder: "gsk_…",
						onChange: (event) => setAi({ groqKey: event.target.value })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm font-medium",
					children: ["Clave de Gemini", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${fieldClass} mt-1`,
						type: "password",
						autoComplete: "off",
						value: ai.geminiKey,
						placeholder: "AIza…",
						onChange: (event) => setAi({ geminiKey: event.target.value })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						"Modelos en el catálogo: ",
						MODELS.map((model) => model.label).join(", "),
						"."
					]
				})
			]
		})
	] });
}
//#endregion
export { AdminPage as component };
