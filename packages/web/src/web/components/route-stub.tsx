import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "./site-header";

/**
 * Stub leve: existe apenas para que a navegação do header seja demonstrável
 * no protótipo. O conteúdo real vive no site de produção.
 */
export function RouteStub({ title, path }: { title: string; path: string }) {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-screen flex-col justify-center bg-pe-bg px-6 pt-24 md:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-[1560px]">
          <p className="label-mono text-pe-muted-fg">{path}</p>
          <h1 className="display-tight mt-5 text-[clamp(2rem,4vw,3.25rem)] font-semibold text-pe-fg">
            {title}
          </h1>
          <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-pe-muted-fg">
            Rota reservada. Nesta fase do protótipo apenas o header e o hero da
            home foram construídos — este destino existe para validar a
            navegação.
          </p>
          <Link
            to="/"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-medium text-pe-fg"
          >
            <ArrowLeft
              className="size-4 text-pe-blue transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={1.75}
            />
            Voltar ao início
          </Link>
        </div>
      </main>
    </>
  );
}
