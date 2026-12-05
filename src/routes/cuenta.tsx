import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { ConfirmDialog } from "@/components/bexia/dialog";
import { UserButton } from "@/lib/auth/gates";
import { SignInGate } from "@/lib/auth/gates";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { planById } from "@/lib/bexia/plans";
import { useBexia } from "@/lib/bexia/store";
import { deleteWorkspace, loadWorkspace, saveWorkspace } from "@/lib/bexia/workspace.functions";

export const Route = createFileRoute("/cuenta")({
  component: CuentaPage,
});

function CuentaPage() {
  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Cuenta</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Tus datos, a la vista</h1>
      <SignInGate
        fallback={
          <div className="mt-4">
            <p>Puedes probar el mes sin cuenta. Para guardarlo y volver otro día, entra con correo o Google.</p>
            <Link to="/login" className="mt-4 inline-flex min-h-11 items-center font-medium text-blue">
              Guardar con correo o Google
            </Link>
          </div>
        }
      >
        <SignedInAccount />
      </SignInGate>
    </Frame>
  );
}

function SignedInAccount() {
  const user = useCurrentUser();
  const plan = useBexia((state) => state.plan);
  const consents = useBexia((state) => state.consents);
  const setConsent = useBexia((state) => state.setConsent);
  const cloudSavedAt = useBexia((state) => state.cloudSavedAt);
  const markCloudSaved = useBexia((state) => state.markCloudSaved);
  const replaceFromCloud = useBexia((state) => state.replaceFromCloud);
  const wipe = useBexia((state) => state.wipe);
  const addBrand = useBexia((state) => state.addBrand);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [askDelete, setAskDelete] = useState(false);

  async function save() {
    if (!consents.privacy || !consents.terms) {
      setMessage("Acepta privacidad y condiciones para guardar la cuenta.");
      return;
    }
    setBusy(true);
    try {
      const result = await saveWorkspace({ data: useBexia.getState().cloudPayload() });
      markCloudSaved(result.savedAt);
      useBexia.getState().track("datos_guardados");
      setMessage("Guardado en tu cuenta. No se usa para entrenar modelos.");
    } catch {
      setMessage("No se ha podido guardar. Comprueba que sigues dentro de la cuenta.");
    } finally {
      setBusy(false);
    }
  }

  async function load() {
    setBusy(true);
    try {
      const result = await loadWorkspace();
      if (!result.payload) {
        setMessage("Esta cuenta todavía no tiene una copia guardada.");
        return;
      }
      replaceFromCloud(result.payload);
      setMessage("Hemos traído la copia de tu cuenta. Sustituye lo que veías en este dispositivo.");
    } catch {
      setMessage("No se ha podido traer la copia.");
    } finally {
      setBusy(false);
    }
  }

  function download() {
    const blob = new Blob([JSON.stringify(useBexia.getState().cloudPayload(), null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "bexia-mis-datos.json";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div className="mt-4 space-y-4">
      <div className="rounded-2xl border border-line bg-card p-4">
        <UserButton />
        <p className="mt-2 text-sm text-muted">{user?.primaryEmail ?? "Sesión iniciada"}</p>
        <p className="text-sm">Plan {planById(plan).name}</p>
        {cloudSavedAt ? <p className="text-sm text-muted">Última copia: {new Date(cloudSavedAt).toLocaleString("es-ES")}</p> : null}
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 size-5" checked={consents.terms} onChange={(event) => setConsent({ terms: event.target.checked })} />
        <span>Acepto las condiciones: revisión humana antes de publicar, sin promesas de resultados.</span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          className="mt-1 size-5"
          checked={consents.privacy}
          onChange={(event) => setConsent({ privacy: event.target.checked })}
        />
        <span>He leído cómo se tratan los datos de mi negocio y acepto guardarlos en mi cuenta.</span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          className="mt-1 size-5"
          checked={consents.marketing}
          onChange={(event) => setConsent({ marketing: event.target.checked })}
        />
        <span>Quiero novedades por correo. Es opcional y no afecta al servicio.</span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          className="mt-1 size-5"
          checked={consents.aiTraining}
          onChange={(event) => setConsent({ aiTraining: event.target.checked })}
        />
        <span>Permitir que mis textos se usen para entrenar modelos. Viene apagado. En esta demostración no se envían a ningún entrenamiento.</span>
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button onClick={() => void save()} disabled={busy}>
          Guardar en mi cuenta
        </Button>
        <Button variant="quiet" onClick={() => void load()} disabled={busy}>
          Traer la copia guardada
        </Button>
        <Button variant="quiet" onClick={download}>
          Descargar mis datos
        </Button>
      </div>
      <p className="text-sm text-muted">La descarga incluye marca, textos, avisos y consentimientos. No incluye tu contraseña.</p>
      {plan === "pro" ? (
        <Button
          variant="quiet"
          onClick={() => {
            const result = addBrand();
            setMessage(result.ok ? "Nueva marca lista. Pega su web en Brief." : result.reason ?? "No se ha podido crear.");
          }}
        >
          Añadir otra marca
        </Button>
      ) : (
        <p className="text-sm text-muted">El plan Pro permite hasta tres marcas.</p>
      )}
      {message ? <p className="text-sm">{message}</p> : null}
      <Button variant="danger" onClick={() => setAskDelete(true)}>
        Eliminar mis datos de BexIA
      </Button>
      <ConfirmDialog
        open={askDelete}
        title="Eliminar datos"
        body="Se borra la marca, las publicaciones y los consentimientos de este dispositivo y de tu cuenta. La cuenta de acceso sigue existiendo: si quieres cerrarla también, escríbenos desde Ayuda."
        confirmLabel="Borrar datos"
        danger
        checkLabel="Entiendo que no se puede deshacer."
        onClose={() => setAskDelete(false)}
        onConfirm={() => {
          void deleteWorkspace()
            .catch(() => undefined)
            .finally(() => {
              wipe();
              setAskDelete(false);
              setMessage("Datos borrados de este dispositivo. Si la copia de la cuenta no se pudo alcanzar, escríbenos desde Ayuda.");
            });
        }}
      />
    </div>
  );
}
