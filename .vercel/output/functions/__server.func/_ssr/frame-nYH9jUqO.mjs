import { o as __toESM } from "../_runtime.mjs";
import { o as formatEur } from "./catalog-Bk_T8ann.mjs";
import { Z as require_react, b as Link, p as useRouterState, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Link2, i as Menu, l as CalendarDays, o as Library, t as X, u as Bell } from "../_libs/lucide-react.mjs";
import { a as useHydrated, c as planById, i as useBexia } from "./router-Ca5j3nci.mjs";
import { t as authClient } from "./client-IWHfIGH2.mjs";
import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/frame-nYH9jUqO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
var mainNav = [
	{
		to: "/brief",
		label: "Brief",
		icon: Link2
	},
	{
		to: "/banco",
		label: "Banco",
		icon: Library
	},
	{
		to: "/buzon",
		label: "Buzón",
		icon: CalendarDays
	}
];
var moreNav = [
	{
		to: "/planes",
		label: "Planes y precios"
	},
	{
		to: "/redes",
		label: "Redes"
	},
	{
		to: "/cuenta",
		label: "Cuenta"
	},
	{
		to: "/ayuda",
		label: "Ayuda"
	},
	{
		to: "/privacidad",
		label: "Privacidad"
	}
];
var teamNav = [
	{
		to: "/administracion",
		label: "Administración"
	},
	{
		to: "/mapa",
		label: "Mapa de producto"
	},
	{
		to: "/asexia",
		label: "Panel AsExIA"
	}
];
function isCurrent(path, href) {
	if (href === "/brief") return path === "/brief" || path === "/marca";
	return path === href || path.startsWith(`${href}/`);
}
function PublicHeader() {
	const { user } = useCurrentUserState();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "flex items-center gap-4 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/planes",
					className: "text-blue",
					children: "Precios"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/ayuda",
					className: "text-blue",
					children: "Ayuda"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: user ? "/cuenta" : "/login",
					className: "font-medium text-blue",
					children: user ? "Cuenta" : "Entrar"
				})
			]
		})]
	});
}
function Logo({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: cn("inline-flex items-baseline", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-3xl tracking-tight text-blue",
			children: "Bex"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-3xl tracking-tight text-coral",
			children: "IA"
		})]
	});
}
function AccountChip() {
	const ready = useHydrated();
	const { user, isPending } = useCurrentUserState();
	if (!ready || isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-8 w-16 rounded-full bg-paper-2" });
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/cuenta",
		className: "text-sm font-medium text-blue",
		children: "Cuenta"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/login",
		className: "text-sm font-medium text-blue",
		children: "Entrar"
	});
}
function Frame({ children, step }) {
	const ready = useHydrated();
	const path = useRouterState({ select: (state) => state.location.pathname });
	const plan = useBexia((state) => state.plan);
	const spent = useBexia((state) => state.ai?.ledger?.microEur ?? 0);
	const notices = useBexia((state) => state.notices);
	const files = useBexia((state) => state.files);
	const activeId = useBexia((state) => state.activeId);
	const setActive = useBexia((state) => state.setActive);
	const markRead = useBexia((state) => state.markNoticesRead);
	const [more, setMore] = (0, import_react.useState)(false);
	const [bell, setBell] = (0, import_react.useState)(false);
	const unread = ready ? notices.filter((notice) => !notice.read).length : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#contenido",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-3 focus:py-2",
				children: "Saltar al contenido"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "fixed inset-y-0 left-0 z-30 hidden w-60 flex-col overflow-y-auto border-r border-line bg-card px-4 pt-6 pb-24 md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "Nada se publica sin tu sí."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-8 flex flex-col gap-1",
						"aria-label": "Principal",
						children: mainNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							"aria-current": isCurrent(path, item.to) ? "page" : void 0,
							className: cn("flex min-h-11 items-center gap-2 rounded-xl px-3 text-base", isCurrent(path, item.to) ? "bg-blue text-paper" : "text-ink hover:bg-mist"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
								className: "size-4",
								"aria-hidden": "true"
							}), item.label]
						}, item.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-col gap-1 text-sm",
						children: moreNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "min-h-11 rounded-xl px-3 py-2 text-muted hover:bg-mist hover:text-ink",
							children: item.label
						}, item.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
								className: "min-h-11 cursor-pointer list-none rounded-xl px-3 py-2 text-sm text-muted hover:bg-mist",
								children: "Para el equipo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-3 pb-2 text-sm text-muted",
								children: "No hace falta para revisar ni publicar."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col gap-1 text-sm",
								children: teamNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: item.to,
									className: "min-h-11 rounded-xl px-3 py-2 text-muted hover:bg-mist hover:text-ink",
									children: item.label
								}, item.to))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/administracion",
								className: "mt-1 block rounded-xl px-3 py-2 text-sm text-muted hover:bg-mist hover:text-ink",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-medium text-ink",
									children: "Coste de los modelos"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block",
									children: [formatEur(ready ? spent : 0), " este mes. No es un cargo a tu tarjeta."]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-auto rounded-xl bg-mist px-3 py-2 text-sm text-blue",
						children: ["Plan ", planById(ready ? plan : "gratis").name]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:pl-60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between px-4 py-3 md:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "md:hidden" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center gap-3",
						children: [
							ready && files.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Marca activa"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "min-h-11 rounded-xl border border-line bg-card px-2",
									value: activeId,
									onChange: (event) => setActive(event.target.value),
									children: files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: file.id,
										children: file.label
									}, file.id))
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "relative grid size-11 place-items-center rounded-full hover:bg-mist",
								"aria-label": unread ? `${unread} avisos sin leer` : "Avisos",
								onClick: () => {
									setBell(true);
									markRead();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5" }), unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-2 top-2 size-2 rounded-full bg-coral" }) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountChip, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center rounded-full hover:bg-mist md:hidden",
								"aria-label": "Más secciones",
								onClick: () => setMore(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					id: "contenido",
					className: "mx-auto w-full max-w-3xl px-4 pb-28 pt-2 md:px-8 md:pb-16",
					children: [step ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepRail, { step }) : null, ready ? children : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-card md:hidden",
				"aria-label": "Móvil",
				children: [mainNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.to,
					className: cn("flex min-h-14 flex-col items-center justify-center gap-1 text-xs", isCurrent(path, item.to) ? "text-blue" : "text-muted"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
						className: "size-5",
						"aria-hidden": "true"
					}), item.label]
				}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex min-h-14 flex-col items-center justify-center gap-1 text-xs text-muted",
					onClick: () => setMore(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
						className: "size-5",
						"aria-hidden": "true"
					}), "Más"]
				})]
			}),
			more ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-40 bg-blue-deep/50 md:hidden",
				onClick: () => setMore(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 rounded-t-2xl bg-card p-5",
					onClick: (event) => event.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-blue",
							children: "Más"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Cerrar",
							className: "grid size-11 place-items-center",
							onClick: () => setMore(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col",
						children: [
							moreNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								className: "min-h-11 py-2 text-lg",
								onClick: () => setMore(false),
								children: item.label
							}, item.to)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-muted",
								children: "Para el equipo. No hace falta para revisar ni publicar."
							}),
							teamNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								className: "min-h-11 py-2 text-lg text-muted",
								onClick: () => setMore(false),
								children: item.label
							}, item.to))
						]
					})]
				})
			}) : null,
			bell ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-40 flex items-end justify-center bg-blue-deep/50 p-4 sm:items-center",
				onClick: () => setBell(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-[70vh] w-full max-w-md overflow-auto rounded-2xl bg-card p-5",
					onClick: (event) => event.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl text-blue",
								children: "Avisos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Cerrar",
								className: "grid size-11 place-items-center",
								onClick: () => setBell(false),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "En el servicio real también llegarían por correo. Aquí puedes leerlos igual. No hemos enviado ningún email."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-4 space-y-3",
							children: [notices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-sm text-muted",
								children: "Todavía no hay avisos."
							}) : null, notices.map((notice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl bg-paper p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: notice.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: notice.body
								})]
							}, notice.id))]
						})
					]
				})
			}) : null
		]
	});
}
function StepRail({ step }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "mb-6 flex gap-2 text-sm",
		"aria-label": "Método BBB",
		children: [
			"Brief",
			"Banco",
			"Buzón"
		].map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: cn("flex min-h-9 flex-1 items-center justify-center rounded-full", index + 1 === step ? "bg-blue text-paper" : "bg-paper-2 text-muted"),
			"aria-current": index + 1 === step ? "step" : void 0,
			children: [
				index + 1,
				". ",
				label
			]
		}, label))
	});
}
function Skeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-2/3 rounded-full bg-paper-2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-paper-2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 w-40 rounded-full bg-paper-2" })
		]
	});
}
//#endregion
export { useCurrentUser as a, cn as i, Logo as n, useCurrentUserState as o, PublicHeader as r, Frame as t };
