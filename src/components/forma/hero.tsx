import { ButtonLink } from "@/components/forma/button";
import { Photo } from "@/components/forma/photo";

export function Hero() {
  return (
    <section className="2xl:grid 2xl:min-h-screen 2xl:grid-cols-12" aria-labelledby="hero-title">
      <div className="relative 2xl:col-span-7 2xl:col-start-6 2xl:row-start-1 2xl:min-h-screen">
        <Photo
          src="/images/hero.jpg"
          alt="Современная гостиная с льняным диваном, травертиновым столом и мягким дневным светом"
          width={1792}
          height={1008}
          priority
          className="hero-photo"
        />
        <p className="absolute bottom-4 left-4 bg-bg px-3 py-2 text-xs font-medium tracking-wide text-ink">
          Гостиная · демонстрационная концепция
        </p>
      </div>
      <div className="flex flex-col justify-end px-5 py-10 sm:px-8 2xl:col-span-5 2xl:col-start-1 2xl:row-start-1 2xl:min-h-screen 2xl:px-10 2xl:py-16">
        <p className="eyebrow">Студия интерьерного дизайна</p>
        <h1
          id="hero-title"
          className="mt-4 max-w-xl font-display text-5xl leading-none text-ink sm:text-6xl lg:text-7xl"
        >
          Пространство, в котором хочется жить
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          Проектируем квартиры и частные дома: продуманные планировки, спокойная эстетика и
          интерьеры, в которых удобно жить каждый день.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#contact">Обсудить проект</ButtonLink>
          <ButtonLink href="#projects" variant="secondary">
            Смотреть проекты
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
