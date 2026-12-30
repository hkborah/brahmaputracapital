import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-admiral px-4">
      <div className="max-w-md text-center">
        <h1 className="!text-gold !text-7xl">404</h1>
        <h2 className="mt-4 !text-white">Page not found</h2>
        <p className="mt-2 text-sm text-white/60">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-gold">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-admiral px-4">
      <div className="max-w-md text-center">
        <h1 className="!text-white !text-2xl">This page didn't load</h1>
        <p className="mt-2 text-sm text-white/60">
          Something went wrong on our end. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-gold"
          >
            Try again
          </button>
          <a href="/" className="btn-outline !text-white">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Brahmaputra Capital — Connecting Local Capital to Local Enterprise" },
      {
        name: "description",
        content:
          "Assam's first direct-equity platform for revenue-generating MSMEs. Vetted deal flow for HNIs and family offices; institutional growth equity for MSMEs.",
      },
      { name: "author", content: "Brahmaputra Capital" },
      { property: "og:site_name", content: "Brahmaputra Capital" },
      { property: "og:title", content: "Brahmaputra Capital — Connecting Local Capital to Local Enterprise" },
      {
        property: "og:description",
        content:
          "Assam's first direct-equity platform for revenue-generating MSMEs. Vetted deal flow for HNIs and family offices; institutional growth equity for MSMEs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Brahmaputra Capital — Connecting Local Capital to Local Enterprise" },
      { name: "twitter:description", content: "Assam's first direct-equity platform for revenue-generating MSMEs. Vetted deal flow for HNIs and family offices; institutional growth equity for MSMEs." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6e71dfc0-881a-4a8f-b713-9ccfcf49e37e/id-preview-1ddabaf6--e1dd8eb3-9bad-4dcf-b407-ecd9313eaf5f.lovable.app-1784396397593.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6e71dfc0-881a-4a8f-b713-9ccfcf49e37e/id-preview-1ddabaf6--e1dd8eb3-9bad-4dcf-b407-ecd9313eaf5f.lovable.app-1784396397593.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col bg-offwhite">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
