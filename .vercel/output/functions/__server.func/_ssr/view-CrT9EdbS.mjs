import { r as format, t as es } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/view-CrT9EdbS.js
function visibleInBlock(file) {
	return file.posts.filter((post, index) => index < file.revealed && post.block === file.activeBlock);
}
function currentPost(file) {
	const visible = visibleInBlock(file);
	return visible.find((post) => post.id === file.focusId) ?? visible.find((post) => post.status === "borrador") ?? visible[0] ?? null;
}
function formatWhen(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return "Fecha no válida";
	return format(date, "EEEE d 'de' MMMM, HH:mm", { locale: es });
}
function durationLabel(fromIso, toIso) {
	const ms = new Date(toIso).getTime() - new Date(fromIso).getTime();
	if (!Number.isFinite(ms) || ms < 0) return "Sin dato";
	const minutes = Math.round(ms / 6e4);
	if (minutes < 1) return "Menos de un minuto";
	if (minutes < 60) return `${minutes} min`;
	return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}
//#endregion
export { visibleInBlock as i, durationLabel as n, formatWhen as r, currentPost as t };
