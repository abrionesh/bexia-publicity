import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { ConfirmDialog } from "@/components/bexia/dialog";
import { formatEuro, PLANS, withVat } from "@/lib/bexia/plans";
import { useBexia } from "@/lib/bexia/store";
import type { PlanId } from "@/lib/bexia/types";

export const Route = createFileRoute("/planes")({
  component: PlanesPage,
});

function PlanesPage() {
  const current = useBexia((state) => state.plan);
  const setPlan = useBexia((state) => state.setPlan);
  const [pick, setPick] = useState<PlanId | null>(null);
  const chosen = PLANS.find((plan) => plan.id === pick);

  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Precio</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Lo que cuesta, con IVA</h1>
      <p className="mt-3">
        No cobramos antes de que veas una muestra útil. La muestra no pide tarjeta. La renovación es mensual y no hay permanencia.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ink">
        <li>Si cancelas, sigues con el plan hasta el final del periodo ya pagado.</li>
        <li>Reembolso íntegro en 14 días si todavía no has publicado ninguna pieza.</li>
        <li>Si ya se publicó alguna, ese periodo no se reembolsa.</li>
        <li>En esta demostración no se cobra nada ni se pide tarjeta.</li>
      </ul>
      <div className="mt-6 space-y-3">
        {PLANS.map((plan) => (
          <article key={plan.id} className="rounded-2xl border border-line bg-card p-4">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-3xl text-blue">{plan.name}</h2>
              {current === plan.id ? <span className="text-sm text-sage">Plan actual</span> : null}
            </div>
            <p className="mt-2 font-display text-4xl tabular-nums">{plan.monthly === 0 ? "0 €" : formatEuro(plan.monthly)}</p>
            <p className="text-sm text-muted">
              {plan.monthly === 0
                ? "Sin IVA, porque no hay cobro."
                : `+ IVA 21 % · ${formatEuro(withVat(plan.monthly))} al mes, impuestos incluidos.`}
            </p>
            <p className="mt-3">{plan.blurb}</p>
            <p className="mt-1 text-sm text-muted">
              Hasta {plan.approvals} aprobaciones y {plan.brands === 1 ? "una marca" : `${plan.brands} marcas`}.
            </p>
            <Button className="mt-4" variant={current === plan.id ? "quiet" : "primary"} onClick={() => setPick(plan.id)}>
              {plan.monthly === 0 ? "Usar la muestra" : "Ver este plan"}
            </Button>
          </article>
        ))}
      </div>
      <ConfirmDialog
        open={Boolean(chosen)}
        title={chosen ? `Activar ${chosen.name}` : ""}
        body={
          chosen
            ? chosen.monthly === 0
              ? "Vuelves a la muestra. Lo ya aprobado sigue guardado, pero no podrás aprobar más de 3."
              : `${formatEuro(chosen.monthly)} al mes más IVA, ${formatEuro(withVat(chosen.monthly))} en total. Se renovaría cada mes hasta cancelar. En el servicio real el cobro lo haría Stripe, con factura española. Aquí no se cobra.`
            : ""
        }
        confirmLabel="Activar en demostración"
        checkLabel="Entiendo que hoy no hay cobro y que, en el servicio real, se renovaría hasta que cancele."
        onClose={() => setPick(null)}
        onConfirm={() => {
          if (chosen) setPlan(chosen.id);
          setPick(null);
        }}
      />
    </Frame>
  );
}
