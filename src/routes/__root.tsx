import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { GenerationRunner } from "@/components/bexia/runner";
import { Claudia } from "@/components/bexia/claudia";
import { CookieNotice } from "@/components/bexia/cookies";
import appCss from "../styles.css?url";

const APP_NAME = "BexIA";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Pega la web de tu negocio o busca por el nombre si no tienes web. Revisas 20 borradores al mes. En la muestra apruebas 3, sin tarjeta. Nada se publica sin tu aprobación.",
      },
      { name: "theme-color", content: "#0E3A5B" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Outfit:wght@400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="es" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <GenerationRunner />
          <Claudia />
          <CookieNotice />
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
