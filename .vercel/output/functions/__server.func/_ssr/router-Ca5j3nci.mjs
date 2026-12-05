import { o as __toESM } from "../_runtime.mjs";
import { l as normalizeAi } from "./catalog-Bk_T8ann.mjs";
import { n as safetyIssues, t as postText } from "./safety-a0zLxAhg.mjs";
import { a as emptyBrand, c as sampleBrand, d as snapshot, i as createMonth, o as fillFromTemplate, s as rerender, u as sectorMeta } from "./engine-2kKwtq_j.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { L as string, N as number, P as object, R as union, j as literal } from "../_libs/@better-auth/core+[...].mjs";
import { n as auth } from "./server-EOvXVuHD.mjs";
import { C as useRouter, Z as require_react, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, w as require_jsx_runtime, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Ca5j3nci.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_MESSAGE = "Ha ocurrido un error inesperado. Recarga la página.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-paper px-6 text-center text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-coral",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl text-blue",
				children: "Algo no ha salido bien"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var PLANS = [
	{
		id: "gratis",
		name: "Muestra",
		monthly: 0,
		approvals: 3,
		brands: 1,
		posts: 20,
		blurb: "Ves el mes entero y puedes aprobar 3 publicaciones. Sin tarjeta."
	},
	{
		id: "basico",
		name: "Básico",
		monthly: 39,
		approvals: 20,
		brands: 1,
		posts: 20,
		blurb: "Un mes: 10 piezas para Instagram y 10 para Facebook. Una marca."
	},
	{
		id: "pro",
		name: "Pro",
		monthly: 79,
		approvals: 40,
		brands: 3,
		posts: 40,
		blurb: "Cuarenta publicaciones, hasta tres marcas y más regeneraciones."
	}
];
function planById(id) {
	return PLANS.find((plan) => plan.id === id) ?? PLANS[0];
}
function withVat(amount) {
	return Math.round(amount * 1.21 * 100) / 100;
}
function formatEuro(amount) {
	return new Intl.NumberFormat("es-ES", {
		style: "currency",
		currency: "EUR"
	}).format(amount);
}
var COUNTED = [
	"aprobado",
	"programado",
	"publicado"
];
function usedApprovals(posts) {
	return posts.filter((post) => COUNTED.includes(post.status)).length;
}
function generationSize(plan) {
	return plan === "pro" ? 40 : 20;
}
var emptyConsents = () => ({
	terms: false,
	privacy: false,
	marketing: false,
	aiTraining: false,
	aiTrainingAt: null,
	privacyAt: null
});
function blankFile(id) {
	return {
		id,
		label: "Mi negocio",
		brand: null,
		posts: [],
		revealed: 0,
		activeBlock: "beneficio",
		focusId: null,
		phase: "empty",
		networks: {
			instagram: false,
			facebook: false,
			at: null
		}
	};
}
function initial() {
	return {
		files: [blankFile("marca-1")],
		activeId: "marca-1",
		plan: "gratis",
		planAt: null,
		consents: emptyConsents(),
		notices: [],
		events: [],
		bornAt: (/* @__PURE__ */ new Date()).toISOString(),
		support: [],
		cloudSavedAt: null,
		ai: normalizeAi(null)
	};
}
function fileOf(state) {
	return state.files.find((file) => file.id === state.activeId) ?? state.files[0];
}
function putFile(state, next) {
	return {
		...state,
		files: state.files.map((file) => file.id === state.activeId ? next : file)
	};
}
function withEvent(state, name, detail, once = false) {
	if (once && state.events.some((event) => event.name === name)) return state;
	return {
		...state,
		events: [...state.events, {
			name,
			at: (/* @__PURE__ */ new Date()).toISOString(),
			detail
		}].slice(-300)
	};
}
function withNotice(state, title, body) {
	const notice = {
		id: crypto.randomUUID(),
		title,
		body,
		at: (/* @__PURE__ */ new Date()).toISOString(),
		read: false
	};
	return {
		...state,
		notices: [notice, ...state.notices].slice(0, 40)
	};
}
function sanitizeBrand(brand) {
	const sector = sectorMeta(brand.sector);
	const services = [...new Set(brand.services.map((item) => item.trim()).filter(Boolean))].slice(0, 8);
	return {
		...brand,
		name: brand.name.trim().slice(0, 80),
		sector: sector.id,
		sectorLabel: sector.label,
		sensitive: sector.sensitive,
		valueProp: brand.valueProp.trim().slice(0, 280),
		services,
		audience: brand.audience.trim().slice(0, 120),
		zone: brand.zone.trim().slice(0, 80),
		cta: brand.cta.trim().slice(0, 140),
		tone: brand.tone || "equilibrado"
	};
}
var useBexia = create()(persist((set, get) => ({
	...initial(),
	track: (name, detail) => set((state) => withEvent(state, name, detail)),
	trackOnce: (name) => set((state) => withEvent(state, name, void 0, true)),
	applyBrand: (brand) => set((state) => {
		const current = fileOf(state);
		const next = sanitizeBrand({
			...brand,
			confirmed: false
		});
		return withEvent(putFile(state, {
			...current,
			brand: next,
			label: next.name || current.label,
			posts: [],
			revealed: 0,
			focusId: null,
			phase: "brand"
		}), "url_ok", next.source);
	}),
	loadSample: () => {
		if (fileOf(get()).posts.some((post) => post.status === "publicado" || post.status === "aprobado")) return false;
		get().applyBrand(sampleBrand());
		set((state) => withEvent(state, "ejemplo", void 0, true));
		return true;
	},
	startManual: (url) => {
		get().applyBrand(emptyBrand(url));
		set((state) => withEvent(state, "manual", void 0, true));
	},
	updateBrand: (patch) => set((state) => {
		const current = fileOf(state);
		if (!current.brand) return state;
		const brand = sanitizeBrand({
			...current.brand,
			...patch,
			confirmed: false
		});
		return putFile(state, {
			...current,
			brand,
			label: brand.name || current.label
		});
	}),
	addService: (service) => set((state) => {
		const current = fileOf(state);
		if (!current.brand) return state;
		const services = [...current.brand.services, service].slice(0, 8);
		return putFile(state, {
			...current,
			brand: sanitizeBrand({
				...current.brand,
				services
			})
		});
	}),
	removeService: (service) => set((state) => {
		const current = fileOf(state);
		if (!current.brand) return state;
		return putFile(state, {
			...current,
			brand: {
				...current.brand,
				services: current.brand.services.filter((item) => item !== service)
			}
		});
	}),
	confirmAndGenerate: (mode) => set((state) => {
		const current = fileOf(state);
		if (!current.brand || current.brand.name.trim().length < 2) return state;
		const brand = sanitizeBrand({
			...current.brand,
			confirmed: true
		});
		const fresh = createMonth(brand, current.id, generationSize(state.plan));
		const previous = new Map(current.posts.map((post) => [post.id, post]));
		const posts = fresh.map((post) => {
			const old = previous.get(post.id);
			if (!old) return post;
			if (old.status === "publicado") return old;
			if (mode === "keep-approved" && (old.status === "aprobado" || old.status === "programado")) return old;
			return post;
		});
		let next = putFile(state, {
			...current,
			brand,
			label: brand.name,
			posts,
			revealed: 1,
			focusId: posts[0]?.id ?? null,
			phase: "generating",
			activeBlock: "beneficio"
		});
		next = withEvent(next, "marca_lista");
		next = withEvent(next, "first_post", void 0, true);
		return withNotice(next, "Primera publicación lista", "Puedes revisarla ya. El resto del mes se está preparando y no se publica solo.");
	}),
	revealOne: () => set((state) => {
		const current = fileOf(state);
		if (current.phase !== "generating") return state;
		if (current.revealed >= current.posts.length) return putFile(state, {
			...current,
			phase: "review"
		});
		const revealed = current.revealed + 1;
		const done = revealed >= current.posts.length;
		let next = putFile(state, {
			...current,
			revealed,
			phase: done ? "review" : "generating"
		});
		if (done) next = withNotice(next, "Mes preparado", "Ya están las publicaciones. Revísalas por bloques: Beneficio, Barrera y Búsqueda.");
		return next;
	}),
	setBlock: (block) => set((state) => {
		const current = fileOf(state);
		const first = current.posts.find((post, index) => index < current.revealed && post.block === block);
		return putFile(state, {
			...current,
			activeBlock: block,
			focusId: first?.id ?? null
		});
	}),
	focusPost: (id) => set((state) => putFile(state, {
		...fileOf(state),
		focusId: id
	})),
	focusNext: () => set((state) => {
		const current = fileOf(state);
		const visible = current.posts.filter((post, index) => index < current.revealed && post.block === current.activeBlock);
		const next = visible[visible.findIndex((post) => post.id === current.focusId) + 1] ?? visible.find((post) => post.status === "borrador") ?? visible[0];
		return putFile(state, {
			...current,
			focusId: next?.id ?? null
		});
	}),
	approve: (id) => {
		const state = get();
		const current = fileOf(state);
		const post = current.posts.find((item) => item.id === id);
		if (!post || !current.brand) return {
			ok: false,
			reason: "No encontramos esa publicación."
		};
		if (post.status !== "borrador" && post.status !== "error") return { ok: true };
		const flags = safetyIssues(postText(post));
		if (flags.length > 0 && !post.riskAccepted) return {
			ok: false,
			reason: flags[0].message
		};
		const allowance = state.plan === "pro" ? 40 : state.plan === "basico" ? 20 : 3;
		if ((post.status === "borrador" || post.status === "error") && usedApprovals(current.posts) >= allowance) return {
			ok: false,
			reason: "Has llegado al límite de tu plan. Puedes ver los precios sin compromiso."
		};
		set((latest) => {
			const file = fileOf(latest);
			const posts = file.posts.map((item) => item.id === id ? {
				...item,
				status: "aprobado",
				error: null
			} : item);
			return withEvent(putFile(latest, {
				...file,
				posts
			}), "first_decision", "aprobar", true);
		});
		return { ok: true };
	},
	savePost: (id, patch) => set((state) => {
		const current = fileOf(state);
		const posts = current.posts.map((post) => {
			if (post.id !== id) return post;
			const next = {
				...post,
				...patch,
				riskAccepted: patch.riskAccepted ?? false
			};
			return next.caption !== post.caption || next.hook !== post.hook ? {
				...next,
				versions: [...post.versions, snapshot(post)].slice(-12)
			} : next;
		});
		return withEvent(putFile(state, {
			...current,
			posts
		}), "first_decision", "editar", true);
	}),
	setPiece: (id, patch) => set((state) => {
		const current = fileOf(state);
		const posts = current.posts.map((post) => {
			if (post.id !== id || post.status === "publicado") return post;
			const touchMedia = patch.media !== void 0 || patch.format !== void 0;
			const asked = patch.channels?.filter((item) => item === "instagram" || item === "facebook");
			const channels = asked && asked.length > 0 ? asked : post.channels;
			const pool = channels && channels.length > 0 ? channels : [post.channel];
			const channel = patch.channel && pool.includes(patch.channel) ? patch.channel : pool.includes(post.channel) ? post.channel : pool[0];
			return {
				...post,
				media: patch.media === void 0 ? post.media : patch.media,
				format: patch.format ?? post.format,
				channels,
				channel,
				status: touchMedia && post.status !== "borrador" ? "borrador" : post.status,
				scheduledAt: touchMedia ? null : post.scheduledAt
			};
		});
		return putFile(state, {
			...current,
			posts
		});
	}),
	revertPost: (id, index) => set((state) => {
		const current = fileOf(state);
		const posts = current.posts.map((post) => {
			if (post.id !== id) return post;
			const version = post.versions[index];
			if (!version || post.status === "publicado") return post;
			return {
				...post,
				hook: version.hook,
				caption: version.caption,
				hashtags: version.hashtags,
				cta: version.cta,
				slides: version.slides,
				riskAccepted: false,
				status: post.status === "programado" ? "aprobado" : post.status,
				scheduledAt: post.status === "programado" ? null : post.scheduledAt
			};
		});
		return putFile(state, {
			...current,
			posts
		});
	}),
	regenerateOne: (id) => set((state) => {
		const current = fileOf(state);
		if (!current.brand) return state;
		const posts = current.posts.map((post) => {
			if (post.id !== id || post.status === "publicado") return post;
			return rerender(current.brand, post);
		});
		return withEvent(putFile(state, {
			...current,
			posts
		}), "regenerate", "una");
	}),
	regenerateBlock: (block, includeApproved) => set((state) => {
		const current = fileOf(state);
		if (!current.brand) return state;
		const posts = current.posts.map((post) => {
			if (post.block !== block || post.status === "publicado") return post;
			if (!includeApproved && post.status !== "borrador" && post.status !== "error") return post;
			return rerender(current.brand, post);
		});
		return withEvent(putFile(state, {
			...current,
			posts,
			activeBlock: block
		}), "regenerate", block);
	}),
	extendMonth: () => set((state) => {
		const current = fileOf(state);
		if (state.plan !== "pro" || !current.brand || current.posts.length >= 40) return state;
		const extra = createMonth(current.brand, current.id, 40).slice(current.posts.length);
		const posts = [...current.posts, ...extra];
		return putFile(state, {
			...current,
			posts,
			revealed: current.posts.length + 1,
			phase: "generating"
		});
	}),
	schedule: (id, iso) => {
		const current = fileOf(get());
		const post = current.posts.find((item) => item.id === id);
		if (!post) return {
			ok: false,
			reason: "No encontramos esa publicación."
		};
		if (post.status !== "aprobado" && post.status !== "programado") return {
			ok: false,
			reason: "Aprueba el texto antes de elegir hora."
		};
		if (!(post.channel === "instagram" ? current.networks.instagram : current.networks.facebook)) return {
			ok: false,
			reason: "Conecta esa red antes de programar. No pedimos acceso hasta que hayas aprobado algo."
		};
		if (Number.isNaN(new Date(iso).getTime()) || new Date(iso).getTime() < Date.now() + 6e4) return {
			ok: false,
			reason: "Elige una hora futura, al menos un minuto por delante."
		};
		set((latest) => {
			const file = fileOf(latest);
			const posts = file.posts.map((item) => item.id === id ? {
				...item,
				status: "programado",
				scheduledAt: iso,
				error: null
			} : item);
			return withNotice(withEvent(putFile(latest, {
				...file,
				posts
			}), "programada"), "Publicación programada", "Queda en el buzón. No sale sola en esta demostración: tú confirmas el envío.");
		});
		return { ok: true };
	},
	publish: (id, fail) => {
		const current = fileOf(get());
		const post = current.posts.find((item) => item.id === id);
		if (!post) return {
			ok: false,
			reason: "No encontramos esa publicación."
		};
		if (post.status !== "aprobado" && post.status !== "programado" && post.status !== "error") return {
			ok: false,
			reason: "Solo se publica lo que ya está aprobado."
		};
		if (!(post.channel === "instagram" ? current.networks.instagram : current.networks.facebook)) return {
			ok: false,
			reason: "Falta conectar la red de esta publicación."
		};
		if (fail) {
			set((latest) => {
				const file = fileOf(latest);
				const posts = file.posts.map((item) => item.id === id ? {
					...item,
					status: "error",
					error: "La red no ha aceptado el envío. Tu texto sigue guardado."
				} : item);
				return withNotice(withEvent(putFile(latest, {
					...file,
					posts
				}), "error_publicacion"), "No se ha publicado", "Puedes reintentar desde el buzón. Nada ha salido a la red.");
			});
			return {
				ok: false,
				reason: "La red no ha aceptado el envío. Tu texto sigue guardado."
			};
		}
		set((latest) => {
			const file = fileOf(latest);
			const posts = file.posts.map((item) => item.id === id ? {
				...item,
				status: "publicado",
				publishedAt: (/* @__PURE__ */ new Date()).toISOString(),
				error: null
			} : item);
			return withNotice(withEvent(putFile(latest, {
				...file,
				posts
			}), "publicada"), "Marcada como publicada", "En esta demostración no sale a Instagram ni a Facebook. Queda registrada en tu panel.");
		});
		return { ok: true };
	},
	retry: (id) => set((state) => {
		const current = fileOf(state);
		const posts = current.posts.map((post) => post.id === id && post.status === "error" ? {
			...post,
			status: "aprobado",
			error: null
		} : post);
		return putFile(state, {
			...current,
			posts
		});
	}),
	connect: (channel) => {
		if (!fileOf(get()).posts.some((post) => post.status !== "borrador")) return {
			ok: false,
			reason: "Aprueba al menos una publicación antes de conectar las redes."
		};
		set((state) => {
			const file = fileOf(state);
			const networks = {
				...file.networks,
				[channel]: true,
				at: (/* @__PURE__ */ new Date()).toISOString()
			};
			return withEvent(putFile(state, {
				...file,
				networks
			}), "red_conectada", channel);
		});
		return { ok: true };
	},
	disconnect: (channel) => set((state) => {
		const file = fileOf(state);
		return putFile(state, {
			...file,
			networks: {
				...file.networks,
				[channel]: false
			}
		});
	}),
	setPlan: (plan) => set((state) => withEvent({
		...state,
		plan,
		planAt: (/* @__PURE__ */ new Date()).toISOString()
	}, "plan_activado", plan)),
	setConsent: (patch) => set((state) => {
		const consents = {
			...state.consents,
			...patch
		};
		if (patch.privacy) consents.privacyAt = (/* @__PURE__ */ new Date()).toISOString();
		if (patch.aiTraining === true) consents.aiTrainingAt = (/* @__PURE__ */ new Date()).toISOString();
		if (patch.aiTraining === false) consents.aiTrainingAt = null;
		return {
			...state,
			consents
		};
	}),
	addSupport: (message, email) => set((state) => ({
		...state,
		support: [...state.support, {
			at: (/* @__PURE__ */ new Date()).toISOString(),
			message: message.slice(0, 1e3),
			email: email.slice(0, 120)
		}].slice(-20)
	})),
	markNoticesRead: () => set((state) => ({
		...state,
		notices: state.notices.map((notice) => ({
			...notice,
			read: true
		}))
	})),
	addBrand: () => {
		const state = get();
		if (state.plan !== "pro") return {
			ok: false,
			reason: "El plan Pro permite hasta tres marcas."
		};
		if (state.files.length >= 3) return {
			ok: false,
			reason: "Ya tienes tres marcas."
		};
		const id = `marca-${state.files.length + 1}`;
		set({
			...state,
			activeId: id,
			files: [...state.files, blankFile(id)]
		});
		return { ok: true };
	},
	setActive: (id) => set((state) => state.files.some((file) => file.id === id) ? {
		...state,
		activeId: id
	} : state),
	markCloudSaved: (at) => set({ cloudSavedAt: at }),
	replaceFromCloud: (payload) => set((state) => ({
		...state,
		files: payload.files?.length ? payload.files : state.files,
		activeId: payload.activeId || state.activeId,
		plan: payload.plan || state.plan,
		planAt: payload.planAt,
		consents: payload.consents || state.consents,
		events: payload.events || [],
		bornAt: payload.bornAt || state.bornAt,
		support: payload.support || [],
		notices: payload.notices || [],
		cloudSavedAt: (/* @__PURE__ */ new Date()).toISOString()
	})),
	wipe: () => set((state) => ({
		...initial(),
		ai: normalizeAi(state.ai),
		events: [{
			name: "datos_borrados",
			at: (/* @__PURE__ */ new Date()).toISOString()
		}]
	})),
	cloudPayload: () => {
		const state = get();
		return {
			files: state.files,
			activeId: state.activeId,
			plan: state.plan,
			planAt: state.planAt,
			consents: state.consents,
			events: state.events,
			bornAt: state.bornAt,
			support: state.support,
			notices: state.notices
		};
	},
	setAi: (patch) => set((state) => {
		const current = normalizeAi(state.ai);
		return {
			...state,
			ai: normalizeAi({
				...current,
				...patch,
				enabled: patch.enabled ? {
					...current.enabled,
					...patch.enabled
				} : current.enabled,
				defaults: patch.defaults ? {
					...current.defaults,
					...patch.defaults
				} : current.defaults,
				order: patch.order ?? current.order,
				ledger: patch.ledger === void 0 ? current.ledger : patch.ledger
			})
		};
	}),
	applyTemplate: (id, templateId) => set((state) => {
		const current = fileOf(state);
		if (!current.brand) return state;
		let hits = 0;
		const posts = current.posts.map((post) => {
			if (post.id !== id || post.status === "publicado") return post;
			hits += 1;
			return fillFromTemplate(current.brand, post, templateId);
		});
		const ai = normalizeAi(state.ai);
		return putFile({
			...state,
			ai: {
				...ai,
				templateHits: ai.templateHits + hits
			}
		}, {
			...current,
			posts
		});
	}),
	applyModelText: (id, draft) => set((state) => {
		const current = fileOf(state);
		const posts = current.posts.map((post) => {
			if (post.id !== id || post.status === "publicado") return post;
			const slides = post.format === "imagen" ? [] : [
				draft.hook,
				draft.caption.split("\n")[0] ?? draft.hook,
				draft.cta
			].filter(Boolean).slice(0, post.format === "reel" ? 3 : 4);
			return {
				...post,
				hook: draft.hook,
				caption: draft.caption,
				cta: draft.cta,
				slides,
				origin: "modelo",
				modelId: draft.modelId,
				status: "borrador",
				scheduledAt: null,
				error: null,
				riskAccepted: false,
				versions: [...post.versions, snapshot(post)].slice(-12)
			};
		});
		return withEvent(putFile(state, {
			...current,
			posts
		}), "regenerate", "modelo");
	})
}), {
	name: "bexia-v1",
	skipHydration: true
}));
function useHydrated() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const unsub = useBexia.persist.onFinishHydration(() => {
			if (alive) setReady(true);
		});
		useBexia.persist.rehydrate();
		if (useBexia.persist.hasHydrated()) setReady(true);
		return () => {
			alive = false;
			unsub();
		};
	}, []);
	return ready;
}
function GenerationRunner() {
	const ready = useHydrated();
	const phase = useBexia((state) => state.files.find((file) => file.id === state.activeId)?.phase);
	(0, import_react.useEffect)(() => {
		if (!ready || phase !== "generating") return;
		const timer = window.setInterval(() => {
			const state = useBexia.getState();
			const file = state.files.find((item) => item.id === state.activeId);
			if (!file || file.phase !== "generating") return;
			state.revealOne();
		}, 420);
		return () => window.clearInterval(timer);
	}, [ready, phase]);
	return null;
}
var styles_default = "/assets/styles-CT4wH39T.css";
var APP_NAME = "BexIA";
var Route$17 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Pega la web de tu negocio y revisa 20 borradores al mes para Instagram y Facebook. En la muestra apruebas 3, sin tarjeta. Nada se publica sin tu aprobación."
			},
			{
				name: "theme-color",
				content: "#0E3A5B"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Outfit:wght@400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "es",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GenerationRunner, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$15 = () => import("./routes-CZ_PWLHQ.mjs");
var Route$16 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./administracion-CyUtViiO.mjs");
var Route$15 = createFileRoute("/administracion")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./asexia-3oMzYTat.mjs");
var Route$14 = createFileRoute("/asexia")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./ayuda-BWXx-qeD.mjs");
var Route$13 = createFileRoute("/ayuda")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./banco-Day38vCk.mjs");
var Route$12 = createFileRoute("/banco")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./brief-Ba83oYpy.mjs");
var Route$11 = createFileRoute("/brief")({
	validateSearch: (search) => {
		return search.demo === true || search.demo === "true" || search.demo === "1" || search.demo === 1 ? { demo: true } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./buzon-4_3ZDqAV.mjs");
var Route$10 = createFileRoute("/buzon")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./cuenta-BEg69mP3.mjs");
var Route$9 = createFileRoute("/cuenta")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./ejemplo-CNjUSBn6.mjs");
var Route$8 = createFileRoute("/ejemplo")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./login-DytneJGy.mjs");
var Route$7 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./mapa-DncvrlqL.mjs");
var Route$6 = createFileRoute("/mapa")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./marca-DIW1yuro.mjs");
var Route$5 = createFileRoute("/marca")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./planes-C1iacjGa.mjs");
var Route$4 = createFileRoute("/planes")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./privacidad-QQmDg0fR.mjs");
var Route$3 = createFileRoute("/privacidad")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./redes-_YhuEjdH.mjs");
var Route$2 = createFileRoute("/redes")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./banco._postId-Bc7srpbj.mjs");
var Route$1 = createFileRoute("/banco/$postId")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var IndexRoute = Route$16.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$17
});
var AdministracionRoute = Route$15.update({
	id: "/administracion",
	path: "/administracion",
	getParentRoute: () => Route$17
});
var AsexiaRoute = Route$14.update({
	id: "/asexia",
	path: "/asexia",
	getParentRoute: () => Route$17
});
var AyudaRoute = Route$13.update({
	id: "/ayuda",
	path: "/ayuda",
	getParentRoute: () => Route$17
});
var BancoRoute = Route$12.update({
	id: "/banco",
	path: "/banco",
	getParentRoute: () => Route$17
});
var BriefRoute = Route$11.update({
	id: "/brief",
	path: "/brief",
	getParentRoute: () => Route$17
});
var BuzonRoute = Route$10.update({
	id: "/buzon",
	path: "/buzon",
	getParentRoute: () => Route$17
});
var CuentaRoute = Route$9.update({
	id: "/cuenta",
	path: "/cuenta",
	getParentRoute: () => Route$17
});
var EjemploRoute = Route$8.update({
	id: "/ejemplo",
	path: "/ejemplo",
	getParentRoute: () => Route$17
});
var LoginRoute = Route$7.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$17
});
var MapaRoute = Route$6.update({
	id: "/mapa",
	path: "/mapa",
	getParentRoute: () => Route$17
});
var MarcaRoute = Route$5.update({
	id: "/marca",
	path: "/marca",
	getParentRoute: () => Route$17
});
var PlanesRoute = Route$4.update({
	id: "/planes",
	path: "/planes",
	getParentRoute: () => Route$17
});
var PrivacidadRoute = Route$3.update({
	id: "/privacidad",
	path: "/privacidad",
	getParentRoute: () => Route$17
});
var RedesRoute = Route$2.update({
	id: "/redes",
	path: "/redes",
	getParentRoute: () => Route$17
});
var BancoPostIdRoute = Route$1.update({
	id: "/$postId",
	path: "/$postId",
	getParentRoute: () => BancoRoute
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$17
});
var BancoRouteChildren = { BancoPostIdRoute };
var rootRouteChildren = {
	IndexRoute,
	AdministracionRoute,
	AsexiaRoute,
	AyudaRoute,
	BancoRoute: BancoRoute._addFileChildren(BancoRouteChildren),
	BriefRoute,
	BuzonRoute,
	CuentaRoute,
	EjemploRoute,
	LoginRoute,
	MapaRoute,
	MarcaRoute,
	PlanesRoute,
	PrivacidadRoute,
	RedesRoute,
	ApiAuthSplatRoute
};
var routeTree = Route$17._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		scrollRestoration: true
	});
}
//#endregion
export { useHydrated as a, planById as c, useBexia as i, usedApprovals as l, Route$1 as n, PLANS as o, Route$11 as r, formatEuro as s, router_exports as t, withVat as u };
