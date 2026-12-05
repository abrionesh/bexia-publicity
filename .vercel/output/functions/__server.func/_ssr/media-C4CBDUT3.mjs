//#region node_modules/.nitro/vite/services/ssr/assets/media-C4CBDUT3.js
function channelsOf(post) {
	const list = (post.channels ?? []).filter((item) => item === "instagram" || item === "facebook");
	return list.length > 0 ? list : [post.channel];
}
function viewFor(post, channel, name) {
	const stripped = post.caption.replace(/\n*Más contexto en la web de [^.\n]+\.?\s*/g, "\n\n").replace(/\n*Si quieres el detalle, está en la web de [^.\n]+\.?\s*/g, "\n\n").replace(/\n*No añadimos nada que no esté ahí\.?\s*/g, "\n\n").replace(/\n{3,}/g, "\n\n").trim();
	const legal = stripped.split(/\n\n+/).find((part) => part.startsWith("Información general")) ?? "";
	if (channel === "facebook") {
		const caption = [
			(stripped.split(/\n\n+/)[0] ?? `${name}.`).split(/(?<=[.!?])\s+/)[0] ?? stripped,
			`Si quieres el detalle, está en la web de ${name}. No añadimos nada que no esté ahí.`,
			legal
		].filter(Boolean).join("\n\n");
		return {
			...post,
			channel,
			caption,
			hashtags: post.hashtags.slice(0, 2)
		};
	}
	return {
		...post,
		channel,
		caption: stripped,
		hashtags: post.hashtags.slice(0, 5)
	};
}
function svg(body) {
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">${body}</svg>`)}`;
}
function galleryFor(name) {
	const safe = name.replace(/[<>&]/g, "").slice(0, 28) || "Tu negocio";
	const caption = `<text x="64" y="920" fill="#F4EFE6" font-family="Georgia, serif" font-size="42">${safe}</text>`;
	return [
		["Azul", `<rect width="800" height="1000" fill="#0E3A5B"/>${caption}`],
		["Coral", `<rect width="800" height="1000" fill="#F4EFE6"/><rect y="760" width="800" height="240" fill="#C4513C"/>${caption}`],
		["Papel", `<rect width="800" height="1000" fill="#F7F1E8"/><circle cx="620" cy="220" r="140" fill="#0E3A5B"/><text x="64" y="920" fill="#0E3A5B" font-family="Georgia, serif" font-size="42">${safe}</text>`],
		["Bloques", `<rect width="800" height="1000" fill="#14324A"/><rect x="70" y="120" width="280" height="360" fill="#C4513C"/><rect x="390" y="280" width="320" height="220" fill="#F4EFE6"/>${caption}`],
		["Franja", `<rect width="800" height="1000" fill="#F4EFE6"/><rect x="0" y="0" width="800" height="28" fill="#C4513C"/><text x="64" y="520" fill="#0E3A5B" font-family="Georgia, serif" font-size="64">${safe}</text>`],
		["Señal", `<rect width="800" height="1000" fill="#1F6B4A"/><circle cx="400" cy="420" r="180" fill="#F4EFE6"/>${caption}`]
	].map(([label, body]) => ({
		label,
		media: {
			kind: "image",
			label,
			origin: "galeria",
			inline: svg(body)
		}
	}));
}
function aiImageUrl(hook) {
	const prompt = `Quiet daylight photograph of a small local business interior in Spain, natural light, no text, no logos, no watermarks, no recognizable faces. Subject: ${hook.slice(0, 80)}`;
	const seed = Math.floor(Math.random() * 9e3) + 1;
	return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=768&height=960&nologo=true&model=flux&seed=${seed}`;
}
function db() {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open("bexia-media", 1);
		request.onupgradeneeded = () => {
			if (!request.result.objectStoreNames.contains("files")) request.result.createObjectStore("files");
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error ?? /* @__PURE__ */ new Error("No se ha podido abrir el archivo local."));
	});
}
async function putBlob(ref, blob) {
	const database = await db();
	await new Promise((resolve, reject) => {
		const tx = database.transaction("files", "readwrite");
		tx.objectStore("files").put(blob, ref);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error ?? /* @__PURE__ */ new Error("No se ha guardado el archivo."));
	});
	database.close();
}
async function readBlobUrl(ref) {
	const database = await db();
	const blob = await new Promise((resolve, reject) => {
		const request = database.transaction("files", "readonly").objectStore("files").get(ref);
		request.onsuccess = () => resolve(request.result ?? null);
		request.onerror = () => reject(request.error ?? /* @__PURE__ */ new Error("No se ha podido leer el archivo."));
	});
	database.close();
	return blob ? URL.createObjectURL(blob) : null;
}
async function compress(file, max, quality) {
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, Math.round(bitmap.width * scale));
	canvas.height = Math.max(1, Math.round(bitmap.height * scale));
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Este navegador no puede preparar la imagen.");
	ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	bitmap.close();
	return canvas.toDataURL("image/jpeg", quality);
}
async function mediaFromFile(file) {
	if (file.type.startsWith("video/")) {
		if (file.size > 12582912) throw new Error("El vídeo pasa de 12 MB. Elige uno más corto.");
		const ref = `vid-${crypto.randomUUID()}`;
		await putBlob(ref, file);
		return {
			kind: "video",
			label: file.name || "Vídeo",
			origin: "subida",
			ref
		};
	}
	if (!file.type.startsWith("image/")) throw new Error("Elige una imagen o un vídeo.");
	if (file.size > 15728640) throw new Error("La imagen es demasiado grande.");
	const inline = await compress(file, 960, .72);
	if (inline.length < 14e4) return {
		kind: "image",
		label: file.name || "Imagen",
		origin: "subida",
		inline
	};
	const ref = `img-${crypto.randomUUID()}`;
	await putBlob(ref, await (await fetch(inline)).blob());
	return {
		kind: "image",
		label: file.name || "Imagen",
		origin: "subida",
		ref
	};
}
//#endregion
export { readBlobUrl as a, mediaFromFile as i, channelsOf as n, viewFor as o, galleryFor as r, aiImageUrl as t };
