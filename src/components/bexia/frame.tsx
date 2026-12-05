import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, CalendarDays, Library, Link2, Menu, X } from "lucide-react";
import { formatEur } from "@/lib/bexia/ai/catalog";
import { planById } from "@/lib/bexia/plans";
import { useBexia, useHydrated } from "@/lib/bexia/store";
import { cn } from "@/lib/cn";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

const mainNav = [
  { to: "/brief", label: "Brief", icon: Link2 },
  { to: "/banco", label: "Banco", icon: Library },
  { to: "/buzon", label: "Buzón", icon: CalendarDays },
] as const;

const moreNav = [
  { to: "/planes", label: "Planes y precios" },
  { to: "/redes", label: "Redes" },
  { to: "/cuenta", label: "Cuenta" },
  { to: "/ayuda", label: "Ayuda" },
  { to: "/privacidad", label: "Privacidad" },
] as const;

const teamNav = [
  { to: "/administracion", label: "Administración" },
  { to: "/mapa", label: "Mapa de producto" },
  { to: "/asexia", label: "Panel AsExIA" },
] as const;

function isCurrent(path: string, href: string) {
  if (href === "/brief") return path === "/brief" || path === "/marca";
  return path === href || path.startsWith(`${href}/`);
}

export function PublicHeader() {
  const { user } = useCurrentUserState();
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
      <Logo />
      <nav className="flex items-center gap-4 text-sm">
        <Link to="/planes" className="text-blue">
          Precios
        </Link>
        <Link to="/ayuda" className="text-blue">
          Ayuda
        </Link>
        <Link to={user ? "/cuenta" : "/login"} className="font-medium text-blue">
          {user ? "Cuenta" : "Entrar"}
        </Link>
      </nav>
    </header>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("inline-flex items-baseline", className)}>
      <span className="font-display text-3xl tracking-tight text-blue">Bex</span>
      <span className="font-display text-3xl tracking-tight text-coral">IA</span>
    </Link>
  );
}

function AccountChip() {
  const ready = useHydrated();
  const { user, isPending } = useCurrentUserState();
  if (!ready || isPending) return <span className="inline-block h-8 w-16 rounded-full bg-paper-2" />;
  if (user) {
    return (
      <Link to="/cuenta" className="text-sm font-medium text-blue">
        Cuenta
      </Link>
    );
  }
  return (
    <Link to="/login" className="text-sm font-medium text-blue">
      Entrar
    </Link>
  );
}

