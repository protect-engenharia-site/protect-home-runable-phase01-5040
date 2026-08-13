import { ArrowDown } from "lucide-react";

/**
 * Micro-transição para a próxima seção — apenas demonstra a continuidade do
 * sistema visual. A seção seguinte não faz parte desta fase.
 */
export function SectionTransition() {
  return (
    <div className="border-t border-pe-border bg-pe-bg">
      <div className="mx-auto flex w-full max-w-[1560px] items-center justify-between px-6 py-9 md:px-10 lg:px-14">
        <div className="flex items-baseline gap-4">
          <span className="label-mono text-pe-blue">01</span>
          <span className="h-px w-8 self-center bg-pe-border" />
          <span className="label-mono text-pe-muted-fg">Diagnóstico</span>
        </div>

        <div className="flex items-center gap-3 text-pe-muted-fg">
          <span className="hidden font-mono text-[11px] tracking-wider sm:block">
            continua
          </span>
          <ArrowDown className="size-4" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
