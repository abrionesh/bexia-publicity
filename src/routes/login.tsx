import { createFileRoute, Link, Navigate, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Logo } from "@/components/bexia/frame";
import { Button } from "@/components/bexia/button";
import { authClient, signIn } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { fieldClass } from "@/lib/bexia/labels";
import { useBexia } from "@/lib/bexia/store";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function human(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("popup") || lower.includes("pop-up")) {
    return "El navegador ha bloqueado la ventana de Google. Permite ventanas emergentes e inténtalo de nuevo.";
  }
  if (lower.includes("cancel")) return "Has cerrado el acceso con Google antes de terminar.";
  if (lower.includes("exist")) return "Ya hay una cuenta con ese correo. Entra con la contraseña.";
  if (lower.includes("password") || lower.includes("invalid")) return "Correo o contraseña incorrectos, o la contraseña tiene menos de 8 caracteres.";
  if (lower.includes("origin")) return "No se ha podido abrir el acceso desde esta ventana. Recarga e inténtalo otra vez.";
  return "No se ha podido entrar. Revisa los datos e inténtalo de nuevo.";
}

function LoginPage() {
  const { user, isPending } = useCurrentUserState();
  const navigate = useNavigate();
  const setConsent = useBexia((state) => state.setConsent);
  const alta = useRouterState({ select: (state) => state.location.searchStr.includes("alta=1") });
  const [mode, setMode] = useState<"entrar" | "crear">(alta ? "crear" : "entrar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (isPending) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="h-8 w-40 rounded-full bg-paper-2" />
      </main>
    );
  }
  if (user) return <Navigate to="/cuenta" />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (mode === "crear" && !privacy) {
      setError("Para crear la cuenta hace falta aceptar la privacidad.");
      return;
    }
    setBusy(true);
    try {
      const result =
        mode === "crear"
          ? await authClient.signUp.email({ email, password, name: name || email })
          : await authClient.signIn.email({ email, password });
      if (result.error) {
        setError(human(result.error.message ?? ""));
        return;
      }
      if (mode === "crear") setConsent({ privacy: true, terms: true });
      await navigate({ to: "/cuenta" });
    } catch (caught) {
      setError(human(caught instanceof Error ? caught.message : ""));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 py-8">
      <Logo />
      <h1 className="mt-8 font-display text-4xl text-blue">{mode === "crear" ? "Guarda tu mes" : "Entra en tu cuenta"}</h1>
      <p className="mt-3">Puedes ver el contenido antes de crear la cuenta. El acceso sirve para no perder el trabajo.</p>
      <Button
        className="mt-6 w-full"
        variant="quiet"
        onClick={() => {
          void signIn("grok-google", { callbackURL: "/cuenta" }).catch((caught) => {
            setError(human(caught instanceof Error ? caught.message : ""));
          });
        }}
      >
        Continuar con Google
      </Button>
      <form onSubmit={(event) => void submit(event)} className="mt-6 space-y-3">
        {mode === "crear" ? (
          <label className="block text-sm font-medium">
            Nombre
            <input className={`${fieldClass} mt-1`} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
          </label>
        ) : null}
        <label className="block text-sm font-medium">
          Correo
          <input
            className={`${fieldClass} mt-1`}
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="block text-sm font-medium">
          Contraseña
          <input
            className={`${fieldClass} mt-1`}
            type="password"
            required
            minLength={8}
            autoComplete={mode === "crear" ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {mode === "crear" ? (
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1 size-5" checked={privacy} onChange={(event) => setPrivacy(event.target.checked)} />
            <span>
              Acepto la <Link to="/privacidad" className="text-blue">privacidad y las condiciones</Link>.
            </span>
          </label>
        ) : null}
        {error ? (
          <p className="text-sm text-coral" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Un momento…" : mode === "crear" ? "Crear cuenta" : "Entrar"}
        </Button>
      </form>
      <button type="button" className="mt-4 text-left text-sm text-blue" onClick={() => setMode(mode === "crear" ? "entrar" : "crear")}>
        {mode === "crear" ? "Ya tengo cuenta" : "Crear una cuenta"}
      </button>
      <Link to="/brief" className="mt-6 text-sm text-muted">
        Seguir sin cuenta
      </Link>
    </main>
  );
}