export function Frame({ children, step }: { children: ReactNode; step?: 1 | 2 | 3 }) {
  const ready = useHydrated();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const plan = useBexia((state) => state.plan);
  const spent = useBexia((state) => state.ai?.ledger?.microEur ?? 0);
  const notices = useBexia((state) => state.notices);
  const files = useBexia((state) => state.files);
  const activeId = useBexia((state) => state.activeId);
  const setActive = useBexia((state) => state.setActive);
  const markRead = useBexia((state) => state.markNoticesRead);
  const [more, setMore] = useState(false);
  const [bell, setBell] = useState(false);
  const unread = ready ? notices.filter((notice) => !notice.read).length : 0;

  return (
    <div className="min-h-screen">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-3 focus:py-2"
      >
        Saltar al contenido
      </a>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col overflow-y-auto border-r border-line bg-card px-4 pt-6 pb-24 md:flex">
        <Logo />
        <p className="mt-4 text-sm text-muted">Nada se publica sin tu sí.</p>
        <nav className="mt-8 flex flex-col gap-1" aria-label="Principal">
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isCurrent(path, item.to) ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-xl px-3 text-base",
                isCurrent(path, item.to) ? "bg-blue text-paper" : "text-ink hover:bg-mist",
              )}
            >
              <item.icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-1 text-sm">
          {moreNav.map((item) => (
            <Link key={item.to} to={item.to} className="min-h-11 rounded-xl px-3 py-2 text-muted hover:bg-mist hover:text-ink">
              {item.label}
            </Link>
          ))}
        </div>
        <details className="mt-4">
          <summary className="min-h-11 cursor-pointer list-none rounded-xl px-3 py-2 text-sm text-muted hover:bg-mist">
            Para el equipo
          </summary>
          <p className="px-3 pb-2 text-sm text-muted">No hace falta para revisar ni publicar.</p>
          <div className="flex flex-col gap-1 text-sm">
            {teamNav.map((item) => (
              <Link key={item.to} to={item.to} className="min-h-11 rounded-xl px-3 py-2 text-muted hover:bg-mist hover:text-ink">
                {item.label}
              </Link>
            ))}
          </div>
          <Link to="/administracion" className="mt-1 block rounded-xl px-3 py-2 text-sm text-muted hover:bg-mist hover:text-ink">
            <span className="block font-medium text-ink">Coste de los modelos</span>
            <span className="block">{formatEur(ready ? spent : 0)} este mes. No es un cargo a tu tarjeta.</span>
          </Link>
        </details>
        <p className="mt-auto rounded-xl bg-mist px-3 py-2 text-sm text-blue">Plan {planById(ready ? plan : "gratis").name}</p>
      </aside>
      <div className="md:pl-60">
        <header className="flex items-center justify-between px-4 py-3 md:px-8">
          <Logo className="md:hidden" />
          <div className="ml-auto flex items-center gap-3">
            {ready && files.length > 1 ? (
              <label className="text-sm text-muted">
                <span className="sr-only">Marca activa</span>
                <select
                  className="min-h-11 rounded-xl border border-line bg-card px-2"
                  value={activeId}
                  onChange={(event) => setActive(event.target.value)}
                >
                  {files.map((file) => (
                    <option key={file.id} value={file.id}>
                      {file.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <button
              type="button"
              className="relative grid size-11 place-items-center rounded-full hover:bg-mist"
              aria-label={unread ? `${unread} avisos sin leer` : "Avisos"}
              onClick={() => {
                setBell(true);
                markRead();
              }}
            >
              <Bell className="size-5" />
              {unread > 0 ? <span className="absolute right-2 top-2 size-2 rounded-full bg-coral" /> : null}
            </button>
            <AccountChip />
            <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-mist md:hidden" aria-label="Más secciones" onClick={() => setMore(true)}>
              <Menu className="size-5" />
            </button>
          </div>
        </header>
        <main id="contenido" className="mx-auto w-full max-w-3xl px-4 pb-28 pt-2 md:px-8 md:pb-16">
          {step ? <StepRail step={step} /> : null}
          {ready ? children : <Skeleton />}
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-card md:hidden" aria-label="Móvil">
        {mainNav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={cn(
              "flex min-h-14 flex-col items-center justify-center gap-1 text-xs",
              isCurrent(path, item.to) ? "text-blue" : "text-muted",
            )}
          >
            <item.icon className="size-5" aria-hidden="true" />
            {item.label}
          </Link>
        ))}
        <button type="button" className="flex min-h-14 flex-col items-center justify-center gap-1 text-xs text-muted" onClick={() => setMore(true)}>
          <Menu className="size-5" aria-hidden="true" />
          Más
        </button>
      </nav>
      {more ? (
        <div className="fixed inset-0 z-40 bg-blue-deep/50 md:hidden" onClick={() => setMore(false)}>
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-card p-5" onClick={(event) => event.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-2xl text-blue">Más</h2>
              <button type="button" aria-label="Cerrar" className="grid size-11 place-items-center" onClick={() => setMore(false)}>
                <X className="size-5" />
              </button>
            </div>
            <div className="flex flex-col">
              {moreNav.map((item) => (
                <Link key={item.to} to={item.to} className="min-h-11 py-2 text-lg" onClick={() => setMore(false)}>
                  {item.label}
                </Link>
              ))}
              <p className="mt-4 text-sm text-muted">Para el equipo. No hace falta para revisar ni publicar.</p>
              {teamNav.map((item) => (
                <Link key={item.to} to={item.to} className="min-h-11 py-2 text-lg text-muted" onClick={() => setMore(false)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
      {bell ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-blue-deep/50 p-4 sm:items-center" onClick={() => setBell(false)}>
          <div className="max-h-[70vh] w-full max-w-md overflow-auto rounded-2xl bg-card p-5" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl text-blue">Avisos</h2>
              <button type="button" aria-label="Cerrar" className="grid size-11 place-items-center" onClick={() => setBell(false)}>
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-muted">
              En el servicio real también llegarían por correo. Aquí puedes leerlos igual. No hemos enviado ningún email.
            </p>
            <ul className="mt-4 space-y-3">
              {notices.length === 0 ? <li className="text-sm text-muted">Todavía no hay avisos.</li> : null}
              {notices.map((notice) => (
                <li key={notice.id} className="rounded-xl bg-paper p-3">
                  <p className="font-medium">{notice.title}</p>
                  <p className="text-sm text-muted">{notice.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function StepRail({ step }: { step: 1 | 2 | 3 }) {
  const steps = ["Brief", "Banco", "Buzón"];
  return (
    <ol className="mb-6 flex gap-2 text-sm" aria-label="Método BBB">
      {steps.map((label, index) => (
        <li
          key={label}
          className={cn(
            "flex min-h-9 flex-1 items-center justify-center rounded-full",
            index + 1 === step ? "bg-blue text-paper" : "bg-paper-2 text-muted",
          )}
          aria-current={index + 1 === step ? "step" : undefined}
        >
          {index + 1}. {label}
        </li>
      ))}
    </ol>
  );
}

function Skeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="h-8 w-2/3 rounded-full bg-paper-2" />
      <div className="h-28 rounded-2xl bg-paper-2" />
      <div className="h-11 w-40 rounded-full bg-paper-2" />
    </div>
  );
}
