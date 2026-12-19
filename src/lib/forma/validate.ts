export type ObjectType = "" | "apartment" | "house" | "other";

export type LeadValues = {
  name: string;
  contact: string;
  type: ObjectType;
  brief: string;
};

export type LeadErrors = Partial<Record<keyof LeadValues, string>>;

const NAME_RE = /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s'-]{1,59}$/;

export const emptyLead: LeadValues = {
  name: "",
  contact: "",
  type: "",
  brief: "",
};

export function validateLead(values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};
  const name = values.name.trim();

  if (!name) errors.name = "Введите имя.";
  else if (name.length < 2) errors.name = "Имя слишком короткое.";
  else if (!NAME_RE.test(name)) errors.name = "Используйте буквы, пробел или дефис.";

  const contact = values.contact.trim();
  if (!contact) errors.contact = "Укажите телефон или Telegram.";
  else if (!isPhone(contact) && !isTelegram(contact)) {
    errors.contact = "Нужен телефон в формате +7 900 000-00-00 или Telegram, например @name.";
  }

  if (!values.type) errors.type = "Выберите тип объекта.";

  const brief = values.brief.trim();
  if (!brief) errors.brief = "Опишите задачу.";
  else if (brief.length < 20) errors.brief = "Добавьте немного деталей — хотя бы 20 символов.";
  else if (brief.length > 800) errors.brief = "Сократите описание до 800 символов.";

  return errors;
}

export function hasErrors(errors: LeadErrors): boolean {
  return Object.values(errors).some(Boolean);
}

function isPhone(value: string): boolean {
  if (/[A-Za-zА-Яа-яЁё]/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) return true;
  return digits.length === 10 && digits.startsWith("9");
}

function isTelegram(value: string): boolean {
  let handle = value.trim().replace(/^https?:\/\//i, "");
  handle = handle.replace(/^(?:t\.me|telegram\.me)\//i, "");
  if (handle.startsWith("@")) handle = handle.slice(1);
  return /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(handle);
}
