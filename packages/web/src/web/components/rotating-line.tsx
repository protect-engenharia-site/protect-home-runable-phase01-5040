import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/use-reduced-motion";

const INTERVAL_MS = 4500;

type RotatingLineProps = {
  lines: readonly string[];
  className?: string;
};

/**
 * Segunda linha do H1. Rotação lenta e sutil.
 *
 * A altura do container acompanha a frase visível e é animada, então não há
 * salto de layout nem buraco vertical quando uma frase quebra em duas linhas
 * (comum em telas estreitas). Sob prefers-reduced-motion a frase fica
 * estática na primeira opção e a altura não é animada.
 */
export function RotatingLine({ lines, className }: RotatingLineProps) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [height, setHeight] = useState<number>();

  const active = reducedMotion ? 0 : index;
  const sizersRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % lines.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [lines.length, reducedMotion]);

  const measure = useCallback(() => {
    const sizer = sizersRef.current?.children[active] as
      | HTMLElement
      | undefined;
    if (sizer) setHeight(sizer.getBoundingClientRect().height);
  }, [active]);

  useEffect(() => {
    measure();
    const node = sizersRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <span
      className={className}
      style={{
        height,
        minHeight: "1.06em",
        transition: reducedMotion ? undefined : "height 500ms ease",
      }}
    >
      {/* Medidores fora do fluxo: dão a altura exata de cada frase */}
      <span
        aria-hidden
        ref={sizersRef}
        className="invisible absolute inset-x-0 top-0 block"
      >
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>

      <span
        key={reducedMotion ? "static" : index}
        aria-live="polite"
        className="pe-rotating-line absolute inset-0 block"
      >
        {lines[active]}
      </span>
    </span>
  );
}
