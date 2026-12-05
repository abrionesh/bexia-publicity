import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Frame } from "@/components/bexia/frame";

export const Route = createFileRoute("/mapa")({
  component: MapaPage,
});

const screens = [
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
  ["Ayuda", "Respuestas y un mensaje."],
];

function MapaPage() {
  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Para el equipo</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Mapa de BexIA</h1>
      <p className="mt-3">
        El producto se recorre en tres pasos, el método BBB: Brief, Banco y Buzón. Dentro del banco, los textos se agrupan en Beneficio, Barrera y Búsqueda.
      </p>
      <p className="mt-2 text-sm text-muted">
        La aplicación que estás usando es el prototipo navegable. Esto es el plano.
      </p>

      <Section title="1. Mapa de usuario">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Llega a la portada y entiende que nada se publica sin su sí.</li>
          <li>Pega la web o el nombre. Si no hay web, el mapa deja el nombre y la zona, y tú completas el resto.</li>
          <li>Corrige el resumen. Los huecos se quedan vacíos.</li>
          <li>Ve la primera publicación y revisa el resto por bloques.</li>
          <li>Aprueba, edita o pide otra versión. Puede guardar la cuenta cuando quiera.</li>
          <li>Mira el precio con IVA antes de ampliar el plan.</li>
          <li>Conecta redes solo tras aprobar al menos una pieza.</li>
          <li>Programa y, en un segundo paso, confirma la publicación.</li>
          <li>Si falla, el estado Error explica el motivo y deja reintentar.</li>
        </ol>
      </Section>

      <Section title="2. Pantallas">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {screens.map(([title, line]) => (
            <figure key={title} className="rounded-2xl border border-line bg-card p-3">
              <div className="flex h-28 flex-col justify-between rounded-xl bg-paper p-2">
                <span className="h-2 w-10 rounded-full bg-blue" />
                <span className="h-2 w-full rounded-full bg-paper-2" />
                <span className="h-6 rounded-full bg-blue" />
              </div>
              <figcaption className="mt-2 text-sm">
                <span className="font-medium">{title}</span>
                <span className="mt-1 block text-muted">{line}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="3. Modelo de datos">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Cuenta: correo, plan, consentimientos y fecha.</li>
          <li>Marca: url, fuente, idioma, sector, propuesta, servicios, público, tono, zona, llamada, citas leídas y huecos.</li>
          <li>Publicación: canal, formato, bloque BBB, texto, etiquetas, láminas, estado, hora, error y versiones.</li>
          <li>Red: Instagram o Facebook, solo como permiso concedido, sin token en esta versión.</li>
          <li>Aviso, evento de producto y mensaje de ayuda.</li>
        </ul>
        <p className="mt-2 text-sm text-muted">En el prototipo cada cuenta guarda un documento con esas piezas. Producción puede separarlas en tablas sin cambiar la pantalla.</p>
      </Section>

      <Section title="4. Arquitectura">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Interfaz en React. El estado del mes vive en el dispositivo hasta que la persona guarda la cuenta.</li>
          <li>La lectura de la web ocurre en el servidor, solo con direcciones públicas, y no conserva el HTML.</li>
          <li>La redacción del mes sale de plantillas con los datos confirmados. No hay llamada al generar.</li>
          <li>Pulir una pieza sigue el orden de Administración: primero un modelo gratis. Grok solo si el pago está permitido y queda presupuesto.</li>
          <li>La barra de Administración cuenta tokens y euros estimados. Las claves de Groq y Gemini no se guardan en la cuenta.</li>
          <li>Acceso con correo y Google. La base guarda la copia de quien ha iniciado sesión.</li>
          <li>Stripe, la API de Meta y el correo real quedan fuera a propósito, con el hueco y el texto ya visibles.</li>
        </ul>
      </Section>

      <Section title="5. Tres fases">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Valor: web, resumen, veinte borradores, revisión por bloques y precios a la vista. Ya se puede recorrer.</li>
          <li>Confianza: cuenta, descarga, borrado, calendario, permisos y panel de estados. También está en este prototipo.</li>
          <li>Producción: Stripe con factura española, Meta oficial y correo transaccional. El orden de modelos ya está en Administración.</li>
        </ol>
      </Section>

      <Section title="6. Backlog">
        <ul className="space-y-2 text-sm">
          <li><b>Ahora.</b> Validar si quien pega una web llega a aprobar la primera pieza.</li>
          <li><b>Después.</b> Cobro real, publicación real y facturas.</li>
          <li><b>No ahora.</b> Varias redes fuera de Meta, equipo con roles, anuncios, informes de alcance.</li>
        </ul>
      </Section>

      <Section title="7. Criterios de aceptación">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Una web inválida explica qué hacer y ofrece el resumen manual.</li>
          <li>Ningún texto añade precios, premios, reseñas u horarios que no estén confirmados.</li>
          <li>La primera pieza se ve antes de que termine el mes.</li>
          <li>Aprobar no publica. Publicar exige una casilla de confirmación.</li>
          <li>Sin una pieza aprobada, las redes permanecen cerradas.</li>
          <li>El precio muestra la base, el IVA y el total. La muestra no pide tarjeta.</li>
          <li>Exportar y borrar están en la cuenta, no escondidos.</li>
        </ul>
      </Section>

      <Section title="8. Pruebas">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Dirección vacía, sin dominio, de red interna y web que no responde.</li>
          <li>Página con poco texto y sector sanitario: el aviso sensible aparece y no hay promesa de cura.</li>
          <li>Aprobar por encima del límite de la muestra lleva a precios, no a un cobro oculto.</li>
          <li>Programar sin red, publicar sin confirmar y forzar el error recuperable.</li>
          <li>Borrar datos y comprobar que el mes desaparece.</li>
          <li>Móvil estrecho: botones de al menos 44 px y sin scroll horizontal.</li>
        </ul>
      </Section>

      <Section title="9. Microcopy">
        <ul className="space-y-1 text-sm">
          <li>«Pega la web y obtén un mes de borradores. La muestra deja aprobar 3.»</li>
          <li>«Nada se publica sin tu sí.»</li>
          <li>«Si lo dejas vacío, no lo mencionaremos.»</li>
          <li>«He revisado este resumen y es fiel a mi negocio.»</li>
          <li>«Confirmo que esta afirmación figura en mi web y puedo respaldarla.»</li>
          <li>«En esta demostración no se cobra nada ni se pide tarjeta.»</li>
        </ul>
      </Section>

      <Section title="11. Despliegue">
        <p className="text-sm">
          Publicar BexIA de verdad pide dominio, base de datos, acceso con Google, Stripe con impuestos de España y una app de Meta ya revisada. Esta versión recorre el flujo completo sin cobrar, sin publicar en redes y sin enviar correos. La copia de la cuenta solo se guarda cuando la persona lo pide.
        </p>
      </Section>

      <Section title="12. Métricas y experimentos">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Visitas, webs válidas, llegada a la primera pieza, primera aprobación o edición, abandono por etapa.</li>
          <li>Tiempo hasta esa primera decisión, paso a un plan de pago, programadas, publicadas.</li>
          <li>Regeneraciones por baja calidad y, más adelante, retención a 30 días.</li>
          <li>Experimentos: el titular de la portada, pedir la cuenta tras la primera pieza o tras la primera aprobación, y el tamaño del bloque.</li>
        </ul>
        <Link to="/asexia" className="mt-3 inline-block text-sm font-medium text-blue">
          Ver las cifras de esta sesión
        </Link>
      </Section>
    </Frame>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-3xl text-blue">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
