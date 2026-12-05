import { safetyIssues } from "./safety";
import type { BlockId, Brand, Channel, Format, Post } from "./types";

export const TONES = [
  { id: "cercano", label: "Cercano" },
  { id: "profesional", label: "Profesional" },
  { id: "equilibrado", label: "Cercano y profesional" },
  { id: "sobrio", label: "Sobrio" },
  { id: "alegre", label: "Alegre" },
] as const;

export const SECTORS: { id: string; label: string; sensitive: boolean }[] = [
  { id: "clinica", label: "Clínica o centro de salud", sensitive: true },
  { id: "academia", label: "Academia o formación", sensitive: false },
  { id: "restaurante", label: "Restaurante, bar u obrador", sensitive: false },
  { id: "tienda", label: "Tienda o comercio", sensitive: false },
  { id: "consultoria", label: "Consultoría o servicios profesionales", sensitive: true },
  { id: "artesania", label: "Artesanía o taller", sensitive: false },
  { id: "servicios", label: "Servicios", sensitive: false },
  { id: "otro", label: "Otro", sensitive: false },
];

const SECTOR_TAG: Record<string, string> = {
  clinica: "salud",
  academia: "formacion",
  restaurante: "hosteleria",
  tienda: "comercio",
  consultoria: "serviciosprofesionales",
  artesania: "artesania",
  servicios: "servicios",
  otro: "negociolocal",
};

export function sectorMeta(id: string) {
  return SECTORS.find((sector) => sector.id === id) ?? SECTORS[SECTORS.length - 1]!;
}

export const TEMPLATES: { id: string; block: BlockId; angle: number; name: string; line: string }[] = [
  { id: "ben-servicio", block: "beneficio", angle: 0, name: "El servicio, primero", line: "Dice el servicio y el nombre. Sin adorno." },
  { id: "ben-pedir", block: "beneficio", angle: 1, name: "Qué puedes pedirnos", line: "Lo que se puede pedir, con la propuesta confirmada." },
  { id: "ben-buscar", block: "beneficio", angle: 2, name: "Si nos buscas", line: "Para quien llega buscando ese servicio." },
  { id: "bar-antes", block: "barrera", angle: 0, name: "Antes de decidir", line: "Deja claro que no inventamos precios ni opiniones." },
  { id: "bar-no", block: "barrera", angle: 1, name: "Lo que no verás aquí", line: "Sin reseñas inventadas ni promesas de resultados." },
  { id: "bar-encaja", block: "barrera", angle: 2, name: "¿Encaja contigo?", line: "Invita a comprobar si el servicio encaja." },
  { id: "bus-cuando", block: "busqueda", angle: 0, name: "Cuando quieras", line: "El siguiente paso es tu llamada a la acción." },
  { id: "bus-paso", block: "busqueda", angle: 1, name: "El siguiente paso", line: "Una frase y la acción, sin rodeos." },
  { id: "bus-leemos", block: "busqueda", angle: 2, name: "Te leemos", line: "Pregunta por el servicio y no pide una compra." },
];

export function templateFor(block: BlockId, angle: number) {
  const list = TEMPLATES.filter((item) => item.block === block);
  return list[Math.abs(angle) % list.length] ?? TEMPLATES[0]!;
}

export function templateById(id: string | undefined, block: BlockId) {
  return TEMPLATES.find((item) => item.id === id && item.block === block) ?? templateFor(block, 0);
}

export function sampleBrand(): Brand {
  return {
    url: "https://ejemplo.bexia.es/obrador-la-miga",
    source: "ejemplo",
    language: "es",
    languageNote: "",
    name: "Obrador La Miga",
    sector: "restaurante",
    sectorLabel: "Restaurante, bar u obrador",
    sensitive: false,
    valueProp: "Bollería de obrador y pan, horneados cada mañana.",
    services: ["Pan de masa madre", "Bollería del día", "Encargos para celebraciones"],
    audience: "vecinos que quieren pan del día",
    tone: "equilibrado",
    zone: "Lavapiés, Madrid",
    cta: "Pasar por el obrador o escribir para encargos",
    quotes: ["Ejemplo de demostración. Este negocio no existe."],
    gaps: [],
    logoUrl: null,
    accent: null,
    confirmed: false,
  };
}

