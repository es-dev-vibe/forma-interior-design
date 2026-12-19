import { useState } from "react";
import { services, type Service } from "@/lib/forma/content";
import { Button } from "@/components/forma/button";
import { Modal } from "@/components/forma/modal";
import { Photo } from "@/components/forma/photo";
import { Reveal } from "@/components/forma/reveal";

function goToContact() {
  window.setTimeout(() => {
    document.getElementById("contact")?.scrollIntoView();
  }, 40);
}

export function Services() {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <section id="services" className="bg-surface py-20 sm:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Услуги</p>
          <h2 id="services-title" className="mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl">
            Три формата работы
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Можно прийти с квартирой, домом или уже готовым проектом, которому нужна комплектация.
            Объём и состав фиксируем после разговора, а не по шаблону.
          </p>
        </Reveal>
        <div className="mt-12">
          {services.map((service, index) => (
            <Reveal key={service.id}>
              <article className="grid items-center gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
                <div className={index % 2 === 1 ? "lg:col-span-6 lg:col-start-7 lg:row-start-1" : "lg:col-span-6"}>
                  <Photo
                    src={service.image}
                    alt={service.alt}
                    width={service.width}
                    height={service.height}
                    className="frame-service w-full"
                  />
                </div>
                <div className={index % 2 === 1 ? "lg:col-span-5 lg:col-start-1 lg:row-start-1" : "lg:col-span-5 lg:col-start-8"}>
                  <p className="font-display text-3xl text-accent">{service.index}</p>
                  <h3 className="mt-2 font-display text-4xl leading-none">{service.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-muted">{service.summary}</p>
                  <Button type="button" variant="secondary" className="mt-6" onClick={() => setActive(service)}>
                    Подробнее
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <Modal
        open={active !== null}
        onOpenChange={(next) => {
          if (!next) setActive(null);
        }}
        kicker="Услуга"
        title={active?.title ?? "Услуга"}
        description={active?.detail ?? ""}
        media={
          active ? (
            <Photo
              src={active.image}
              alt={active.alt}
              width={active.width}
              height={active.height}
              className="dialog-photo"
            />
          ) : null
        }
      >
        <Button
          type="button"
          className="mt-6"
          onClick={() => {
            setActive(null);
            goToContact();
          }}
        >
          Обсудить
        </Button>
      </Modal>
    </section>
  );
}
