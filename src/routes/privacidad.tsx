import { createFileRoute } from "@tanstack/react-router";
import { Frame } from "@/components/bexia/frame";

export const Route = createFileRoute("/privacidad")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Legal</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Privacidad y condiciones</h1>
      <div className="mt-6 space-y-4 text-base">
        <p>
          BexIA es un servicio de AsExIA. Antes del lanzamiento comercial, el responsable se identificará con su razón social y su NIF. En esta demostración no inventamos esos datos.
        </p>
        <h2 className="font-display text-3xl text-blue">Qué guardamos</h2>
        <p>
          La dirección de tu web, cada diagnóstico que pedimos (nombre, zona, sector y lo que la página confirma), los textos, las citas, el plan elegido, los consentimientos y, si creas cuenta, tu correo. Se guardan en este dispositivo y, si aceptas el tratamiento, en tu cuenta. No guardamos el HTML de la página. No pedimos tarjeta.
        </p>
        <h2 className="font-display text-3xl text-blue">Cookies</h2>
        <p>
          Una cookie necesaria recuerda si aceptaste. No mide visitas. Los envíos comerciales solo se activan si marcas esa casilla. Puedes cambiarlo en Cuenta.
        </p>
        <h2 className="font-display text-3xl text-blue">Para qué</h2>
        <p>Para preparar y dejar que revises las publicaciones. El envío real a redes y el cobro no están activos en esta versión.</p>
        <h2 className="font-display text-3xl text-blue">Entrenamiento</h2>
        <p>
          No usamos tus textos para entrenar modelos salvo que actives ese permiso en Cuenta. Viene desactivado. Aunque lo actives, esta demostración no envía nada a un entrenamiento.
        </p>
        <h2 className="font-display text-3xl text-blue">Tus derechos</h2>
        <p>Desde Cuenta puedes descargar tus datos y eliminarlos. También puedes corregir el resumen y cada texto. Si quieres cerrar la cuenta de acceso, escríbenos desde Ayuda.</p>
        <h2 className="font-display text-3xl text-blue">Mensajes de ayuda</h2>
        <p>
          El texto de Ayuda se publica como incidencia en un repositorio público de GitHub. El correo que escribas no se envía: se queda en este dispositivo. La cita de Claudia se guarda en el calendario de administración de este dispositivo: no se confirma sola ni se envía a un calendario externo. Si le hablas, el audio lo trata el reconocimiento del navegador; BexIA no lo almacena.
        </p>
        <h2 className="font-display text-3xl text-blue">Condiciones de uso</h2>
        <p>
          Tú revisas antes de publicar. No está permitido usar BexIA para afirmaciones médicas, legales o financieras que no puedas respaldar, ni para contenido ofensivo o que use marcas ajenas sin licencia. No prometemos seguidores ni ventas.
        </p>
        <h2 className="font-display text-3xl text-blue">Precio, renovación y reembolso</h2>
        <p>
          Los precios se muestran en euros, sin IVA y con IVA del 21 %. La suscripción mensual se renovaría hasta que canceles. Si cancelas, el periodo ya pagado sigue hasta su fin. Hay reembolso en 14 días si no se ha publicado ninguna pieza. En esta demostración no hay cobro.
        </p>
      </div>
    </Frame>
  );
}
