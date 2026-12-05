import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/bexia/button";
import { useBexia, useHydrated } from "@/lib/bexia/store";

function writeCookie(value: string) {
  document.cookie = `bexia_consent=${encodeURIComponent(value)}; Max-Age=31536000; Path=/; SameSite=Lax`;
}

export function CookieNotice() {
  const ready = useHydrated();
  const decided = useBexia((state) => Boolean(state.consents?.cookiesAt));
  const setConsent = useBexia((state) => state.setConsent);
  const [treatment, setTreatment] = useState(false);
  const [commercial, setCommercial] = useState(false);
  if (!ready || decided) return null;

  function accept() {
    if (!treatment) return;
    setConsent({ cookies: true, terms: true, privacy: true, marketing: commercial });
    writeCookie(commercial ? "tratamiento+comercial" : "tratamiento");
  }

  function necessaryOnly() {
    setConsent({ cookies: true, privacy: false, marketing: false });
    writeCookie("necesarias");
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card p-4 shadow-lg md:bottom-4 md:left-auto md:right-4 md:max-w-md md:rounded-2xl md:border">
      <p className="font-medium text-blue">Cookies y datos</p>
      <p className="mt-2 text-sm text-muted">
        Las cookies necesarias recuerdan el diagnóstico y la cita en este dispositivo. El tratamiento de datos hace falta para guardarlos. Los envíos comerciales son aparte y no vienen marcados.
      </p>
      <label className="mt-3 flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 size-5" checked={treatment} onChange={(event) => setTreatment(event.target.checked)} />
        <span>Acepto el tratamiento de los datos del diagnóstico y de la cita.</span>
      </label>
      <label className="mt-2 flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 size-5" checked={commercial} onChange={(event) => setCommercial(event.target.checked)} />
        <span>Acepto envíos comerciales. Es opcional.</span>
      </label>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <Button type="button" disabled={!treatment} onClick={accept}>
          Aceptar
        </Button>
        <Button type="button" variant="quiet" onClick={necessaryOnly}>
          Solo necesarias
        </Button>
      </div>
      <Link to="/privacidad" className="mt-3 inline-block text-sm text-blue">
        Ver privacidad
      </Link>
    </div>
  );
}
