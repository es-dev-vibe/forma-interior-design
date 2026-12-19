import { principles } from "@/lib/forma/content";
import { Photo } from "@/components/forma/photo";
import { Reveal } from "@/components/forma/reveal";

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-28" aria-labelledby="about-title">
      <Reveal className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">О студии</p>
          <h2 id="about-title" className="mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl">
            Дизайн с вниманием к деталям
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
            FORMA — студия интерьерного дизайна для квартир и частных домов. Мы не собираем
            пространство из готовых приёмов. Сначала разбираемся, как вы живёте: где встречаете утро,
            что должно быть под рукой и какой свет нужен вечером. Потом превращаем это в планировку,
            материалы и мебель, которые работают вместе.
          </p>
          <ol className="mt-10 border-t border-line">
            {principles.map((item, index) => (
              <li key={item.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:gap-6">
                <span className="font-display text-2xl text-accent sm:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <figure className="lg:col-span-5 lg:pt-16">
          <Photo
            src="/images/about.jpg"
            alt="Подбор образцов дерева, камня, ткани и керамики на рабочем столе студии"
            width={1200}
            height={1600}
            className="frame-portrait w-full"
          />
          <figcaption className="mt-3 text-sm text-muted">
            Материалы смотрим вживую: цвет на экране и цвет в комнате — разные вещи.
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
