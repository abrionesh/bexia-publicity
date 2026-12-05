import { useMemo, useState } from "react";
import { Button } from "@/components/bexia/button";
import { polishDraft } from "@/lib/bexia/ai/desk.functions";
import { normalizeAi, planCalls } from "@/lib/bexia/ai/catalog";
import { TEMPLATES } from "@/lib/bexia/engine";
import { fieldClass } from "@/lib/bexia/labels";
import { useBexia } from "@/lib/bexia/store";

export function DraftTools({ postId }: { postId: string }) {
  const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]!);
  const aiRaw = useBexia((state) => state.ai);
  const ai = useMemo(() => normalizeAi(aiRaw), [aiRaw]);
  const setAi = useBexia((state) => state.setAi);
  const applyTemplate = useBexia((state) => state.applyTemplate);
  const applyModelText = useBexia((state) => state.applyModelText);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const post = file.posts.find((item) => item.id === postId);
  const brand = file.brand;
  if (!post || !brand || post.status === "publicado") return null;

  const templates = TEMPLATES.filter((item) => item.block === post.block);
  const selected = templates.some((item) => item.id === post.templateId) ? post.templateId! : ai.defaults[post.block];
  const route = planCalls({
    order: ai.order,
    enabled: ai.enabled,
    allowPaid: ai.allowPaid,
    paused: ai.paused,
    hasXai: true,
    hasGroq: ai.groqKey.length > 10,
    hasGemini: ai.geminiKey.length > 10,
    dayCalls: ai.ledger?.dayCalls ?? 0,
    dailyCap: ai.dailyCap,
    spentMicro: ai.ledger?.microEur ?? 0,
    budgetMicro: ai.budgetMicroEur,
    maxOutput: ai.maxOutput,
  });

  async function polish() {
    const current = templates.find((item) => item.id === selected);
    setBusy(true);
    setMessage("");
    try {
      const result = await polishDraft({
        data: {
          name: brand!.name,
          sector: brand!.sectorLabel,
          sensitive: brand!.sensitive,
          valueProp: brand!.valueProp,
          service: brand!.services[0] ?? "",
          audience: brand!.audience,
          zone: brand!.zone,
          cta: brand!.cta,
          tone: brand!.tone,
          channel: post!.channel,
          block: post!.block,
          templateName: current?.name ?? "Plantilla",
          draftHook: post!.hook,
          draftCaption: post!.caption,
          order: ai.order,
          enabled: Object.entries(ai.enabled)
            .filter(([, on]) => on)
            .map(([id]) => id),
          allowPaid: ai.allowPaid,
          paused: ai.paused,
          dailyCap: ai.dailyCap,
          maxOutput: ai.maxOutput,
          budgetMicroEur: ai.budgetMicroEur,
          groqKey: ai.groqKey,
          geminiKey: ai.geminiKey,
        },
      });
      setAi({ ledger: result.ledger, lastNote: result.ok ? result.note : result.message });
      if (!result.ok) {
        setMessage(result.message);
        return;
      }
      applyModelText(post!.id, {
        hook: result.hook,
        caption: result.caption,
        cta: result.cta,
        modelId: result.modelId,
      });
      setMessage(result.note);
    } catch {
      setMessage("Entra en la cuenta para llamar a un modelo. La plantilla no gasta y no pide cuenta.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 rounded-2xl border border-line bg-card p-4">
      <p className="text-sm font-medium">Cómo se redacta esta pieza</p>
      <p className="mt-1 text-sm text-muted">La plantilla no llama a nadie y no tiene coste. Pulir el texto pide una redacción nueva y se detiene en el primer modelo disponible.</p>
      <label className="mt-3 block text-sm font-medium">
        Plantilla
        <select
          className={`${fieldClass} mt-1`}
          value={selected}
          onChange={(event) => {
            applyTemplate(post.id, event.target.value);
            setMessage("Plantilla aplicada. 0 €.");
          }}
        >
          {templates.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <Button
          variant="quiet"
          disabled={busy}
          onClick={() => {
            applyTemplate(post.id, selected);
            setMessage("Plantilla aplicada. 0 €.");
          }}
        >
          Aplicar plantilla
        </Button>
        <Button variant="quiet" disabled={busy || Boolean(route.blocked)} onClick={() => void polish()}>
          {busy ? "Un momento…" : "Pulir el texto"}
        </Button>
      </div>
      {route.blocked ? <p className="mt-2 text-sm text-muted">{route.blocked}</p> : null}
      {message ? (
        <p className="mt-2 text-sm text-blue" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