export function brandFromPlace(input: { name: string; zone: string; sector: string; website: string | null; note?: string }): Brand {
  const meta = sectorMeta(input.sector);
  const brand = emptyBrand(input.website || input.name);
  const gaps = ["Propuesta de valor", "Servicios", "Público", "Llamada a la acción"];
  if (!input.zone) gaps.push("Zona");
  return {
    ...brand,
    url: input.website || "",
    source: "manual",
    name: input.name,
    sector: meta.id,
    sectorLabel: meta.label,
    sensitive: meta.sensitive,
    zone: input.zone,
    gaps,
    languageNote:
      input.note ||
      (input.website
        ? ""
        : "No hemos encontrado una web pública. El nombre y la zona salen del mapa. Completa solo lo que sepas: lo vacío no se inventa."),
  };
}

export function emptyBrand(url: string): Brand {
  let host = url;
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    /* keep raw */
  }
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
    gaps: ["Propuesta de valor", "Servicios", "Público", "Zona", "Llamada a la acción"],
    logoUrl: null,
    accent: null,
    confirmed: false,
  };
}

function cleanLine(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function usable(text: string) {
  const value = cleanLine(text);
  if (!value) return "";
  if (safetyIssues(value).length > 0) return "";
  return value;
}

function disclaimer(brand: Brand) {
  if (brand.sector === "clinica") {
    return "Información general del negocio. No sustituye una valoración profesional.";
  }
  if (brand.sector === "consultoria") {
    return "Información general. No es asesoramiento personalizado ni una recomendación financiera o legal.";
  }
  return "";
}

function join(parts: string[]) {
  return parts.map((part) => part.trim()).filter(Boolean).join("\n\n");
}

function slugTag(value: string) {
  const clean = value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-zA-Z0-9]+/g, "");
  if (clean.length < 3 || clean.length > 28) return "";
  return clean;
}

function hashtags(brand: Brand, channel: Channel) {
  if (channel === "google") return [];
  const zone = brand.zone.split(",")[0] ?? "";
  const tags = [slugTag(brand.name), SECTOR_TAG[brand.sector] ?? "negociolocal", slugTag(zone), "negociolocal"];
  const unique = [...new Set(tags.map((tag) => tag.toLowerCase()))].filter(Boolean);
  const limit = channel === "instagram" ? 5 : channel === "tiktok" ? 3 : 2;
  return unique.slice(0, limit);
}

type Seed = {
  channel: Channel;
  format: Format;
  block: BlockId;
  angle: number;
  serviceIndex: number;
  layout: 0 | 1 | 2;
};

function lowerFirst(value: string) {
  const clean = cleanLine(value);
  if (!clean) return "";
  return clean.charAt(0).toLowerCase() + clean.slice(1);
}

function endSentence(value: string) {
  const clean = cleanLine(value);
  if (!clean) return "";
  return /[.!?…]$/.test(clean) ? clean : `${clean}.`;
}

function whoWhere(audience: string, zone: string) {
  const who = audience ? `Está pensado para ${lowerFirst(audience)}` : "";
  const where = zone ? `estamos en ${zone}` : "";
  if (who && where) return `${who}. Estamos en ${zone}.`;
  if (who) return `${who}.`;
  if (where) return `Estamos en ${zone}.`;
  return "";
}

function firstSentence(value: string) {
  const cut = value.split(/(?<=[.!?])\s+/)[0] ?? value;
  return endSentence(cut);
}

function ctaSentence(cta: string) {
  const clean = cleanLine(cta);
  if (!clean) return "";
  if (/[.!?…]$/.test(clean)) return clean;
  return `El paso siguiente: ${lowerFirst(clean)}.`;
}

