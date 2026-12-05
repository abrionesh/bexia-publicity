import { b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Frame } from "./frame-BQUqVbPr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mapa-Cz4VrXzW.js
var import_jsx_runtime = require_jsx_runtime();
var screens = [
	["Portada", "Una promesa y un botón."],
	["Web", "Una dirección y leer."],
	["Marca", "Resumen editable."],
	["Generación", "La primera ya, el resto detrás."],
	["Revisión", "Un bloque cada vez."],
	["Calendario", "Mes o semana."],
	["Planes", "Euros, IVA y renovación."],
	["Cuenta", "Guardar, bajar, borrar."],
	["Redes", "Permisos después de aprobar."],
	["Estados", "Borrador a error."],
	["Ayuda", "Respuestas y un mensaje."]
];
function MapaPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium uppercase tracking-wide text-coral",
			children: "Para el equipo"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl text-blue",
			children: "Mapa de BexIA"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3",
			children: "El producto se recorre en tres pasos, el método BBB: Brief, Banco y Buzón. Dentro del banco, los textos se agrupan en Beneficio, Barrera y Búsqueda."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "La aplicación que estás usando es el prototipo navegable. Esto es el plano."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "1. Mapa de usuario",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "list-decimal space-y-2 pl-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Llega a la portada y entiende que nada se publica sin su sí." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Pega la web o abre el ejemplo. Si la web no se lee, rellena el resumen a mano." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Corrige el resumen. Los huecos se quedan vacíos." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ve la primera publicación y revisa el resto por bloques." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Aprueba, edita o pide otra versión. Puede guardar la cuenta cuando quiera." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Mira el precio con IVA antes de ampliar el plan." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Conecta redes solo tras aprobar al menos una pieza." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Programa y, en un segundo paso, confirma la publicación." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Si falla, el estado Error explica el motivo y deja reintentar." })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "2. Pantallas",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
				children: screens.map(([title, line]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "rounded-2xl border border-line bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-28 flex-col justify-between rounded-xl bg-paper p-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-10 rounded-full bg-blue" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-full rounded-full bg-paper-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-6 rounded-full bg-blue" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
						className: "mt-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-muted",
							children: line
						})]
					})]
				}, title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "3. Modelo de datos",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-1 pl-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Cuenta: correo, plan, consentimientos y fecha." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Marca: url, fuente, idioma, sector, propuesta, servicios, público, tono, zona, llamada, citas leídas y huecos." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Publicación: canal, formato, bloque BBB, texto, etiquetas, láminas, estado, hora, error y versiones." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Red: Instagram o Facebook, solo como permiso concedido, sin token en esta versión." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Aviso, evento de producto y mensaje de ayuda." })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "En el prototipo cada cuenta guarda un documento con esas piezas. Producción puede separarlas en tablas sin cambiar la pantalla."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "4. Arquitectura",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-1 pl-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Interfaz en React. El estado del mes vive en el dispositivo hasta que la persona guarda la cuenta." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "La lectura de la web ocurre en el servidor, solo con direcciones públicas, y no conserva el HTML." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "La redacción del mes sale de plantillas con los datos confirmados. No hay llamada al generar." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Pulir una pieza sigue el orden de Administración: primero un modelo gratis. Grok solo si el pago está permitido y queda presupuesto." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "La barra de Administración cuenta tokens y euros estimados. Las claves de Groq y Gemini no se guardan en la cuenta." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Acceso con correo y Google. La base guarda la copia de quien ha iniciado sesión." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Stripe, la API de Meta y el correo real quedan fuera a propósito, con el hueco y el texto ya visibles." })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "5. Tres fases",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "list-decimal space-y-2 pl-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Valor: web, resumen, veinte borradores, revisión por bloques y precios a la vista. Ya se puede recorrer." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Confianza: cuenta, descarga, borrado, calendario, permisos y panel de estados. También está en este prototipo." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Producción: Stripe con factura española, Meta oficial y correo transaccional. El orden de modelos ya está en Administración." })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "6. Backlog",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "space-y-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Ahora." }), " Validar si quien pega una web llega a aprobar la primera pieza."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Después." }), " Cobro real, publicación real y facturas."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "No ahora." }), " Varias redes fuera de Meta, equipo con roles, anuncios, informes de alcance."] })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "7. Criterios de aceptación",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-1 pl-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Una web inválida explica qué hacer y ofrece el resumen manual." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ningún texto añade precios, premios, reseñas u horarios que no estén confirmados." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "La primera pieza se ve antes de que termine el mes." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Aprobar no publica. Publicar exige una casilla de confirmación." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sin una pieza aprobada, las redes permanecen cerradas." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "El precio muestra la base, el IVA y el total. La muestra no pide tarjeta." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Exportar y borrar están en la cuenta, no escondidos." })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "8. Pruebas",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-1 pl-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Dirección vacía, sin dominio, de red interna y web que no responde." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Página con poco texto y sector sanitario: el aviso sensible aparece y no hay promesa de cura." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Aprobar por encima del límite de la muestra lleva a precios, no a un cobro oculto." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Programar sin red, publicar sin confirmar y forzar el error recuperable." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Borrar datos y comprobar que el mes desaparece." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Móvil estrecho: botones de al menos 44 px y sin scroll horizontal." })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "9. Microcopy",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "space-y-1 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "«Pega la web y obtén un mes de borradores. La muestra deja aprobar 3.»" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "«Nada se publica sin tu sí.»" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "«Si lo dejas vacío, no lo mencionaremos.»" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "«He revisado este resumen y es fiel a mi negocio.»" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "«Confirmo que esta afirmación figura en mi web y puedo respaldarla.»" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "«En esta demostración no se cobra nada ni se pide tarjeta.»" })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "11. Despliegue",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: "Publicar BexIA de verdad pide dominio, base de datos, acceso con Google, Stripe con impuestos de España y una app de Meta ya revisada. Esta versión recorre el flujo completo sin cobrar, sin publicar en redes y sin enviar correos. La copia de la cuenta solo se guarda cuando la persona lo pide."
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "12. Métricas y experimentos",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-1 pl-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Visitas, webs válidas, llegada a la primera pieza, primera aprobación o edición, abandono por etapa." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tiempo hasta esa primera decisión, paso a un plan de pago, programadas, publicadas." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Regeneraciones por baja calidad y, más adelante, retención a 30 días." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Experimentos: el titular de la portada, pedir la cuenta tras la primera pieza o tras la primera aprobación, y el tamaño del bloque." })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/asexia",
				className: "mt-3 inline-block text-sm font-medium text-blue",
				children: "Ver las cifras de esta sesión"
			})]
		})
	] });
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-3xl text-blue",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children
		})]
	});
}
//#endregion
export { MapaPage as component };
