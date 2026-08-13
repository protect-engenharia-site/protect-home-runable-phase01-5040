import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RotatingLine } from "./rotating-line";
import { HEADER_HEIGHT_TOP } from "./site-header";
import {
  CREDIBILITY,
  CTA_PRIMARY,
  CTA_SECONDARY,
  ROTATING_LINES,
} from "../lib/site";

/** Marcas de canto de 1px — estrutura, não ornamento. */
function CropMarks() {
  const base = "pointer-events-none absolute size-4 border-pe-bg/25";
  return (
    <>
      <span className={`${base} left-5 top-5 border-l border-t`} />
      <span className={`${base} right-5 top-5 border-r border-t`} />
      <span className={`${base} bottom-5 left-5 border-b border-l`} />
      <span className={`${base} bottom-5 right-5 border-b border-r`} />
    </>
  );
}

function ImagePanel() {
  return (
    <div className="pe-panel relative h-[52vh] min-h-[320px] overflow-hidden bg-pe-navy lg:h-auto lg:min-h-0">
      <img
        src="/images/hero-inspecao.png"
        alt="Inspeção técnica de fachada em edificação de concreto, com fissura e manchamento de umidade visíveis."
        className="absolute inset-0 size-full object-cover object-center"
      />
      {/* Tratamento navy discreto para o texto respirar */}
      <div className="absolute inset-0 bg-pe-navy/12 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-pe-navy/70 via-pe-navy/5 to-pe-navy/20" />
      <div className="absolute inset-0 shadow-[inset_0_0_120px_40px_rgba(6,24,39,0.35)]" />

      <CropMarks />

      {/* Hairline de acento na junção com a coluna de texto */}
      <span className="absolute inset-y-0 left-0 hidden w-0.5 bg-pe-blue lg:block" />

      <p className="label-mono absolute bottom-6 left-6 right-6 text-pe-bg/70">
        Inspeção técnica · Fachada
      </p>
    </div>
  );
}

function CredibilityRail() {
  return (
    <ul className="mt-10 flex flex-col gap-4 border-t border-pe-border pt-6 sm:flex-row sm:items-stretch sm:gap-0">
      {CREDIBILITY.map((item, index) => (
        <li
          key={item.primary}
          className={
            index === 1
              ? "sm:border-l sm:border-pe-gold/70 sm:pl-5 sm:pr-5"
              : index === 2
                ? "sm:border-l sm:border-pe-border sm:pl-5"
                : "sm:pr-5"
          }
        >
          <span className="block text-[13px] font-medium leading-snug text-pe-fg">
            {item.primary}
          </span>
          <span className="mt-0.5 block font-mono text-[11px] leading-snug text-pe-muted-fg">
            {item.secondary}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section
      className="relative bg-pe-bg"
      style={{ paddingTop: HEADER_HEIGHT_TOP }}
    >
      <div className="grid items-stretch lg:min-h-[calc(100svh-166px)] lg:grid-cols-[57fr_43fr]">
        {/* Coluna editorial */}
        <div className="relative flex flex-col justify-center">
          {/* Grid arquitetônico: duas verticais hairline de baixo contraste */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden lg:block"
          >
            <span className="absolute inset-y-0 left-[33.333%] w-px bg-pe-border/55" />
            <span className="absolute inset-y-0 left-[66.666%] w-px bg-pe-border/40" />
          </div>

          <div className="relative mx-auto w-full max-w-[900px] px-6 pb-14 pt-12 md:px-10 lg:pb-14 lg:pl-14 lg:pr-14 lg:pt-14">
            <p
              className="pe-rise label-mono text-pe-muted-fg"
              style={{ animationDelay: "0ms" }}
            >
              Diagnóstico de infiltrações · Patologias · Impermeabilização
            </p>

            <h1
              className="pe-rise display-tight mt-7 text-[clamp(2.125rem,3.5vw,3.5rem)] font-semibold text-pe-fg"
              style={{ animationDelay: "60ms" }}
            >
              <span className="block">Antes de executar,</span>
              <span className="relative mt-1 block text-pe-blue">
                <RotatingLine lines={ROTATING_LINES} className="relative block" />
              </span>
            </h1>

            <p
              className="pe-rise mt-7 max-w-[46ch] text-[17px] leading-relaxed text-pe-muted-fg"
              style={{ animationDelay: "120ms" }}
            >
              A Protect Engenharia identifica a origem do problema técnico e define
              o caminho de engenharia adequado antes da intervenção.
            </p>

            <div
              className="pe-rise mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8"
              style={{ animationDelay: "180ms" }}
            >
              <Link
                to={CTA_PRIMARY.to}
                className="group flex h-13 w-full items-center justify-center gap-2.5 rounded-[2px] bg-pe-navy px-7 text-sm font-medium text-pe-bg transition-colors hover:bg-pe-navy-soft sm:w-auto"
              >
                {CTA_PRIMARY.label}
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>

              <Link
                to={CTA_SECONDARY.to}
                className="group relative flex items-center gap-2 pb-1 text-sm font-medium text-pe-fg"
              >
                {CTA_SECONDARY.label}
                <ArrowUpRight
                  className="size-4 text-pe-blue transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
                <span className="absolute bottom-0 left-0 h-px w-full bg-pe-border transition-colors duration-200 group-hover:bg-pe-blue" />
              </Link>
            </div>

            <div className="pe-rise" style={{ animationDelay: "240ms" }}>
              <CredibilityRail />
            </div>
          </div>
        </div>

        {/* Painel navy — sangra até a borda direita e inferior */}
        <ImagePanel />
      </div>
    </section>
  );
}