function compose(brand: Brand, seed: Seed) {
  const service = brand.services.length
    ? brand.services[Math.abs(seed.serviceIndex) % brand.services.length]!
    : "";
  const name = cleanLine(brand.name) || "Tu negocio";
  const value = usable(brand.valueProp);
  const audience = usable(brand.audience);
  const zone = usable(brand.zone);
  const cta = usable(brand.cta) || `contactar con ${name}`;
  const angle = Math.abs(seed.angle) % 3;
  const rawThing = service ? lowerFirst(service).replace(/[.!?…]+$/g, "").trim() : "";
  const thing = rawThing && !/[.!?]/.test(rawThing) ? rawThing : "";
  const place = whoWhere(audience, zone);
  const step = ctaSentence(cta);
  const talk = thing ? `Hoy hablamos de ${thing}.` : "";
  const mentionValue = seed.block === "beneficio" && Math.abs(seed.angle) % 6 === 0 && Boolean(value);

  let hook = name;
  let paragraphs: string[] = [];
  let slides: string[] = [];

  if (seed.block === "beneficio") {
    if (angle === 0) {
      hook = service || name;
      paragraphs = [
        zone ? `${name}, en ${zone}.` : `${name}.`,
        mentionValue ? firstSentence(value) : talk,
        audience ? `Está pensado para ${lowerFirst(audience)}.` : "",
        step,
      ];
    } else if (angle === 1) {
      hook = service ? cleanLine(service).slice(0, 42) : "Qué puedes pedir";
      paragraphs = [
        thing ? `En ${name} nos ocupamos de ${thing}.` : `En ${name} esto es lo que hacemos.`,
        place,
        step,
      ];
    } else {
      hook = name;
      paragraphs = [
        thing ? `Si nos buscas por ${thing}, este es el sitio.` : `Si nos buscas, este es ${name}.`,
        audience ? `Está pensado para ${lowerFirst(audience)}.` : "",
        step,
      ];
    }
    slides = [hook, value || service || name, zone || audience || name, cta].filter(Boolean).slice(0, 4);
  } else if (seed.block === "barrera") {
    if (angle === 0) {
      hook = "Antes de decidir";
      paragraphs = [
        `Antes de hablar de ${thing || name}, dejamos claro lo que no inventamos: ni precios, ni plazos, ni opiniones.`,
        thing ? `Lo que sí podemos contar es ${thing}.` : `Lo que sí podemos contar es lo que ya está en la web de ${name}.`,
        step,
      ];
    } else if (angle === 1) {
      hook = "Sin reseñas inventadas";
      paragraphs = [
        `Las publicaciones de ${name} no llevan reseñas inventadas ni promesas de resultados.`,
        thing ? `Hablamos de ${thing} solo con lo que ya está confirmado.` : "",
        "Si quieres comprobarlo, la web es el sitio. Aquí no rellenamos huecos.",
        step,
      ];
    } else {
      hook = "¿Encaja contigo?";
      paragraphs = [
        `Si buscas ${thing || "este servicio"}${zone ? ` en ${zone}` : ""}, mira si encaja con lo que necesitas.`,
        audience ? `Está pensado para ${lowerFirst(audience)}.` : "",
        "Lo que no esté confirmado no lo damos por hecho.",
        step,
      ];
    }
    slides = [hook, "Sin precios inventados", "Sin reseñas inventadas", cta];
  } else {
    if (angle === 0) {
      hook = "Cuando quieras";
      paragraphs = [
        thing
          ? `Cuando quieras hablar de ${thing} con ${name}, el paso es concreto.`
          : `Cuando quieras hablar con ${name}, el paso es concreto.`,
        step,
        zone ? `${name} está en ${zone}.` : "",
      ];
    } else if (angle === 1) {
      hook = "El siguiente paso";
      paragraphs = [
        thing
          ? `Si ya tienes claro que te interesa ${thing}, no hace falta más texto.`
          : `Si quieres hablar con ${name}, no hace falta más texto.`,
        step,
        zone ? `La zona es ${zone}.` : "",
      ];
    } else {
      hook = "Te leemos";
      paragraphs = [
        `¿Hablamos de ${thing || "lo que hacemos"}?`,
        step,
        "Este mensaje no te pide una compra.",
        zone ? `${name} está en ${zone}.` : "",
      ];
    }
    slides = [hook, service || name, cta, zone || name].filter(Boolean).slice(0, 4);
  }

  if (seed.channel === "facebook") {
    const lead = (paragraphs.find((item) => item.trim()) ?? `${name}.`).split(/(?<=[.!?])\s+/)[0] ?? `${name}.`;
    paragraphs = [lead, `Si quieres el detalle, está en la web de ${name}. No añadimos nada que no esté ahí.`];
  }
  if (seed.channel === "tiktok") {
    const lead = (paragraphs.find((item) => item.trim()) ?? hook).split(/(?<=[.!?])\s+/)[0] ?? hook;
    paragraphs = [lead];
  }
  if (seed.channel === "google") {
    const lead = (paragraphs.find((item) => item.trim()) ?? `${name}.`).split(/(?<=[.!?])\s+/)[0] ?? `${name}.`;
    paragraphs = [lead, zone ? `${name}, ${zone}.` : name];
  }

  const legal = disclaimer(brand);
  const caption = join([...paragraphs, legal]);

  const reel = [slides[0] ?? hook, slides[1] ?? name, cta];
  const finalSlides = seed.format === "reel" ? reel : seed.format === "carrusel" ? slides : [];

  return {
    hook: cleanLine(hook).slice(0, 80),
    caption,
    hashtags: hashtags(brand, seed.channel),
    cta,
    slides: finalSlides.map((slide) => cleanLine(slide).slice(0, 140)),
    layout: seed.layout,
  };
}

