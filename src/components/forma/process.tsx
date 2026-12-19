import { steps } from "@/lib/forma/content";
import { Reveal } from "@/components/forma/reveal";

export function Process() {
  return (
    <section id="process" className="bg-ink py-20 text-bg sm:py-28" aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-bg/70">Этапы работы</p>
          <h2 id="process-title" className="mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl">
            От разговора до объекта
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-bg/75">
            Последовательность одна и та же: сначала задача, потом форма, потом вещи, из которых
            пространство собирается по-настоящему.
          </p>
        </Reveal>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-bg/25 pt-5">
              <Reveal>
                <p className="font-display text-4xl leading-none text-bg">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-2xl leading-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bg/75">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
