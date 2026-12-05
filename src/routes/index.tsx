import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { PublicHeader } from "@/components/bexia/frame";
import { buttonVariants } from "@/components/bexia/button";
import { PostCard } from "@/components/bexia/post-card";
import { createMonth, sampleBrand } from "@/lib/bexia/engine";
import { formatEuro, PLANS, withVat } from "@/lib/bexia/plans";
import { useBexia, useHydrated } from "@/lib/bexia/store";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const trackOnce = useBexia((state) => state.trackOnce);
  const ready = useHydrated();
  useEffect(() => {
    if (!ready) return;
    trackOnce("landing_view");
  }, [ready, trackOnce]);

  const brand = sampleBrand();
  const post = createMonth(brand, "preview", 20)[0]!;

  return (
    <div>
      <PublicHeader />
      <main id="contenido">
        <section className="mx-auto grid w-full max-w-5xl items-center gap-10 px-4 pb-12 pt-6 md:grid-cols-2 md:pt-10">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-coral">Para autónomos y microempresas</p>
            <h1 className="mt-3 font-display text-5xl text-blue md:text-6xl">
              Pega la web, o el nombre si no tienes.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-ink">
              Si no hay web, buscamos el nombre en el mapa. Son 20 borradores para Instagram, Facebook, TikTok y la ficha de Google. Los revisas tú. En la muestra, sin tarjeta, puedes aprobar 3. Nada se publica sin tu sí.
            </p>
            <Link to="/brief" className={`${buttonVariants({ size: "lg" })} mt-6 w-full sm:w-auto`}>
              Empezar con mi negocio
            </Link>
            <p className="mt-3 text-sm text-muted">Muestra: 3 aprobaciones, 0 €. El precio con IVA está a la vista. Cancelas cuando quieras.</p>
            <Link to="/ejemplo" className="mt-4 inline-block text-sm font-medium text-blue underline-offset-4 hover:underline">
              Ver el mes de un ejemplo
            </Link>
          </div>
          <div>
            <p className="mb-2 text-sm text-muted">Así se ve un borrador. Este obrador no existe.</p>
            <PostCard post={post} name={brand.name} zone={brand.zone} />
          </div>
        </section>

        <section className="border-y border-line bg-card">
          <div className="mx-auto grid w-full max-w-5xl gap-6 px-4 py-10 md:grid-cols-3">
            {[
              ["01 Brief", "Pegas la dirección. Leemos la página pública y te enseñamos solo lo que hemos encontrado."],
              ["02 Banco", "Ves la primera publicación al momento. El resto se revisa en tres bloques: Beneficio, Barrera y Búsqueda."],
              ["03 Buzón", "Apruebas, programas y confirmas el envío. Si no das el sí, no se publica."],
            ].map(([title, body]) => (
              <article key={title}>
                <h2 className="font-display text-3xl text-blue">{title}</h2>
                <p className="mt-2 text-base text-ink">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-4 py-12">
          <h2 className="font-display text-4xl text-blue">Hecho para quien no vive en las redes</h2>
          <p className="mt-3 max-w-2xl text-lg">
            Clínicas, academias, tiendas, restaurantes, consultorías, artesanos y comercios. En español de España, con botones grandes y una sola decisión principal por pantalla.
          </p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              "No prometemos seguidores, ventas ni alcance.",
              "No inventamos precios, horarios, premios ni opiniones.",
              "No conectamos Instagram ni Facebook hasta que apruebes al menos un texto.",
              "No usamos tus textos para entrenar modelos salvo que lo actives. Viene apagado.",
            ].map((item) => (
              <li key={item} className="rounded-2xl border border-line bg-card px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-5xl px-4 pb-12">
          <div className="mb-4 flex items-end justify-between gap-3">
            <h2 className="font-display text-4xl text-blue">Precios claros</h2>
            <Link to="/planes" className="text-sm font-medium text-blue">
              Ver condiciones
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {PLANS.map((plan) => (
              <article key={plan.id} className="rounded-2xl border border-line bg-card p-4">
                <h3 className="font-display text-2xl text-blue">{plan.name}</h3>
                <p className="mt-2 font-display text-4xl tabular-nums text-ink">
                  {plan.monthly === 0 ? "0 €" : formatEuro(plan.monthly)}
                </p>
                <p className="text-sm text-muted">
                  {plan.monthly === 0 ? "Sin IVA porque no hay cobro." : `${formatEuro(withVat(plan.monthly))} con IVA del 21 % al mes.`}
                </p>
                <p className="mt-3 text-sm">{plan.blurb}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-4 pb-16">
          <h2 className="font-display text-3xl text-blue">Preguntas cortas</h2>
          <dl className="mt-4 space-y-4">
            {[
              ["¿Se publica solo?", "No. Cada envío pide una confirmación tuya, aunque ya estuviera programado."],
              ["¿Pedís la tarjeta para probar?", "No. La muestra son 3 publicaciones aprobables, sin tarjeta."],
              ["¿Y si la web no cuenta lo suficiente?", "Te lo decimos y te pedimos que lo completes. No rellenamos huecos con suposiciones."],
            ].map(([q, a]) => (
              <div key={q}>
                <dt className="font-medium">{q}</dt>
                <dd className="text-muted">{a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <footer className="border-t border-line px-4 py-6 text-sm text-muted">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap gap-4">
          <span>BexIA, un servicio de AsExIA</span>
          <Link to="/privacidad" className="text-blue">
            Privacidad y condiciones
          </Link>
          <Link to="/mapa" className="text-blue">
            Mapa de producto
          </Link>
        </div>
      </footer>
    </div>
  );
}
