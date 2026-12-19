import { advantages } from "@/lib/forma/content";
import { Reveal } from "@/components/forma/reveal";

export function Advantages() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="advantages-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Подход</p>
          <h2 id="advantages-title" className="mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl">
            На чём держится проект
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2">
          {advantages.map((item, index) => (
            <li key={item.title} className="bg-bg p-6 sm:p-8">
              <Reveal>
                <p className="font-display text-3xl text-accent">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-3xl leading-tight">{item.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
