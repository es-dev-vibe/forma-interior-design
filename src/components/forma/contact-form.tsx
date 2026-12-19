import { ChevronDown } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/forma/button";
import { Reveal } from "@/components/forma/reveal";
import { emptyLead, hasErrors, validateLead, type LeadValues } from "@/lib/forma/validate";

const fieldClass =
  "w-full border-b border-line bg-transparent py-3 text-base text-ink outline-none transition-colors focus:border-ink";

export function ContactForm() {
  const [values, setValues] = useState<LeadValues>(emptyLead);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadValues, string>>>({});
  const [done, setDone] = useState(false);

  function update<K extends keyof LeadValues>(key: K, value: LeadValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    setDone(!hasErrors(nextErrors));
  }

  return (
    <section id="contact" className="bg-surface py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Заявка</p>
          <h2 id="contact-title" className="mt-3 font-display text-4xl leading-none sm:text-5xl">
            Расскажите о своём будущем интерьере
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Коротко опишите объект и задачу. В рабочей версии студии это письмо ушло бы менеджеру.
            Здесь форма только показывает, как устроена заявка.
          </p>
        </Reveal>
        <div className="lg:col-span-7">
          {done ? (
            <div role="status" className="border border-line bg-bg p-6 sm:p-8">
              <h3 className="font-display text-3xl leading-tight">Форма заполнена корректно</h3>
              <p className="mt-4 text-base leading-relaxed text-ink">
                Это демонстрационная версия лендинга. Заявка никуда не отправлена и не сохранена:
                backend и почта не подключены. В настоящем проекте здесь была бы передача данных
                менеджеру студии.
              </p>
              <Button
                type="button"
                variant="secondary"
                className="mt-6"
                onClick={() => {
                  setDone(false);
                  setValues(emptyLead);
                  setErrors({});
                }}
              >
                Заполнить ещё раз
              </Button>
            </div>
          ) : (
            <form className="border border-line bg-bg p-6 sm:p-8" onSubmit={onSubmit} noValidate>
              <Field id="lead-name" label="Имя" error={errors.name}>
                <input
                  id="lead-name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => update("name", event.target.value)}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "lead-name-error" : undefined}
                  placeholder="Анна"
                  suppressHydrationWarning
                />
              </Field>
              <Field id="lead-contact" label="Телефон или Telegram" error={errors.contact}>
                <input
                  id="lead-contact"
                  name="contact"
                  autoComplete="tel"
                  inputMode="text"
                  value={values.contact}
                  onChange={(event) => update("contact", event.target.value)}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? "lead-contact-error" : undefined}
                  placeholder="+7 900 000-00-00 или @username"
                  suppressHydrationWarning
                />
              </Field>
              <Field id="lead-type" label="Тип объекта" error={errors.type}>
                <div className="relative">
                  <select
                    id="lead-type"
                    name="type"
                    value={values.type}
                    onChange={(event) => update("type", event.target.value as LeadValues["type"])}
                    className={`${fieldClass} appearance-none pr-8`}
                    aria-invalid={Boolean(errors.type)}
                    aria-describedby={errors.type ? "lead-type-error" : undefined}
                    suppressHydrationWarning
                  >
                    <option value="">Выберите</option>
                    <option value="apartment">Квартира</option>
                    <option value="house">Дом</option>
                    <option value="other">Другое</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-muted"
                  />
                </div>
              </Field>
              <Field id="lead-brief" label="Краткое описание задачи" error={errors.brief}>
                <textarea
                  id="lead-brief"
                  name="brief"
                  rows={4}
                  value={values.brief}
                  onChange={(event) => update("brief", event.target.value)}
                  className={`${fieldClass} resize-y`}
                  aria-invalid={Boolean(errors.brief)}
                  aria-describedby={errors.brief ? "lead-brief-error" : undefined}
                  placeholder="Квартира 64 м². Хотим объединить кухню с гостиной и найти место для работы."
                  suppressHydrationWarning
                />
              </Field>
              <Button type="submit" className="mt-8 w-full sm:w-auto">
                Отправить заявку
              </Button>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Демонстрационная форма: данные не отправляются и не сохраняются.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-6 first:mt-0">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}
