import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader } from "@/components/bexia/frame";
import { buttonVariants } from "@/components/bexia/button";
import { PostCard } from "@/components/bexia/post-card";
import { createMonth, sampleBrand } from "@/lib/bexia/engine";
import { BLOCKS, CHANNEL_LABEL, FORMAT_LABEL } from "@/lib/bexia/labels";

export const Route = createFileRoute("/ejemplo")({
  component: EjemploPage,
});

function EjemploPage() {
  const brand = sampleBrand();
  const posts = createMonth(brand, "preview", 20);
  const first = posts[0]!;

  return (
    <div>
      <PublicHeader />
      <main id="contenido" className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6">
        <p className="text-sm font-medium uppercase tracking-wide text-coral">Mes de ejemplo</p>
        <h1 className="mt-2 font-display text-4xl text-blue md:text-5xl">Así se ve un mes de Obrador La Miga.</h1>
        <p className="mt-3 max-w-2xl text-lg">
          Este obrador no existe. Son 20 borradores para que veas el tono antes de pegar tu web. En la muestra puedes aprobar 3. Con un plan, el mes entero. Nada de esto se publica.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/brief" className={`${buttonVariants({ size: "lg" })} w-full sm:w-auto`}>
            Pegar la web de mi negocio
          </Link>
          <Link to="/brief" search={{ demo: true }} className={`${buttonVariants({ size: "lg", variant: "quiet" })} w-full sm:w-auto`}>
            Usar este ejemplo
          </Link>
        </div>
        <p className="mt-3 text-sm text-muted">
          Usar el ejemplo abre el resumen para que lo confirmes. No sustituye a tu negocio.
        </p>

        <section className="mt-10 grid items-start gap-8 md:grid-cols-[minmax(0,20rem)_1fr]">
          <div>
            <p className="mb-2 text-sm text-muted">Así se ve una pieza. El resto del mes está al lado.</p>
            <PostCard post={first} name={brand.name} zone={brand.zone} />
          </div>
          <div className="space-y-8">
            {BLOCKS.map((block) => {
              const group = posts.filter((post) => post.block === block.id);
              return (
                <section key={block.id}>
                  <h2 className="font-display text-3xl text-blue">{block.title}</h2>
                  <p className="mt-1 text-sm text-muted">{block.line}</p>
                  <ol className="mt-3 space-y-3">
                    {group.map((post, index) => (
                      <li key={post.id} className="rounded-2xl border border-line bg-card px-4 py-3">
                        <p className="text-sm text-muted">
                          {index + 1}. {CHANNEL_LABEL[post.channel]} · {FORMAT_LABEL[post.format]}
                        </p>
                        <h3 className="mt-1 font-medium text-ink">{post.hook}</h3>
                        <p className="mt-2 whitespace-pre-wrap text-sm text-ink">{post.caption}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
