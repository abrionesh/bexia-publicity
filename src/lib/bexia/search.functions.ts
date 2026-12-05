import { createServerFn } from "@tanstack/react-start";

export type PlaceHit = {
  name: string;
  zone: string;
  sector: string;
  website: string | null;
  line: string;
};

export type SearchResponse = { ok: true; hits: PlaceHit[] } | { ok: false; message: string };

function sectorId(category: string) {
  const value = category.toLowerCase();
  if (/clinic|doctor|dentist|pharmacy|hospital|healthcare/.test(value)) return "clinica";
  if (/school|college|university|kindergarten|language/.test(value)) return "academia";
  if (/restaurant|cafe|bar|bakery|fast_food|food|pastry|ice_cream/.test(value)) return "restaurante";
  if (/craft|atelier|workshop/.test(value)) return "artesania";
  if (/office|lawyer|accountant|consultant|estate_agent/.test(value)) return "consultoria";
  if (/shop|retail|clothes|florist|books|hair|beauty/.test(value)) return "tienda";
  return "otro";
}

function websiteOf(tags: Record<string, string> | undefined) {
  const raw = tags?.website || tags?.["contact:website"] || "";
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

type NominatimRow = {
  name?: string;
  class?: string;
  type?: string;
  display_name?: string;
  extratags?: Record<string, string>;
  address?: Record<string, string>;
};

async function probeHost(host: string, needle: string): Promise<PlaceHit | null> {
  const page = `https://${host}`;
  try {
    const response = await fetch(page, {
      redirect: "follow",
      headers: { Accept: "text/html", "User-Agent": "BexIA/1.0 (demostracion; negocios locales en Espana)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const type = response.headers.get("content-type") ?? "";
    if (!type.includes("text/html") && !type.includes("text/plain")) return null;
    const reader = response.body?.getReader();
    let sample = "";
    if (reader) {
      const decoder = new TextDecoder();
      while (sample.length < 6000) {
        const { done, value } = await reader.read();
        if (done) break;
        sample += decoder.decode(value, { stream: true });
      }
      await reader.cancel().catch(() => undefined);
    }
    if (!sample.toLowerCase().includes(needle)) return null;
    const finalUrl = response.url.startsWith("http") ? response.url : page;
    return {
      name: host,
      zone: "",
      sector: "otro",
      website: finalUrl,
      line: `${host} · web encontrada, sin escribir https`,
    };
  } catch {
    return {
      name: host,
      zone: "",
      sector: "otro",
      website: null,
      line: `${host} · no se ha podido abrir`,
    };
  }
}

async function sitesForName(query: string): Promise<PlaceHit[]> {
  if (query.includes(" ")) return [];
  const slug = query
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
  if (slug.length < 3 || slug.length > 40) return [];
  const found = await Promise.all([probeHost(`${slug}.es`, slug), probeHost(`${slug}.com`, slug)]);
  return found.filter((hit): hit is PlaceHit => Boolean(hit));
}

export const findBusiness = createServerFn({ method: "POST" })
  .validator((data: { query?: string }) => {
    const query = typeof data?.query === "string" ? data.query.replace(/\s+/g, " ").trim() : "";
    if (query.length < 3 || query.length > 80) throw new Error("Escribe el nombre del negocio, al menos tres letras.");
    return { query };
  })
  .handler(async ({ data }): Promise<SearchResponse> => {
    const sitesPromise = sitesForName(data.query);
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.set("q", data.query);
    url.searchParams.set("format", "json");
    url.searchParams.set("addressdetails", "1");
    url.searchParams.set("extratags", "1");
    url.searchParams.set("limit", "5");
    url.searchParams.set("countrycodes", "es");
    let rows: NominatimRow[] = [];
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/json", "User-Agent": "BexIA/1.0 (demostracion; negocios locales en Espana)" },
        signal: AbortSignal.timeout(12000),
      });
      if (response.ok) rows = (await response.json()) as NominatimRow[];
    } catch {
      rows = [];
    }
    const hits: PlaceHit[] = [];
    for (const row of rows) {
      const name = (row.name || "").replace(/\s+/g, " ").trim();
      if (!name) continue;
      if (row.class === "highway" || row.class === "boundary" || row.class === "landuse") continue;
      const address = row.address ?? {};
      const city = address.city || address.town || address.village || address.municipality || "";
      const area = address.suburb || address.neighbourhood || address.quarter || "";
      const zone = [area, city].filter(Boolean).join(", ");
      const website = websiteOf(row.extratags);
      hits.push({
        name: name.slice(0, 80),
        zone: zone.slice(0, 80),
        sector: sectorId(`${row.class ?? ""}/${row.type ?? ""}`),
        website,
        line: [name, zone || "Sin zona en el mapa", website ? "Tiene web" : "Sin web"].join(" · ").slice(0, 140),
      });
    }
    const sites = await sitesPromise;
    const opened = sites.some((hit) => hit.website);
    const seen = new Set(hits.map((hit) => hit.website).filter(Boolean));
    if (opened) {
      for (const site of sites) {
        if (site.website && seen.has(site.website)) continue;
        hits.unshift(site);
      }
    }
    return { ok: true, hits: hits.slice(0, 6) };
  });
