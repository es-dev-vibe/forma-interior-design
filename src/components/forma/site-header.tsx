import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/forma/content";
import { ButtonLink } from "@/components/forma/button";
import { Logo } from "@/components/forma/logo";

function goTo(href: string) {
  window.setTimeout(() => {
    document.getElementById(href.slice(1))?.scrollIntoView();
    history.pushState(null, "", href);
  }, 60);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="shrink-0" aria-label="FORMA, наверх">
            <Logo />
          </a>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Разделы страницы">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-ink hover:text-accent">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <ButtonLink href="#contact">Обсудить проект</ButtonLink>
          </div>
          <div className="lg:hidden">
            <button
              type="button"
              className="press grid size-11 place-items-center border border-line text-ink"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Открыть меню</span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg px-5 py-4 sm:px-8"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
        >
          <div className="mx-auto flex h-12 w-full max-w-7xl items-center justify-between">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              className="press grid size-11 place-items-center border border-line bg-bg"
              onClick={() => setOpen(false)}
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Закрыть меню</span>
            </button>
          </div>
          <nav className="mx-auto mt-6 flex w-full max-w-7xl flex-col" aria-label="Мобильная навигация">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-line bg-bg py-2 font-display text-2xl leading-tight text-ink sm:text-3xl"
                onClick={(event) => {
                  event.preventDefault();
                  setOpen(false);
                  goTo(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ButtonLink
            href="#contact"
            className="mx-auto mt-6 w-full max-w-7xl"
            onClick={(event) => {
              event.preventDefault();
              setOpen(false);
              goTo("#contact");
            }}
          >
            Обсудить проект
          </ButtonLink>
        </div>
      ) : null}
    </>
  );
}
