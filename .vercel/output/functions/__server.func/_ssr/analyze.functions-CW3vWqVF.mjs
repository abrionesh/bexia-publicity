import { u as sectorMeta } from "./engine-Bp3vd1i_.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analyze.functions-CW3vWqVF.js
var CITIES = [
	"Madrid",
	"Barcelona",
	"Valencia",
	"Sevilla",
	"Zaragoza",
	"Málaga",
	"Malaga",
	"Murcia",
	"Palma",
	"Bilbao",
	"Alicante",
	"Córdoba",
	"Cordoba",
	"Valladolid",
	"Vigo",
	"Gijón",
	"Gijon",
	"Vitoria",
	"Granada",
	"Elche",
	"Oviedo",
	"Badalona",
	"Cartagena",
	"Terrassa",
	"Jerez",
	"Sabadell",
	"Santa Cruz de Tenerife",
	"Pamplona",
	"Almería",
	"Almeria",
	"San Sebastián",
	"Donostia",
	"Burgos",
	"Santander",
	"Castellón",
	"Logroño",
	"Toledo",
	"Salamanca",
	"Huelva",
	"León",
	"Cádiz",
	"Cadiz",
	"Tarragona",
	"Lleida",
	"Girona",
	"Santiago",
	"Ourense",
	"Lugo",
	"Ceuta",
	"Melilla"
];
var NAV = /^(inicio|home|contacto|blog|aviso legal|privacidad|cookies|equipo|sobre nosotros|menú|menu|tienda|carrito|login|entrar)$/i;
function decode(value) {
	return value.replace(/&nbsp;/gi, " ").replace(/&/gi, "&").replace(/"/gi, "\"").replace(/&#39;|'/gi, "'").replace(/</gi, "<").replace(/>/gi, ">").replace(/&#(\d+);/g, (_, num) => {
		const code = Number(num);
		return code > 31 && code < 65535 ? String.fromCodePoint(code) : " ";
	}).replace(/\s+/g, " ").trim();
}
function stripTags(value) {
	return decode(value.replace(/<[^>]+>/g, " "));
}
function meta(html, key) {
	const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const first = new RegExp(`<meta[^>]+(?:name|property)=["']${escaped}["'][^>]*content=["']([^"']+)["'][^>]*>`, "i");
	const second = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*(?:name|property)=["']${escaped}["'][^>]*>`, "i");
	return decode(html.match(first)?.[1] || html.match(second)?.[1] || "");
}
function withoutSideStories(html) {
	return html.replace(/<article\b[^>]*class=["'][^"']*(?:sector-card|case-card)[^"']*["'][^>]*>[\s\S]*?<\/article>/gi, " ");
}
function serviceHeading(value) {
	const text = value.replace(/\s+/g, " ").trim();
	if (text.length < 3 || text.length > 48) return false;
	if (/[.!?…«»"]/.test(text)) return false;
	const words = text.split(" ");
	if (words.length > 5) return false;
	if (/,\s*(sin|con|más|mejor|menos)\b/i.test(text)) return false;
	if (/\b(regalo|gratis|gratuito|dr\.?|centro médico)\b/i.test(text)) return false;
	if (words.length === 1 && /mos$/i.test(words[0] ?? "")) return false;
	return true;
}
function visibleText(html) {
	return stripTags(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")).slice(0, 8e3);
}
function sameHost(href, base) {
	try {
		const url = new URL(href, base);
		if (url.protocol !== "https:") return null;
		if (url.hostname !== new URL(base).hostname) return null;
		return url.toString();
	} catch {
		return null;
	}
}
function parseBusinessPage(html, pageUrl) {
	const host = new URL(pageUrl).hostname.replace(/^www\./, "");
	const lang = html.match(/<html[^>]*lang=["']([^"']+)["']/i)?.[1]?.toLowerCase() ?? "";
	const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
	const siteName = meta(html, "og:site_name");
	const description = meta(html, "description") || meta(html, "og:description");
	const theme = meta(html, "theme-color");
	const text = visibleText(html);
	const lowered = ` ${text.toLowerCase()} `;
	const spanishHits = [
		" de ",
		" la ",
		" que ",
		" en ",
		" los ",
		" para ",
		" con ",
		" una "
	].filter((word) => lowered.includes(word)).length;
	const language = lang.startsWith("es") || spanishHits >= 4 ? "es" : lang.slice(0, 5) || "desconocido";
	const headings = [...withoutSideStories(html).matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map((match) => stripTags(match[1] ?? "")).filter((heading) => heading.length >= 3 && heading.length <= 80 && !NAV.test(heading));
	const services = [...new Set(headings.filter(serviceHeading))].slice(0, 6);
	const sectorGuess = guessSector(`${title} ${description} ${text.slice(0, 1500)}`);
	const sector = sectorMeta(sectorGuess);
	const safeDescription = description.length >= 40 && description.length <= 220 && !/cookie|privacidad|javascript|habilita/i.test(description) ? description : "";
	const city = CITIES.find((name) => new RegExp(`\\b${name}\\b`, "i").test(text));
	const audienceMatch = `${description} ${text}`.match(/para (familias|empresas|particulares|profesionales|vecinos|pymes|autónomos|autonomos)/i);
	const cta = detectCta(text);
	const iconHref = html.match(/<link[^>]+rel=["'][^"']*apple-touch-icon[^"']*["'][^>]*href=["']([^"']+)["']/i)?.[1] || html.match(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["'][^"']*apple-touch-icon[^"']*["']/i)?.[1] || html.match(/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]*href=["']([^"']+)["']/i)?.[1] || "";
	const name = (siteName || title.split(/[|\-–—]/)[0] || host).trim().slice(0, 80);
	const gaps = [];
	if (!safeDescription) gaps.push("Propuesta de valor");
	if (services.length === 0) gaps.push("Servicios");
	if (!audienceMatch) gaps.push("Público");
	if (!city) gaps.push("Zona");
	if (!cta) gaps.push("Llamada a la acción");
	if (text.length < 400) gaps.push("La página tiene poco texto público");
	const quotes = [safeDescription, ...headings.slice(0, 2)].filter(Boolean).map((quote) => quote.slice(0, 180));
	return {
		url: pageUrl,
		source: "web",
		language,
		languageNote: language.startsWith("es") ? "" : "La página no parece estar en español. Los textos se redactarán en español de España solo con lo que confirmes.",
		name,
		sector: sector.id,
		sectorLabel: sector.label,
		sensitive: sector.sensitive,
		valueProp: safeDescription,
		services,
		audience: audienceMatch?.[1]?.toLowerCase() ?? "",
		tone: "equilibrado",
		zone: city ?? "",
		cta: cta ?? "",
		quotes,
		gaps,
		logoUrl: iconHref ? sameHost(iconHref, pageUrl) : null,
		accent: /^#[0-9a-fA-F]{6}$/.test(theme) ? theme : null,
		confirmed: false
	};
}
function guessSector(text) {
	const sample = text.toLowerCase();
	for (const row of [
		{
			id: "clinica",
			words: [
				"clínica",
				"clinica",
				"dental",
				"fisioterapia",
				"psicolog",
				"odont",
				"veterinar",
				"médic",
				"medic"
			]
		},
		{
			id: "academia",
			words: [
				"academia",
				"curso",
				"clases",
				"escuela",
				"formación",
				"formacion",
				"idioma"
			]
		},
		{
			id: "restaurante",
			words: [
				"restaurante",
				"carta",
				"menú",
				"menu",
				"cafetería",
				"cafeteria",
				"panadería",
				"panaderia",
				"obrador"
			]
		},
		{
			id: "artesania",
			words: [
				"artesanía",
				"artesania",
				"cerámica",
				"ceramica",
				"hecho a mano"
			]
		},
		{
			id: "consultoria",
			words: [
				"consultor",
				"asesor",
				"abogad",
				"gestoría",
				"gestoria",
				"despacho"
			]
		},
		{
			id: "tienda",
			words: [
				"tienda",
				"boutique",
				"catálogo",
				"catalogo",
				"envío",
				"envio"
			]
		}
	]) if (row.words.some((word) => sample.includes(word))) return row.id;
	if (sample.includes("servicio")) return "servicios";
	return "otro";
}
function detectCta(text) {
	return [
		{
			re: /reservar un diagn[oó]stico|reservar diagn[oó]stico/i,
			label: "Reservar un diagnóstico"
		},
		{
			re: /diagn[oó]stico gratuito/i,
			label: "Pedir el diagnóstico"
		},
		{
			re: /pide(?:r)? cita/i,
			label: "Pedir cita"
		},
		{
			re: /reservar una sesi[oó]n|reservar sesi[oó]n/i,
			label: "Reservar una sesión"
		},
		{
			re: /solicitar(?: una)? propuesta/i,
			label: "Solicitar una propuesta"
		},
		{
			re: /whatsapp/i,
			label: "Escribir por WhatsApp"
		},
		{
			re: /ll[aá]manos/i,
			label: "Llamar al negocio"
		},
		{
			re: /haz tu pedido|hacer un pedido|compra(?:r)? ahora/i,
			label: "Hacer un pedido"
		},
		{
			re: /contacta|formulario de contacto|escr[ií]benos/i,
			label: "Contactar"
		},
		{
			re: /\breservar\b/i,
			label: "Reservar"
		}
	].find((rule) => rule.re.test(text))?.label ?? "";
}
function isBlockedIp(address) {
	const ip = address.toLowerCase();
	if (ip === "::1" || ip === "0.0.0.0") return true;
	if (ip.startsWith("fe80:") || ip.startsWith("fc") || ip.startsWith("fd")) return true;
	const match = ip.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
	if (!match) return false;
	const a = Number(match[1]);
	const b = Number(match[2]);
	if (a === 10 || a === 127 || a === 0) return true;
	if (a === 169 && b === 254) return true;
	if (a === 172 && b >= 16 && b <= 31) return true;
	if (a === 192 && b === 168) return true;
	if (a === 100 && b >= 64 && b <= 127) return true;
	return false;
}
async function assertPublic(url) {
	if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Solo aceptamos direcciones http o https.");
	if (url.username || url.password) throw new Error("La dirección no puede llevar usuario ni contraseña.");
	if (url.port && url.port !== "80" && url.port !== "443") throw new Error("Usa la dirección pública del negocio, sin puertos internos.");
	const host = url.hostname.toLowerCase();
	if (!host.includes(".") || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) throw new Error("Esa dirección no parece una web pública.");
	const { lookup } = await import("node:dns/promises");
	const records = await lookup(host, { all: true });
	if (records.length === 0 || records.some((record) => isBlockedIp(record.address))) throw new Error("No leemos direcciones internas o privadas.");
}
async function readLimited(response, max) {
	const reader = response.body?.getReader();
	if (!reader) return "";
	const decoder = new TextDecoder();
	let size = 0;
	let out = "";
	while (size < max) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		out += decoder.decode(value, { stream: true });
		if (size >= max) {
			await reader.cancel();
			break;
		}
	}
	return out;
}
var analyzeUrl_createServerFn_handler = createServerRpc({
	id: "6106156c48806e7ffc0cd6e14bc3e673f2ff34ac1721e1125c34b51ecc102f84",
	name: "analyzeUrl",
	filename: "src/lib/bexia/analyze.functions.ts"
}, (opts) => analyzeUrl.__executeServer(opts));
var analyzeUrl = createServerFn({ method: "POST" }).validator((data) => {
	if (!data || typeof data.url !== "string" || data.url.length > 300) throw new Error("Pega una dirección completa, por ejemplo https://tunegocio.es");
	return { url: data.url.trim() };
}).handler(analyzeUrl_createServerFn_handler, async ({ data }) => {
	let current;
	try {
		current = new URL(data.url);
	} catch {
		return {
			ok: false,
			message: "Esa dirección no es válida. Revisa que lleve el dominio, por ejemplo tunegocio.es."
		};
	}
	try {
		for (let hop = 0; hop < 3; hop += 1) {
			await assertPublic(current);
			const response = await fetch(current, {
				redirect: "manual",
				signal: AbortSignal.timeout(8e3),
				headers: {
					Accept: "text/html,application/xhtml+xml",
					"User-Agent": "BexIA/0.1 (lectura pedida por el dueno del negocio)"
				}
			});
			if (response.status >= 300 && response.status < 400) {
				const location = response.headers.get("location");
				if (!location) return {
					ok: false,
					message: "La web redirige sin decir a dónde. Prueba con la dirección final."
				};
				current = new URL(location, current);
				continue;
			}
			if (!response.ok) return {
				ok: false,
				message: `La web ha respondido ${response.status}. Puede estar caída. Prueba de nuevo o rellena el resumen a mano.`
			};
			const type = response.headers.get("content-type") ?? "";
			if (!type.includes("html") && !type.includes("text/plain") && type !== "") return {
				ok: false,
				message: "Esa dirección no parece una página web. Pega la home del negocio."
			};
			const html = await readLimited(response, 4e5);
			if (html.trim().length < 40) return {
				ok: false,
				message: "La página ha llegado casi vacía. Rellena el resumen a mano."
			};
			return {
				ok: true,
				brand: parseBusinessPage(html, current.toString())
			};
		}
		return {
			ok: false,
			message: "La web da demasiadas vueltas. Pega la dirección final o rellena el resumen a mano."
		};
	} catch (error) {
		const message = error instanceof Error ? error.message : "";
		if (/abort|timeout/i.test(message)) return {
			ok: false,
			message: "La web ha tardado demasiado. Prueba otra vez o rellena el resumen a mano."
		};
		if (message) return {
			ok: false,
			message
		};
		return {
			ok: false,
			message: "No hemos podido leer esa web. Prueba de nuevo o rellena el resumen a mano."
		};
	}
});
//#endregion
export { analyzeUrl_createServerFn_handler };
