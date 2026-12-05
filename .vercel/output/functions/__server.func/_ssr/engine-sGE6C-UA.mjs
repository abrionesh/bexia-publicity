import { n as safetyIssues } from "./safety-fRPQ9oia.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/engine-sGE6C-UA.js
var TONES = [
	{
		id: "cercano",
		label: "Cercano"
	},
	{
		id: "profesional",
		label: "Profesional"
	},
	{
		id: "equilibrado",
		label: "Cercano y profesional"
	},
	{
		id: "sobrio",
		label: "Sobrio"
	},
	{
		id: "alegre",
		label: "Alegre"
	}
];
var SECTORS = [
	{
		id: "clinica",
		label: "Clínica o centro de salud",
		sensitive: true
	},
	{
		id: "academia",
		label: "Academia o formación",
		sensitive: false
	},
	{
		id: "restaurante",
		label: "Restaurante, bar u obrador",
		sensitive: false
	},
	{
		id: "tienda",
		label: "Tienda o comercio",
		sensitive: false
	},
	{
		id: "consultoria",
		label: "Consultoría o servicios profesionales",
		sensitive: true
	},
	{
		id: "artesania",
		label: "Artesanía o taller",
		sensitive: false
	},
	{
		id: "servicios",
		label: "Servicios",
		sensitive: false
	},
	{
		id: "otro",
		label: "Otro",
		sensitive: false
	}
];
var SECTOR_TAG = {
	clinica: "salud",
	academia: "formacion",
	restaurante: "hosteleria",
	tienda: "comercio",
	consultoria: "serviciosprofesionales",
	artesania: "artesania",
	servicios: "servicios",
	otro: "negociolocal"
};
function sectorMeta(id) {
	return SECTORS.find((sector) => sector.id === id) ?? SECTORS[SECTORS.length - 1];
}
var TEMPLATES = [
	{
		id: "ben-servicio",
		block: "beneficio",
		angle: 0,
		name: "El servicio, primero",
		line: "Dice el servicio y el nombre. Sin adorno."
	},
	{
		id: "ben-pedir",
		block: "beneficio",
		angle: 1,
		name: "Qué puedes pedirnos",
		line: "Lo que se puede pedir, con la propuesta confirmada."
	},
	{
		id: "ben-buscar",
		block: "beneficio",
		angle: 2,
		name: "Si nos buscas",
		line: "Para quien llega buscando ese servicio."
	},
	{
		id: "bar-antes",
		block: "barrera",
		angle: 0,
		name: "Antes de decidir",
		line: "Deja claro que no inventamos precios ni opiniones."
	},
	{
		id: "bar-no",
		block: "barrera",
		angle: 1,
		name: "Lo que no verás aquí",
		line: "Sin reseñas inventadas ni promesas de resultados."
	},
	{
		id: "bar-encaja",
		block: "barrera",
		angle: 2,
		name: "¿Encaja contigo?",
		line: "Invita a comprobar si el servicio encaja."
	},
	{
		id: "bus-cuando",
		block: "busqueda",
		angle: 0,
		name: "Cuando quieras",
		line: "El siguiente paso es tu llamada a la acción."
	},
	{
		id: "bus-paso",
		block: "busqueda",
		angle: 1,
		name: "El siguiente paso",
		line: "Una frase y la acción, sin rodeos."
	},
	{
		id: "bus-leemos",
		block: "busqueda",
		angle: 2,
		name: "Te leemos",
		line: "Pregunta por el servicio y no pide una compra."
	}
];
function templateFor(block, angle) {
	const list = TEMPLATES.filter((item) => item.block === block);
	return list[Math.abs(angle) % list.length] ?? TEMPLATES[0];
}
function templateById(id, block) {
	return TEMPLATES.find((item) => item.id === id && item.block === block) ?? templateFor(block, 0);
}
function sampleBrand() {
	return {
		url: "https://ejemplo.bexia.es/obrador-la-miga",
		source: "ejemplo",
		language: "es",
		languageNote: "",
		name: "Obrador La Miga",
		sector: "restaurante",
		sectorLabel: "Restaurante, bar u obrador",
		sensitive: false,
		valueProp: "Pan de masa madre y bollería de obrador, horneado cada mañana.",
		services: [
			"Pan de masa madre",
			"Bollería del día",
			"Encargos para celebraciones"
		],
		audience: "vecinos que quieren pan del día",
		tone: "equilibrado",
		zone: "Lavapiés, Madrid",
		cta: "Pasar por el obrador o escribir para encargos",
		quotes: ["Ejemplo de demostración. Este negocio no existe."],
		gaps: [],
		logoUrl: null,
		accent: null,
		confirmed: false
	};
}
function emptyBrand(url) {
	let host = url;
	try {
		host = new URL(url).hostname.replace(/^www\./, "");
	} catch {}
	return {
		url,
		source: "manual",
		language: "es",
		languageNote: "",
		name: host,
		sector: "otro",
		sectorLabel: "Otro",
		sensitive: false,
		valueProp: "",
		services: [],
		audience: "",
		tone: "equilibrado",
		zone: "",
		cta: "",
		quotes: [],
		gaps: [
			"Propuesta de valor",
			"Servicios",
			"Público",
			"Zona",
			"Llamada a la acción"
		],
		logoUrl: null,
		accent: null,
		confirmed: false
	};
}
function cleanLine(value) {
	return value.replace(/\s+/g, " ").trim();
}
function usable(text) {
	const value = cleanLine(text);
	if (!value) return "";
	if (safetyIssues(value).length > 0) return "";
	return value;
}
function closer(tone, angle) {
	if (angle % 2 === 1) return "";
	if (tone === "sobrio") return "";
	if (tone === "profesional") return "Quedamos a tu disposición.";
	if (tone === "alegre") return "Cuando quieras, nos escribes.";
	if (tone === "cercano") return "Si te encaja, hablamos.";
	return "Si te encaja, te lo contamos con calma.";
}
function disclaimer(brand) {
	if (brand.sector === "clinica") return "Información general del negocio. No sustituye una valoración profesional.";
	if (brand.sector === "consultoria") return "Información general. No es asesoramiento personalizado ni una recomendación financiera o legal.";
	return "";
}
function join(parts) {
	return parts.map((part) => part.trim()).filter(Boolean).join("\n\n");
}
function slugTag(value) {
	const clean = value.normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-zA-Z0-9]+/g, "");
	if (clean.length < 3 || clean.length > 28) return "";
	return clean;
}
function hashtags(brand, channel) {
	const zone = brand.zone.split(",")[0] ?? "";
	const tags = [
		slugTag(brand.name),
		SECTOR_TAG[brand.sector] ?? "negociolocal",
		slugTag(zone),
		"negociolocal"
	];
	return [...new Set(tags.map((tag) => tag.toLowerCase()))].filter(Boolean).slice(0, channel === "instagram" ? 5 : 2);
}
function compose(brand, seed) {
	const service = brand.services.length ? brand.services[Math.abs(seed.serviceIndex) % brand.services.length] : "";
	const name = cleanLine(brand.name) || "Tu negocio";
	const value = usable(brand.valueProp);
	const audience = usable(brand.audience);
	const zone = usable(brand.zone);
	const cta = usable(brand.cta) || `Contactar con ${name}`;
	const angle = Math.abs(seed.angle) % 3;
	const where = zone ? ` en ${zone}` : "";
	const forWhom = audience ? `Para ${audience}.` : "";
	const serviceLine = service ? service : "lo que hacemos";
	let hook = name;
	let paragraphs = [];
	let slides = [];
	if (seed.block === "beneficio") {
		if (angle === 0) {
			hook = service || name;
			paragraphs = [
				service ? `${service}, en ${name}.` : `${name}.`,
				value,
				forWhom,
				zone ? `Estamos en ${zone}.` : "",
				cta
			];
		} else if (angle === 1) {
			hook = "Qué puedes pedirnos";
			paragraphs = [
				`En ${name} puedes pedir ${serviceLine}.`,
				value,
				forWhom,
				zone ? `La zona es ${zone}.` : "",
				cta
			];
		} else {
			hook = name;
			paragraphs = [
				`Si nos buscas, esto es lo que hacemos: ${serviceLine}.`,
				value,
				[forWhom, zone ? `Trabajamos en ${zone}.` : ""].filter(Boolean).join(" "),
				cta
			];
		}
		slides = [
			hook,
			service || value || name,
			zone || audience || name,
			cta
		].filter(Boolean).slice(0, 4);
	} else if (seed.block === "barrera") {
		if (angle === 0) {
			hook = "Antes de decidir";
			paragraphs = [
				`No vamos a inventar precios, plazos ni opiniones sobre ${serviceLine}.`,
				value ? `Lo que sí podemos decir: ${value}` : `Lo que sí está escrito es lo que hace ${name}.`,
				"Si falta un dato, lo preguntamos antes de dar nada por hecho.",
				cta
			];
		} else if (angle === 1) {
			hook = "Lo que no verás aquí";
			paragraphs = [
				`En estas publicaciones de ${name} no hay reseñas inventadas ni promesas de resultados.`,
				service ? `Hablamos de ${service} solo con lo confirmado.` : "",
				"Preferimos que leas la web y preguntes.",
				cta
			];
		} else {
			hook = "¿Encaja contigo?";
			paragraphs = [
				`Si buscas ${serviceLine}${where}, mira si encaja con lo que necesitas.`,
				forWhom,
				"Lo que no esté confirmado, no lo damos por hecho.",
				cta
			];
		}
		slides = [
			hook,
			"Sin precios inventados",
			"Sin reseñas inventadas",
			cta
		];
	} else {
		if (angle === 0) {
			hook = "Cuando quieras";
			paragraphs = [
				`El siguiente paso con ${name}: ${cta}.`,
				service ? `Se trata de ${service}.` : "",
				zone ? name + " · " + zone : name
			];
		} else if (angle === 1) {
			hook = "El siguiente paso";
			paragraphs = [
				service ? `Si ya tienes claro que quieres ${service}, el paso es sencillo.` : `Si quieres hablar con ${name}, el paso es sencillo.`,
				cta,
				zone ? `Zona: ${zone}.` : ""
			];
		} else {
			hook = "Te leemos";
			paragraphs = [
				`¿Hablamos de ${serviceLine}?`,
				cta,
				"Sin compromiso de compra en este mensaje.",
				zone ? `${name} · ${zone}` : name
			];
		}
		slides = [
			hook,
			service || name,
			cta,
			zone || name
		].filter(Boolean).slice(0, 4);
	}
	if (seed.channel === "facebook") paragraphs = [...paragraphs, `Más contexto en la web de ${name}.`];
	const warm = closer(brand.tone, angle);
	const legal = disclaimer(brand);
	const caption = join([
		...paragraphs,
		warm,
		legal
	]);
	const reel = [
		slides[0] ?? hook,
		slides[1] ?? name,
		cta
	];
	const finalSlides = seed.format === "reel" ? reel : seed.format === "carrusel" ? slides : [];
	return {
		hook: cleanLine(hook).slice(0, 80),
		caption,
		hashtags: hashtags(brand, seed.channel),
		cta,
		slides: finalSlides.map((slide) => cleanLine(slide).slice(0, 140)),
		layout: seed.layout
	};
}
function makePost(brand, fileId, seed, index) {
	const body = compose(brand, seed);
	return {
		id: `${fileId}-p${index}`,
		channel: seed.channel,
		format: seed.format,
		block: seed.block,
		angle: seed.angle,
		hook: body.hook,
		caption: body.caption,
		hashtags: body.hashtags,
		cta: body.cta,
		slides: body.slides,
		layout: body.layout,
		status: "borrador",
		scheduledAt: null,
		publishedAt: null,
		error: null,
		riskAccepted: false,
		versions: [],
		templateId: templateFor(seed.block, seed.angle).id,
		origin: "plantilla",
		modelId: null
	};
}
var FORMATS = [
	"imagen",
	"carrusel",
	"reel"
];
function createMonth(brand, fileId, total) {
	const copies = total >= 40 ? 2 : 1;
	const recipe = [
		{
			block: "beneficio",
			ig: 4,
			fb: 4
		},
		{
			block: "barrera",
			ig: 3,
			fb: 3
		},
		{
			block: "busqueda",
			ig: 3,
			fb: 3
		}
	];
	const plan = [];
	for (let copy = 0; copy < copies; copy += 1) for (const row of recipe) {
		for (let i = 0; i < row.ig; i += 1) plan.push({
			block: row.block,
			channel: "instagram"
		});
		for (let i = 0; i < row.fb; i += 1) plan.push({
			block: row.block,
			channel: "facebook"
		});
	}
	return plan.slice(0, total).map((item, index) => makePost(brand, fileId, {
		channel: item.channel,
		format: FORMATS[index % FORMATS.length],
		block: item.block,
		angle: index,
		serviceIndex: index,
		layout: index % 3
	}, index));
}
function snapshot(post) {
	return {
		at: (/* @__PURE__ */ new Date()).toISOString(),
		hook: post.hook,
		caption: post.caption,
		hashtags: post.hashtags,
		cta: post.cta,
		slides: post.slides
	};
}
function rerender(brand, post) {
	const angle = post.angle + 1;
	const next = compose(brand, {
		channel: post.channel,
		format: post.format,
		block: post.block,
		angle,
		serviceIndex: angle,
		layout: (post.layout + 1) % 3
	});
	return {
		...post,
		hook: next.hook,
		caption: next.caption,
		hashtags: next.hashtags,
		cta: next.cta,
		slides: next.slides,
		layout: next.layout,
		angle,
		templateId: templateFor(post.block, angle).id,
		origin: "plantilla",
		modelId: null,
		status: "borrador",
		scheduledAt: null,
		error: null,
		riskAccepted: false,
		versions: [...post.versions, snapshot(post)].slice(-12)
	};
}
function fillFromTemplate(brand, post, templateId) {
	const template = templateById(templateId, post.block);
	const next = compose(brand, {
		channel: post.channel,
		format: post.format,
		block: post.block,
		angle: template.angle,
		serviceIndex: template.angle,
		layout: post.layout
	});
	return {
		...post,
		hook: next.hook,
		caption: next.caption,
		hashtags: next.hashtags,
		cta: next.cta,
		slides: next.slides,
		angle: template.angle,
		templateId: template.id,
		origin: "plantilla",
		modelId: null,
		status: post.status === "publicado" ? post.status : "borrador",
		scheduledAt: post.status === "publicado" ? post.scheduledAt : null,
		error: null,
		riskAccepted: false,
		versions: [...post.versions, snapshot(post)].slice(-12)
	};
}
function sampleFromTemplate(brand, templateId) {
	const template = TEMPLATES.find((item) => item.id === templateId) ?? TEMPLATES[0];
	const body = compose(brand, {
		channel: "instagram",
		format: "imagen",
		block: template.block,
		angle: template.angle,
		serviceIndex: 0,
		layout: 0
	});
	return {
		...template,
		hook: body.hook,
		caption: body.caption
	};
}
//#endregion
export { emptyBrand as a, sampleBrand as c, snapshot as d, createMonth as i, sampleFromTemplate as l, TEMPLATES as n, fillFromTemplate as o, TONES as r, rerender as s, SECTORS as t, sectorMeta as u };
