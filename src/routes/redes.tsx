import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Facebook, Instagram } from "lucide-react";
import { Frame } from "@/components/bexia/frame";
import { Button, buttonVariants } from "@/components/bexia/button";
import { useBexia } from "@/lib/bexia/store";
import type { Channel } from "@/lib/bexia/types";

export const Route = createFileRoute("/redes")({
  component: RedesPage,
});

const permissions = [
  "Publicar solo el contenido que confirmes en cada ocasión.",
  "Ver el nombre de la cuenta profesional o de la página.",
  "No pedimos mensajes privados, lista de amistades ni acceso a anuncios.",
];

function RedesPage() {
  const file = useBexia((state) => state.files.find((item) => item.id === state.activeId) ?? state.files[0]!);
  const connect = useBexia((state) => state.connect);
  const disconnect = useBexia((state) => state.disconnect);
  const approved = file.posts.some((post) => post.status !== "borrador");
  const [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState("");

  function onConnect(channel: Channel) {
    const result = connect(channel);
    setMessage(result.ok ? "Conexión de demostración guardada. No hay token real." : result.reason ?? "No se ha conectado.");
  }

  return (
    <Frame>
      <p className="text-sm font-medium uppercase tracking-wide text-coral">Redes</p>
      <h1 className="mt-2 font-display text-4xl text-blue">Las redes, después de aprobar</h1>
      <p className="mt-3">
        Instagram, Facebook, TikTok y la ficha de Google. En esta demostración no hay token real. Ves qué se pediría y qué no.
      </p>
      {!approved ? (
        <div className="mt-6 rounded-2xl bg-mist px-4 py-4">
          <p>Primero aprueba al menos una publicación. Así conectas las redes cuando ya has visto el contenido.</p>
          <Link to="/banco" className={`${buttonVariants()} mt-4`}>
            Ir a revisar
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
            {permissions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <label className="mt-4 flex items-start gap-3 rounded-2xl bg-card p-4 text-sm">
            <input type="checkbox" className="mt-1 size-5 accent-blue" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
            <span>Entiendo que BexIA solo publicará lo que yo confirme en cada ocasión.</span>
          </label>
          <div className="mt-4 space-y-3">
            <Network
              icon={<Instagram className="size-5" aria-hidden="true" />}
              name="Instagram"
              on={file.networks.instagram}
              disabled={!accepted}
              onConnect={() => onConnect("instagram")}
              onDisconnect={() => disconnect("instagram")}
            />
            <Network
              icon={<Facebook className="size-5" aria-hidden="true" />}
              name="Facebook"
              on={Boolean(file.networks.facebook)}
              disabled={!accepted}
              onConnect={() => onConnect("facebook")}
              onDisconnect={() => disconnect("facebook")}
            />
            <Network
              name="TikTok"
              on={Boolean(file.networks.tiktok)}
              disabled={!accepted}
              onConnect={() => onConnect("tiktok")}
              onDisconnect={() => disconnect("tiktok")}
            />
            <Network
              name="Ficha de Google"
              on={Boolean(file.networks.google)}
              disabled={!accepted}
              onConnect={() => onConnect("google")}
              onDisconnect={() => disconnect("google")}
            />
          </div>
          {message ? <p className="mt-4 text-sm">{message}</p> : null}
        </>
      )}
    </Frame>
  );
}

function Network({
  icon,
  name,
  on,
  disabled,
  onConnect,
  onDisconnect,
}: {
  icon?: ReactNode;
  name: string;
  on: boolean;
  disabled: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  return (
    <article className="rounded-2xl border border-line bg-card p-4">
      <div className="flex items-center gap-2 font-medium text-blue">
        {icon}
        {name}
      </div>
      <p className="mt-2 text-sm text-muted">{on ? "Conectada en demostración." : "Sin conectar."}</p>
      {on ? (
        <Button className="mt-3" variant="quiet" onClick={onDisconnect}>
          Desconectar
        </Button>
      ) : (
        <Button className="mt-3" disabled={disabled} onClick={onConnect}>
          Conectar {name}
        </Button>
      )}
    </article>
  );
}
