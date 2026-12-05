import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useBexia } from "./router-D7odproE.mjs";
import { i as cn, t as Frame } from "./frame-BQUqVbPr.mjs";
import { n as buttonVariants, t as Button } from "./button-BYkXSTua.mjs";
import { i as STATUS_LABEL, n as CHANNEL_LABEL } from "./labels-DHpELV9P.mjs";
import { a as startOfMonth, c as isSameDay, i as endOfWeek, l as startOfWeek, n as isSameMonth, o as eachDayOfInterval, r as format, s as endOfMonth, t as es, u as addMonths } from "../_libs/date-fns.mjs";
import { r as formatWhen } from "./view-CrT9EdbS.mjs";
import { t as ConfirmDialog } from "./dialog-D3j104GR.mjs";
import { n as channelsOf } from "./media-CVv5U6Mc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/buzon-Cz0_8cFr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var filters = [
	{
		id: "todas",
		label: "Todas"
	},
	{
		id: "borrador",
		label: "Borrador"
	},
	{
		id: "programado",
		label: "Programado"
	},
	{
		id: "publicado",
		label: "Publicado"
	},
	{
		id: "error",
		label: "Error"
	}
];
function BuzonPage() {
	const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]);
	const publish = useBexia((state) => state.publish);
	const retry = useBexia((state) => state.retry);
	const [mode, setMode] = (0, import_react.useState)("calendario");
	const [cursor, setCursor] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const [selected, setSelected] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const [week, setWeek] = (0, import_react.useState)(false);
	const [filter, setFilter] = (0, import_react.useState)("todas");
	const [target, setTarget] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	const days = (0, import_react.useMemo)(() => {
		const start = week ? startOfWeek(selected, { weekStartsOn: 1 }) : startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
		const end = week ? endOfWeek(selected, { weekStartsOn: 1 }) : endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
		return eachDayOfInterval({
			start,
			end
		});
	}, [
		cursor,
		selected,
		week
	]);
	const dated = (post) => post.scheduledAt || post.publishedAt;
	if (file.posts.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 3,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-blue",
				children: "El buzón espera"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3",
				children: "Cuando haya borradores, aquí verás el calendario y el estado de cada pieza."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/banco",
				className: `${buttonVariants()} mt-6`,
				children: "Ir al banco"
			})
		]
	});
	const visible = file.posts.filter((post) => filter === "todas" ? true : post.status === filter);
	const onDay = file.posts.filter((post) => {
		const iso = dated(post);
		return iso ? isSameDay(new Date(iso), selected) : false;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		step: 3,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium uppercase tracking-wide text-coral",
				children: "Buzón"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-blue",
				children: "Calendario y estados"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Nada se envía solo. Publicar pide una confirmación, aunque la pieza ya estuviera programada."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: cn("min-h-11 rounded-full", mode === "calendario" ? "bg-blue text-paper" : "bg-paper-2"),
					onClick: () => setMode("calendario"),
					children: "Calendario"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: cn("min-h-11 rounded-full", mode === "estados" ? "bg-blue text-paper" : "bg-paper-2"),
					onClick: () => setMode("estados"),
					children: "Estados"
				})]
			}),
			mode === "calendario" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 px-3",
								onClick: () => setCursor(addMonths(cursor, -1)),
								"aria-label": "Mes anterior",
								children: "Anterior"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl capitalize text-blue",
								children: format(cursor, "LLLL yyyy", { locale: es })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 px-3",
								onClick: () => setCursor(addMonths(cursor, 1)),
								"aria-label": "Mes siguiente",
								children: "Siguiente"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm text-blue",
						onClick: () => setWeek((value) => !value),
						children: week ? "Ver el mes" : "Ver la semana"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-7 gap-1 text-center text-xs text-muted",
						children: [
							"L",
							"M",
							"X",
							"J",
							"V",
							"S",
							"D"
						].map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: day }, day))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 grid grid-cols-7 gap-1",
						children: days.map((day) => {
							const count = file.posts.filter((post) => {
								const iso = dated(post);
								return iso ? isSameDay(new Date(iso), day) : false;
							}).length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSelected(day);
									setCursor(day);
								},
								className: cn("flex min-h-11 flex-col items-center justify-center rounded-lg text-sm", isSameDay(day, selected) ? "bg-blue text-paper" : "bg-card", !isSameMonth(day, cursor) && !week ? "text-muted" : ""),
								children: [format(day, "d"), count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 size-1.5 rounded-full bg-coral" }) : null]
							}, day.toISOString());
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2",
						children: [onDay.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-muted",
							children: "Este día no tiene piezas con hora."
						}) : null, onDay.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostRow, {
							post,
							onPublish: () => setTarget(post),
							onRetry: () => retry(post.id)
						}, post.id))]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2 overflow-x-auto pb-2",
						children: filters.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("min-h-11 shrink-0 rounded-full px-3 text-sm", filter === item.id ? "bg-blue text-paper" : "bg-paper-2"),
							onClick: () => setFilter(item.id),
							children: item.label
						}, item.id))
					}),
					filter === "error" && visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "No hay errores. Si una publicación falla, aparecerá aquí con el motivo y un botón para reintentar."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2",
						children: visible.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostRow, {
							post,
							onPublish: () => setTarget(post),
							onRetry: () => retry(post.id)
						}, post.id))
					})
				]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-ink",
				role: "status",
				children: note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: Boolean(target),
				title: "¿Lo publicamos ahora?",
				body: target ? `Esto quedará marcado como publicado en ${CHANNEL_LABEL[target.channel]}. En esta demostración no sale a la red real.` : "",
				confirmLabel: "Publicar",
				extraLabel: "Probar el aviso de error",
				checkLabel: "He leído el texto y quiero publicarlo.",
				onClose: () => setTarget(null),
				onConfirm: () => {
					if (!target) return;
					const result = publish(target.id, false);
					setNote(result.ok ? "Quedó registrada como publicada. No ha salido a la red." : result.reason ?? "No se ha publicado.");
					setTarget(null);
				},
				onExtra: () => {
					if (!target) return;
					const result = publish(target.id, true);
					setNote(result.reason ?? "Error simulado.");
					setTarget(null);
				}
			})
		]
	});
}
function PostRow({ post, onPublish, onRetry }) {
	const when = post.publishedAt || post.scheduledAt;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-2xl border border-line bg-card p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							channelsOf(post).map((item) => CHANNEL_LABEL[item]).join(" y "),
							" · ",
							STATUS_LABEL[post.status]
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: post.hook
					}),
					when ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: formatWhen(when)
					}) : null,
					post.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-coral",
						children: post.error
					}) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/banco/$postId",
					params: { postId: post.id },
					className: "text-sm text-blue",
					children: "Abrir"
				})]
			}),
			post.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				variant: "quiet",
				onClick: onRetry,
				children: "Reintentar"
			}) : null,
			post.status === "aprobado" || post.status === "programado" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				onClick: onPublish,
				children: "Publicar ahora"
			}) : null
		]
	});
}
//#endregion
export { BuzonPage as component };