function makePost(brand: Brand, fileId: string, seed: Seed, index: number): Post {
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
    modelId: null,
    media: null,
    channels: [seed.channel],
  };
}

const FORMATS: Format[] = ["imagen", "carrusel", "reel"];

export function createMonth(brand: Brand, fileId: string, total: number): Post[] {
  const copies = total >= 40 ? 2 : 1;
  const recipe: { block: BlockId; counts: [Channel, number][] }[] = [
    {
      block: "beneficio",
      counts: [
        ["instagram", 3],
        ["facebook", 2],
        ["tiktok", 2],
        ["google", 1],
      ],
    },
    {
      block: "barrera",
      counts: [
        ["instagram", 2],
        ["facebook", 1],
        ["tiktok", 2],
        ["google", 1],
      ],
    },
    {
      block: "busqueda",
      counts: [
        ["instagram", 2],
        ["facebook", 1],
        ["tiktok", 1],
        ["google", 2],
      ],
    },
  ];
  const plan: { block: BlockId; channel: Channel }[] = [];
  for (let copy = 0; copy < copies; copy += 1) {
    for (const row of recipe) {
      for (const [channel, count] of row.counts) {
        for (let i = 0; i < count; i += 1) plan.push({ block: row.block, channel });
      }
    }
  }
  return plan.slice(0, total).map((item, index) =>
    makePost(
      brand,
      fileId,
      {
        channel: item.channel,
        format: item.channel === "tiktok" ? "reel" : item.channel === "google" ? "imagen" : FORMATS[index % FORMATS.length]!,
        block: item.block,
        angle: index,
        serviceIndex: index,
        layout: (index % 3) as 0 | 1 | 2,
      },
      index,
    ),
  );
}

export function snapshot(post: Post) {
  return {
    at: new Date().toISOString(),
    hook: post.hook,
    caption: post.caption,
    hashtags: post.hashtags,
    cta: post.cta,
    slides: post.slides,
  };
}

export function rerender(brand: Brand, post: Post): Post {
  const angle = post.angle + 1;
  const next = compose(brand, {
    channel: post.channel,
    format: post.format,
    block: post.block,
    angle,
    serviceIndex: angle,
    layout: ((post.layout + 1) % 3) as 0 | 1 | 2,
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
    versions: [...post.versions, snapshot(post)].slice(-12),
  };
}

export function fillFromTemplate(brand: Brand, post: Post, templateId: string): Post {
  const template = templateById(templateId, post.block);
  const next = compose(brand, {
    channel: post.channel,
    format: post.format,
    block: post.block,
    angle: template.angle,
    serviceIndex: template.angle,
    layout: post.layout,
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
    versions: [...post.versions, snapshot(post)].slice(-12),
  };
}

export function sampleFromTemplate(brand: Brand, templateId: string) {
  const template = TEMPLATES.find((item) => item.id === templateId) ?? TEMPLATES[0]!;
  const body = compose(brand, {
    channel: "instagram",
    format: "imagen",
    block: template.block,
    angle: template.angle,
    serviceIndex: 0,
    layout: 0,
  });
  return { ...template, hook: body.hook, caption: body.caption };
}
