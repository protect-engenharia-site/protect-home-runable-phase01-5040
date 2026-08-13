import { Hero } from "../components/hero";
import { SectionTransition } from "../components/section-transition";
import { SiteHeader } from "../components/site-header";

/**
 * Fase 01 — apenas header, hero (primeiro viewport) e a micro-transição
 * para a próxima seção. Nenhuma outra seção da home nesta fase.
 */
function Index() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SectionTransition />
      </main>
    </>
  );
}

export default Index;
