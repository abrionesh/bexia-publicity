import { useEffect, useState } from "react";
import { Button } from "./button";

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  onConfirm,
  onClose,
  danger = false,
  checkLabel,
  extraLabel,
  onExtra,
}: {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
  danger?: boolean;
  checkLabel?: string;
  extraLabel?: string;
  onExtra?: () => void;
}) {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (open) setChecked(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-blue-deep/50 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="w-full max-w-md rounded-2xl bg-card p-5 text-ink shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="dialog-title" className="font-display text-3xl text-blue">
          {title}
        </h2>
        <p className="mt-2 text-base text-ink">{body}</p>
        {checkLabel ? (
          <label className="mt-4 flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              className="mt-1 size-5 accent-blue"
              checked={checked}
              onChange={(event) => setChecked(event.target.checked)}
            />
            <span>{checkLabel}</span>
          </label>
        ) : null}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button variant="quiet" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant={danger ? "danger" : "primary"} disabled={Boolean(checkLabel) && !checked} onClick={onConfirm}>
            {confirmLabel}
          </Button>
          {extraLabel && onExtra ? (
            <Button variant="quiet" onClick={onExtra}>
              {extraLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
