import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useScrolled } from "../hooks/use-scrolled";
import {
  CTA_PRIMARY,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRIMARY_NAV,
  SECONDARY_NAV,
  SERVICES_MENU,
} from "../lib/site";
import { cn } from "../lib/utils";

export const HEADER_HEIGHT_TOP = 76;
export const HEADER_HEIGHT_SCROLLED = 60;

function ServicesMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!wrapper.current?.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex items-center gap-1.5 py-2 text-sm font-medium transition-colors",
          active ? "text-pe-fg" : "text-pe-fg/75 hover:text-pe-fg",
        )}
      >
        Serviços
        <ChevronDown
          className={cn(
            "size-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
          strokeWidth={2}
        />
        <span
          className={cn(
            "absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-pe-blue transition-transform duration-200",
            (active || open) && "scale-x-100",
          )}
        />
      </button>

      <div
        className={cn(
          "absolute left-1/2 top-full z-50 w-[400px] -translate-x-1/2 pt-3 transition-all duration-200",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0",
        )}
      >
        <div className="border border-pe-border bg-pe-bg">
          <p className="label-mono border-b border-pe-border px-5 py-3 text-pe-muted-fg">
            Atuação técnica
          </p>
          <ul>
            {SERVICES_MENU.map((item) => (
              <li key={item.label} className="border-b border-pe-border last:border-b-0">
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="group block px-5 py-3.5 transition-colors hover:bg-pe-muted"
                >
                  <span className="block text-sm font-medium text-pe-fg">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-pe-muted-fg">
                    {item.hint}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MobilePanel({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-pe-bg lg:hidden">
      <div style={{ height: HEADER_HEIGHT_TOP }} className="shrink-0" />

      <nav className="flex-1 overflow-y-auto px-6 pb-6">
        <p className="label-mono py-3 text-pe-muted-fg">Navegação</p>
        <ul className="border-t border-pe-border">
          {PRIMARY_NAV.map((item) => (
            <li key={item.label} className="border-b border-pe-border">
              <Link
                to={item.to}
                onClick={onClose}
                className="block py-4 font-display text-2xl tracking-[-0.02em] text-pe-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="label-mono pt-8 pb-3 text-pe-muted-fg">Institucional</p>
        <ul className="border-t border-pe-border">
          {SECONDARY_NAV.map((item) => (
            <li key={item.label} className="border-b border-pe-border">
              <Link
                to={item.to}
                onClick={onClose}
                className="block py-3.5 text-base text-pe-fg/80"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="label-mono pt-8 pb-3 text-pe-muted-fg">Utilitários</p>
        <div className="flex items-center justify-between border-y border-pe-border py-3.5">
          <a href={PHONE_HREF} className="text-base text-pe-fg/80">
            {PHONE_DISPLAY}
          </a>
          <span className="label-mono text-pe-muted-fg">PT-BR</span>
        </div>
      </nav>

      <div className="shrink-0 border-t border-pe-border bg-pe-bg px-6 py-5">
        <Link
          to={CTA_PRIMARY.to}
          onClick={onClose}
          className="flex h-13 w-full items-center justify-center rounded-[2px] bg-pe-navy text-sm font-medium text-pe-bg"
        >
          {CTA_PRIMARY.label}
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const scrolled = useScrolled(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButton.current?.focus();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-200",
          scrolled || menuOpen
            ? "border-b border-pe-border bg-pe-bg/92 backdrop-blur-md"
            : "border-b border-transparent bg-pe-bg",
        )}
      >
        <div
          className="mx-auto flex w-full max-w-[1560px] items-center justify-between px-6 transition-[height] duration-200 md:px-10 lg:px-14"
          style={{
            height: scrolled ? HEADER_HEIGHT_SCROLLED : HEADER_HEIGHT_TOP,
          }}
        >
          {/* Logo oficial — preservado sem alterações de forma ou cor */}
          <Link to="/" className="flex shrink-0 items-center" aria-label="Protect Engenharia — início">
            <img
              src="/images/logo-protect.png"
              alt="Protect Engenharia"
              className={cn(
                "w-auto transition-[height] duration-200",
                scrolled ? "h-[29px] lg:h-[31px]" : "h-[34px] lg:h-[38px]",
              )}
            />
          </Link>

          {/* Navegação principal */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {PRIMARY_NAV.map((item) => {
              const active =
                item.to === "/" ? location === "/" : location.startsWith(item.to);

              if ("hasMenu" in item && item.hasMenu) {
                return <ServicesMenu key={item.label} active={active} />;
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={cn(
                    "group relative py-2 text-sm font-medium transition-colors",
                    active ? "text-pe-fg" : "text-pe-fg/75 hover:text-pe-fg",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-pe-blue transition-transform duration-200",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Utilitários + CTA */}
          <div className="flex items-center gap-1 lg:gap-2">
            <button
              type="button"
              className="hidden items-center gap-1 px-2 py-2 lg:flex"
              aria-label="Idioma: Português"
            >
              <span className="label-mono text-pe-muted-fg">PT</span>
              <ChevronDown className="size-3 text-pe-muted-fg" strokeWidth={2} />
            </button>

            <span className="hidden h-4 w-px bg-pe-border lg:block" />

            <Link
              to="/painel"
              className="hidden px-2 py-2 text-sm text-pe-muted-fg transition-colors hover:text-pe-fg lg:block"
            >
              Painel
            </Link>

            <a
              href={PHONE_HREF}
              title={PHONE_DISPLAY}
              aria-label={`Telefone ${PHONE_DISPLAY}`}
              className="flex size-9 items-center justify-center text-pe-muted-fg transition-colors hover:text-pe-fg"
            >
              <Phone className="size-4" strokeWidth={1.75} />
            </a>

            <Link
              to={CTA_PRIMARY.to}
              className="ml-1 hidden h-10 items-center rounded-[2px] bg-pe-navy px-5 text-[13px] font-medium text-pe-bg transition-colors hover:bg-pe-navy-soft lg:flex"
            >
              {CTA_PRIMARY.label}
            </Link>

            <button
              ref={menuButton}
              type="button"
              onClick={() =>
                menuOpen ? closeMenu() : setMenuOpen(true)
              }
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="flex size-9 items-center justify-center text-pe-fg lg:hidden"
            >
              {menuOpen ? (
                <X className="size-5" strokeWidth={1.75} />
              ) : (
                <Menu className="size-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && <MobilePanel onClose={closeMenu} />}
    </>
  );
}
