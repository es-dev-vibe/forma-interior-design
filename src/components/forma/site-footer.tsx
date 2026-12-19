import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { contacts, nav } from "@/lib/forma/content";
import { Logo } from "@/components/forma/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <a href="#top" aria-label="FORMA, наверх">
            <Logo />
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Студия дизайна интерьеров квартир и частных домов. Функция, свет и материалы — в одной
            спокойной концепции.
          </p>
        </div>
        <nav aria-label="Навигация в подвале">
          <p className="eyebrow">Навигация</p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Контакты демонстрации</p>
          <ul className="mt-4 space-y-2">
            {contacts.map((item) => (
              <li key={item.label} className="text-sm">
                <span className="text-muted">{item.label}: </span>
                {item.value}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-4 border-t border-line px-5 pt-6 sm:px-8 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          Демонстрационный лендинг. Студия FORMA вымышлена, интерьеры — концепты, указанные контакты
          не принимают обращения.
        </p>
        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <p className="text-sm text-ink">© {new Date().getFullYear()} FORMA</p>
          <a href="#top" className="press inline-flex min-h-12 items-center gap-2 text-sm font-medium">
            <ArrowUp className="size-4" aria-hidden="true" />
            Наверх
          </a>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Вернуться наверх"
      className={`press fixed bottom-5 right-5 z-30 grid size-12 place-items-center bg-ink text-bg transition-opacity duration-200 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </a>
  );
}
