import { useState } from "react";
import { projects } from "@/lib/forma/content";
import { Button } from "@/components/forma/button";
import { Modal } from "@/components/forma/modal";
import { Photo } from "@/components/forma/photo";
import { Reveal } from "@/components/forma/reveal";

export function Projects() {
  const [index, setIndex] = useState<number | null>(null);
  const project = index === null ? null : projects[index];

  function shift(direction: -1 | 1) {
    setIndex((current) => {
      if (current === null) return current;
      return (current + direction + projects.length) % projects.length;
    });
  }

  return (
    <section id="projects" className="py-20 sm:py-28" aria-labelledby="projects-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Проекты</p>
            <h2 id="projects-title" className="mt-3 font-display text-4xl leading-none sm:text-5xl">
              Демонстрационные концепции
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Четыре интерьера собраны как витрина подхода. Это не реализованные объекты и не кейсы
            реальных заказчиков.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-8">
          {projects.map((item, itemIndex) => (
            <li key={item.id}>
              <Reveal>
                <button
                  type="button"
                  className="group block w-full text-left"
                  onClick={() => setIndex(itemIndex)}
                >
                  <span className="block overflow-hidden">
                    <Photo
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="zoom-img frame-wide w-full transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </span>
                  <span className="mt-4 block text-sm text-muted">{item.type}</span>
                  <span className="mt-1 block font-display text-3xl leading-none">{item.title}</span>
                  <span className="mt-3 block text-sm leading-relaxed text-muted">{item.concept}</span>
                  <span className="mt-3 inline-block text-sm font-medium text-ink underline decoration-line underline-offset-4 group-hover:decoration-accent">
                    Смотреть крупнее
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <Modal
        open={project !== null}
        onOpenChange={(next) => {
          if (!next) setIndex(null);
        }}
        kicker={project?.type}
        title={project?.title ?? "Проект"}
        description={project?.concept ?? ""}
        media={
          project ? (
            <Photo
              src={project.image}
              alt={project.alt}
              width={project.width}
              height={project.height}
              className="dialog-photo"
            />
          ) : null
        }
      >
        <p className="mt-4 text-sm text-muted">
          Демонстрационная концепция для портфолио. Объект не реализован.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            {(index ?? 0) + 1} / {projects.length}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="secondary" onClick={() => shift(-1)}>
              Назад
            </Button>
            <Button type="button" variant="secondary" onClick={() => shift(1)}>
              Дальше
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
