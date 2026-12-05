export type SafetyFlag = { code: string; message: string };

const RULES: { code: string; re: RegExp; message: string }[] = [
  {
    code: "garantia",
    re: /\b(garantiz\w*|100\s*%|cien por cien)\b/i,
    message: "Hay una garantía o un porcentaje de resultado. Quítalo o confirma que está en tu web.",
  },
  {
    code: "cura",
    re: /\b(cura|curar|curamos|milagro)\b/i,
    message: "Hay una promesa de cura. No la podemos publicar.",
  },
  {
    code: "superlativo",
    re: /\b(el mejor|la mejor|los mejores|las mejores|n[ºo°]\s*1|n[uú]mero uno|l[ií]der(?:es)? del mercado)\b/i,
    message: "Hay una comparación de superioridad que no podemos demostrar.",
  },
  {
    code: "premio",
    re: /\b(premio|premiad\w*|certificad\w*|acreditad\w*|galardon\w*)\b/i,
    message: "Menciona un premio o un certificado. Solo déjalo si figura en tu web y lo confirmas.",
  },
  {
    code: "opinion",
    re: /\b(opiniones de|reseñas de|testimonios|nuestros clientes dicen)\b/i,
    message: "Parece una opinión de clientes. No inventamos reseñas.",
  },
  {
    code: "precio",
    re: /(\d[\d.\s]*\s*€|€\s*\d|\b\d+\s*euros\b)/i,
    message: "Hay un precio. No lo publicamos salvo que lo hayas escrito tú y lo confirmes.",
  },
  {
    code: "horario",
    re: /\b(abiertos? de|de \d{1,2}[:.]\d{2}\s*a\s*\d{1,2})/i,
    message: "Hay un horario. Confirma que es el de tu negocio y no uno supuesto.",
  },
  {
    code: "salud",
    re: /\b(diagn[oó]stico m[eé]dico|te diagnosticamos|sin efectos secundarios|tratamiento garantizado|resultados cl[ií]nicos)\b/i,
    message: "Hay una afirmación sanitaria que necesita respaldo.",
  },
  {
    code: "finanzas",
    re: /\b(sin riesgo|rentabilidad garantizada|ganar[aá]s dinero|beneficio asegurado)\b/i,
    message: "Hay una promesa financiera. No la publicamos.",
  },
  {
    code: "legal",
    re: /\b(ganamos el caso|resultado judicial|te libras de)\b/i,
    message: "Hay una promesa legal. No la publicamos.",
  },
];

export function safetyIssues(text: string): SafetyFlag[] {
  const found: SafetyFlag[] = [];
  for (const rule of RULES) {
    if (rule.re.test(text)) found.push({ code: rule.code, message: rule.message });
  }
  return found;
}

export function postText(parts: { hook: string; caption: string; cta: string; slides: string[] }) {
  return [parts.hook, parts.caption, parts.cta, ...parts.slides].join("\n");
}
