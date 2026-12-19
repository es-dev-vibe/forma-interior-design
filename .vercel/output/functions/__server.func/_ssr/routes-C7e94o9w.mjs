import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { a as ArrowUp, i as ChevronDown, r as Menu, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-C7e94o9w.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var nav = [
	{
		href: "#about",
		label: "О студии"
	},
	{
		href: "#services",
		label: "Услуги"
	},
	{
		href: "#projects",
		label: "Проекты"
	},
	{
		href: "#process",
		label: "Этапы работы"
	},
	{
		href: "#contact",
		label: "Контакты"
	}
];
var principles = [
	{
		title: "Продуманная функциональность",
		text: "Сначала сценарии жизни, хранение и маршруты по дому. Декор появляется только тогда, когда план уже удобен."
	},
	{
		title: "Индивидуальные решения",
		text: "Не предлагаем каталог готовых стилей. Концепция собирается из задачи конкретного дома и привычек людей, которые в нём живут."
	},
	{
		title: "Гармония эстетики и комфорта",
		text: "Красивое должно оставаться удобным в обычный будний день, а не только в кадре после уборки."
	},
	{
		title: "Внимание к заказчику",
		text: "Начинаем с разговора: что важно сохранить, от чего устали и как выглядит хороший день дома."
	}
];
var services = [
	{
		id: "apartment",
		index: "01",
		title: "Дизайн-проект квартиры",
		image: "/images/service-apartment.jpg",
		width: 1600,
		height: 1200,
		alt: "Светлая гостиная-столовая современной квартиры с дубовым столом и льняными шторами",
		summary: "Планировка, концепция, визуализации и чертежи для квартиры целиком или для ключевых комнат. Комплект, по которому можно согласовывать стройку и закупки.",
		detail: "В работу входят обмеры и разбор исходной планировки, зонирование, палитра материалов и света, визуализации основных помещений, планы, развёртки и спецификации. Состав фиксируем после первой встречи: студия и семейная квартира требуют разного объёма."
	},
	{
		id: "house",
		index: "02",
		title: "Дизайн частного дома",
		image: "/images/service-house.jpg",
		width: 1600,
		height: 1200,
		alt: "Гостиная загородного дома с высокими окнами в сад, камином и деревянным потолком",
		summary: "Интерьер дома с учётом архитектуры, естественного света и связи комнат с участком. От общей идеи до решений по каждому помещению.",
		detail: "Смотрим дом как целое: вход, общие зоны, приватные комнаты и хозяйственные сценарии. Учитываем сезонность света, высоту помещений и то, как интерьер читается из сада. На выходе — концепция и документация, по которой можно вести отделку."
	},
	{
		id: "styling",
		index: "03",
		title: "Комплектация и сопровождение",
		image: "/images/service-styling.jpg",
		width: 1600,
		height: 1200,
		alt: "Кресло, керамическая лампа и глиняная ваза в тёплом углу гостиной",
		summary: "Подбор мебели, света, текстиля и отделки по утверждённой концепции и помощь, пока проект становится реальной стройкой.",
		detail: "Собираем конкретные позиции вместо абстрактных «похожих». Сверяем размеры, сроки и сочетаемость материалов. На этапе реализации отвечаем на вопросы подрядчиков и помогаем не потерять замысел, если что-то приходится заменять."
	}
];
var projects = [
	{
		id: "contour",
		title: "Светлый контур",
		type: "Современная квартира",
		image: "/images/project-apartment.jpg",
		width: 1728,
		height: 1152,
		alt: "Современная гостиная квартиры с модульным диваном, дубовым полом и оливковым деревом",
		concept: "Открытая гостиная и кухня, тёплый дуб и спокойная геометрия. Мебель низкой посадки не режет высоту, а хранение уходит в ровную стену без визуального шума."
	},
	{
		id: "line",
		title: "Тихая линия",
		type: "Минималистичная гостиная",
		image: "/images/project-living.jpg",
		width: 1728,
		height: 1152,
		alt: "Минималистичная гостиная с льняным диваном, травертиновой скамьёй и тонким торшером",
		concept: "Мало предметов и точные пропорции. Длинный каменный объём, лён и рассеянный свет: комната держится на геометрии, а не на декоре."
	},
	{
		id: "dusk",
		title: "Тёплый полумрак",
		type: "Уютная спальня",
		image: "/images/project-bedroom.jpg",
		width: 1728,
		height: 1152,
		alt: "Спальня с мягким изголовьем, слоистым бельём и тёплым светом прикроватных ламп",
		concept: "Текстиль, приглушённые лампы и закрытое хранение. Спальня собрана для отдыха: ничего лишнего в поле зрения, когда гаснет основной свет."
	},
	{
		id: "garden",
		title: "Дом у сада",
		type: "Интерьер загородного дома",
		image: "/images/project-house.jpg",
		width: 1728,
		height: 1152,
		alt: "Столовая загородного дома с дубовым столом, плетёными стульями и видом на луг",
		concept: "Известковые стены, массивный дуб и большие проёмы в сад. Интерьер не спорит с домом: материалы можно трогать, а мебель использовать каждый день."
	}
];
var steps = [
	{
		title: "Знакомство и обсуждение задачи",
		text: "Разговор о том, как устроена жизнь дома, о сроках, бюджете и о том, что уже есть и что хочется изменить."
	},
	{
		title: "Планировка и концепция",
		text: "Схема зон, первые образы, палитра и принципы, по которым дальше пойдёт весь проект."
	},
	{
		title: "Разработка дизайн-проекта",
		text: "Чертежи, визуализации и спецификации: документы, по которым можно строить и закупать."
	},
	{
		title: "Подбор материалов и комплектация",
		text: "Конкретные позиции отделки, мебели, света и текстиля вместо общих пожеланий «в этом духе»."
	},
	{
		title: "Сопровождение реализации",
		text: "Ответы подрядчикам и сверка решений на объекте, чтобы замысел дошёл до готового пространства."
	}
];
var advantages = [
	{
		title: "Индивидуальный подход",
		text: "Проект собирается вокруг ваших сценариев, а не вокруг тренда сезона."
	},
	{
		title: "Продуманная эргономика",
		text: "Проходы, хранение, свет и высота рабочих поверхностей проверяются до начала стройки."
	},
	{
		title: "Целостная концепция",
		text: "Материалы, мебель и свет говорят на одном языке во всех помещениях."
	},
	{
		title: "Внимание к деталям",
		text: "Стыки, тени, фурнитура и то, как пространство выглядит в обычный вторник, а не только на картинке."
	}
];
var contacts = [
	{
		label: "Телефон",
		value: "+7 (495) 120-45-80"
	},
	{
		label: "Telegram",
		value: "@forma_demo"
	},
	{
		label: "Почта",
		value: "hello@forma.demo"
	},
	{
		label: "Город",
		value: "Москва"
	}
];
function Photo({ src, alt, width, height, className = "", priority = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		width,
		height,
		className: `bg-surface ${className}`,
		loading: priority ? "eager" : "lazy",
		fetchPriority: priority ? "high" : "auto",
		decoding: "async"
	});
}
function Reveal({ children, className = "" }) {
	const ref = (0, import_react.useRef)(null);
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setVisible(true);
			return;
		}
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setVisible(true);
				observer.disconnect();
			}
		}, {
			threshold: .12,
			rootMargin: "0px 0px -8% 0px"
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	const classes = `reveal${visible ? " is-in" : ""}${className ? ` ${className}` : ""}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: classes,
		children
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "border-t border-line py-20 sm:py-28",
		"aria-labelledby": "about-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "О студии"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "about-title",
						className: "mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl",
						children: "Дизайн с вниманием к деталям"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-xl text-base leading-relaxed text-ink sm:text-lg",
						children: "FORMA — студия интерьерного дизайна для квартир и частных домов. Мы не собираем пространство из готовых приёмов. Сначала разбираемся, как вы живёте: где встречаете утро, что должно быть под рукой и какой свет нужен вечером. Потом превращаем это в планировку, материалы и мебель, которые работают вместе."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-10 border-t border-line",
						children: principles.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl text-accent sm:col-span-2",
								children: String(index + 1).padStart(2, "0")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl leading-tight",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted sm:text-base",
									children: item.text
								})]
							})]
						}, item.title))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "lg:col-span-5 lg:pt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Photo, {
					src: "/images/about.jpg",
					alt: "Подбор образцов дерева, камня, ткани и керамики на рабочем столе студии",
					width: 1200,
					height: 1600,
					className: "frame-portrait w-full"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "mt-3 text-sm text-muted",
					children: "Материалы смотрим вживую: цвет на экране и цвет в комнате — разные вещи."
				})]
			})]
		})
	});
}
function Advantages() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-28",
		"aria-labelledby": "advantages-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Подход"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "advantages-title",
				className: "mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl",
				children: "На чём держится проект"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-12 grid gap-px bg-line sm:grid-cols-2",
				children: advantages.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "bg-bg p-6 sm:p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl text-accent",
							children: String(index + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-display text-3xl leading-tight",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-md text-base leading-relaxed text-muted",
							children: item.text
						})
					] })
				}, item.title))
			})]
		})
	});
}
var styles = {
	primary: "bg-ink text-bg hover:bg-ink/90",
	secondary: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-bg",
	inverse: "border border-bg/40 text-bg hover:bg-bg hover:text-ink"
};
var base = "press inline-flex min-h-12 items-center justify-center px-5 text-center text-sm font-medium tracking-wide";
function Button({ variant = "primary", className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: `${base} ${styles[variant]} ${className}`,
		...props
	});
}
function ButtonLink({ variant = "primary", className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		className: `${base} ${styles[variant]} ${className}`,
		...props
	});
}
var NAME_RE = /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s'-]{1,59}$/;
var emptyLead = {
	name: "",
	contact: "",
	type: "",
	brief: ""
};
function validateLead(values) {
	const errors = {};
	const name = values.name.trim();
	if (!name) errors.name = "Введите имя.";
	else if (name.length < 2) errors.name = "Имя слишком короткое.";
	else if (!NAME_RE.test(name)) errors.name = "Используйте буквы, пробел или дефис.";
	const contact = values.contact.trim();
	if (!contact) errors.contact = "Укажите телефон или Telegram.";
	else if (!isPhone(contact) && !isTelegram(contact)) errors.contact = "Нужен телефон в формате +7 900 000-00-00 или Telegram, например @name.";
	if (!values.type) errors.type = "Выберите тип объекта.";
	const brief = values.brief.trim();
	if (!brief) errors.brief = "Опишите задачу.";
	else if (brief.length < 20) errors.brief = "Добавьте немного деталей — хотя бы 20 символов.";
	else if (brief.length > 800) errors.brief = "Сократите описание до 800 символов.";
	return errors;
}
function hasErrors(errors) {
	return Object.values(errors).some(Boolean);
}
function isPhone(value) {
	if (/[A-Za-zА-Яа-яЁё]/.test(value)) return false;
	const digits = value.replace(/\D/g, "");
	if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) return true;
	return digits.length === 10 && digits.startsWith("9");
}
function isTelegram(value) {
	let handle = value.trim().replace(/^https?:\/\//i, "");
	handle = handle.replace(/^(?:t\.me|telegram\.me)\//i, "");
	if (handle.startsWith("@")) handle = handle.slice(1);
	return /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(handle);
}
var fieldClass = "w-full border-b border-line bg-transparent py-3 text-base text-ink outline-none transition-colors focus:border-ink";
function ContactForm() {
	const [values, setValues] = (0, import_react.useState)(emptyLead);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [done, setDone] = (0, import_react.useState)(false);
	function update(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
		setErrors((current) => ({
			...current,
			[key]: void 0
		}));
	}
	function onSubmit(event) {
		event.preventDefault();
		const nextErrors = validateLead(values);
		setErrors(nextErrors);
		setDone(!hasErrors(nextErrors));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "bg-surface py-20 sm:py-28",
		"aria-labelledby": "contact-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "lg:col-span-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Заявка"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "contact-title",
						className: "mt-3 font-display text-4xl leading-none sm:text-5xl",
						children: "Расскажите о своём будущем интерьере"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-base leading-relaxed text-muted",
						children: "Коротко опишите объект и задачу. В рабочей версии студии это письмо ушло бы менеджеру. Здесь форма только показывает, как устроена заявка."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-7",
				children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "border border-line bg-bg p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl leading-tight",
							children: "Форма заполнена корректно"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base leading-relaxed text-ink",
							children: "Это демонстрационная версия лендинга. Заявка никуда не отправлена и не сохранена: backend и почта не подключены. В настоящем проекте здесь была бы передача данных менеджеру студии."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							className: "mt-6",
							onClick: () => {
								setDone(false);
								setValues(emptyLead);
								setErrors({});
							},
							children: "Заполнить ещё раз"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "border border-line bg-bg p-6 sm:p-8",
					onSubmit,
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							id: "lead-name",
							label: "Имя",
							error: errors.name,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "lead-name",
								name: "name",
								autoComplete: "name",
								value: values.name,
								onChange: (event) => update("name", event.target.value),
								className: fieldClass,
								"aria-invalid": Boolean(errors.name),
								"aria-describedby": errors.name ? "lead-name-error" : void 0,
								placeholder: "Анна",
								suppressHydrationWarning: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							id: "lead-contact",
							label: "Телефон или Telegram",
							error: errors.contact,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "lead-contact",
								name: "contact",
								autoComplete: "tel",
								inputMode: "text",
								value: values.contact,
								onChange: (event) => update("contact", event.target.value),
								className: fieldClass,
								"aria-invalid": Boolean(errors.contact),
								"aria-describedby": errors.contact ? "lead-contact-error" : void 0,
								placeholder: "+7 900 000-00-00 или @username",
								suppressHydrationWarning: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							id: "lead-type",
							label: "Тип объекта",
							error: errors.type,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "lead-type",
									name: "type",
									value: values.type,
									onChange: (event) => update("type", event.target.value),
									className: `${fieldClass} appearance-none pr-8`,
									"aria-invalid": Boolean(errors.type),
									"aria-describedby": errors.type ? "lead-type-error" : void 0,
									suppressHydrationWarning: true,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Выберите"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "apartment",
											children: "Квартира"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "house",
											children: "Дом"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "other",
											children: "Другое"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									"aria-hidden": "true",
									className: "pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-muted"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							id: "lead-brief",
							label: "Краткое описание задачи",
							error: errors.brief,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "lead-brief",
								name: "brief",
								rows: 4,
								value: values.brief,
								onChange: (event) => update("brief", event.target.value),
								className: `${fieldClass} resize-y`,
								"aria-invalid": Boolean(errors.brief),
								"aria-describedby": errors.brief ? "lead-brief-error" : void 0,
								placeholder: "Квартира 64 м². Хотим объединить кухню с гостиной и найти место для работы.",
								suppressHydrationWarning: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "mt-8 w-full sm:w-auto",
							children: "Отправить заявку"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted",
							children: "Демонстрационная форма: данные не отправляются и не сохраняются."
						})
					]
				})
			})]
		})
	});
}
function Field({ id, label, error, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 first:mt-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: id,
				className: "mb-1 block text-sm font-medium text-ink",
				children: label
			}),
			children,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-error`,
				role: "alert",
				className: "mt-2 text-sm text-accent",
				children: error
			}) : null
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "lg:grid lg:min-h-screen lg:grid-cols-12",
		"aria-labelledby": "hero-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:min-h-screen",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Photo, {
				src: "/images/hero.jpg",
				alt: "Современная гостиная с льняным диваном, травертиновым столом и мягким дневным светом",
				width: 1792,
				height: 1008,
				priority: true,
				className: "hero-photo"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "absolute bottom-4 left-4 bg-bg px-3 py-2 text-xs font-medium tracking-wide text-ink",
				children: "Гостиная · демонстрационная концепция"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col justify-end px-5 py-10 sm:px-8 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:min-h-screen lg:px-10 lg:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Студия интерьерного дизайна"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					id: "hero-title",
					className: "mt-4 max-w-xl font-display text-5xl leading-none text-ink sm:text-6xl lg:text-7xl",
					children: "Пространство, в котором хочется жить"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg",
					children: "Проектируем квартиры и частные дома: продуманные планировки, спокойная эстетика и интерьеры, в которых удобно жить каждый день."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
						href: "#contact",
						children: "Обсудить проект"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
						href: "#projects",
						variant: "secondary",
						children: "Смотреть проекты"
					})]
				})
			]
		})]
	});
}
function Process() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "process",
		className: "bg-ink py-20 text-bg sm:py-28",
		"aria-labelledby": "process-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-bg/70",
					children: "Этапы работы"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "process-title",
					className: "mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl",
					children: "От разговора до объекта"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-2xl text-base leading-relaxed text-bg/75",
					children: "Последовательность одна и та же: сначала задача, потом форма, потом вещи, из которых пространство собирается по-настоящему."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6",
				children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border-t border-bg/25 pt-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl leading-none text-bg",
							children: String(index + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-2xl leading-tight",
							children: step.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-bg/75",
							children: step.text
						})
					] })
				}, step.title))
			})]
		})
	});
}
function Modal({ open, onOpenChange, kicker, title, description, media, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "modal-panel fixed inset-x-4 top-1/2 z-50 -translate-y-1/2 bg-bg sm:inset-x-auto sm:left-1/2 sm:w-full sm:max-w-3xl sm:-translate-x-1/2",
			children: [media ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden",
				children: media
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 py-6 sm:px-8 sm:py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-2",
							children: kicker
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display text-4xl leading-none text-ink",
							children: title
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "press grid size-11 shrink-0 place-items-center border border-line text-ink",
							"aria-label": "Закрыть",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								"aria-hidden": "true"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-4 text-base leading-relaxed text-ink",
						children: description
					}),
					children
				]
			})]
		})] })
	});
}
function Projects() {
	const [index, setIndex] = (0, import_react.useState)(null);
	const project = index === null ? null : projects[index];
	function shift(direction) {
		setIndex((current) => {
			if (current === null) return current;
			return (current + direction + projects.length) % projects.length;
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "projects",
		className: "py-20 sm:py-28",
		"aria-labelledby": "projects-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Проекты"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "projects-title",
					className: "mt-3 font-display text-4xl leading-none sm:text-5xl",
					children: "Демонстрационные концепции"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-sm leading-relaxed text-muted sm:text-base",
					children: "Четыре интерьера собраны как витрина подхода. Это не реализованные объекты и не кейсы реальных заказчиков."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-12 grid gap-10 sm:grid-cols-2 sm:gap-8",
				children: projects.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "group block w-full text-left",
					onClick: () => setIndex(itemIndex),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Photo, {
								src: item.image,
								alt: item.alt,
								width: item.width,
								height: item.height,
								className: "zoom-img frame-wide w-full transition-transform duration-500 ease-out group-hover:scale-105"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-4 block text-sm text-muted",
							children: item.type
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block font-display text-3xl leading-none",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-3 block text-sm leading-relaxed text-muted",
							children: item.concept
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-3 inline-block text-sm font-medium text-ink underline decoration-line underline-offset-4 group-hover:decoration-accent",
							children: "Смотреть крупнее"
						})
					]
				}) }) }, item.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
			open: project !== null,
			onOpenChange: (next) => {
				if (!next) setIndex(null);
			},
			kicker: project?.type,
			title: project?.title ?? "Проект",
			description: project?.concept ?? "",
			media: project ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Photo, {
				src: project.image,
				alt: project.alt,
				width: project.width,
				height: project.height,
				className: "dialog-photo"
			}) : null,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "Демонстрационная концепция для портфолио. Объект не реализован."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						(index ?? 0) + 1,
						" / ",
						projects.length
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						onClick: () => shift(-1),
						children: "Назад"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						onClick: () => shift(1),
						children: "Дальше"
					})]
				})]
			})]
		})]
	});
}
function goToContact() {
	window.setTimeout(() => {
		document.getElementById("contact")?.scrollIntoView();
	}, 40);
}
function Services() {
	const [active, setActive] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "services",
		className: "bg-surface py-20 sm:py-28",
		"aria-labelledby": "services-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Услуги"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "services-title",
					className: "mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl",
					children: "Три формата работы"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg",
					children: "Можно прийти с квартирой, домом или уже готовым проектом, которому нужна комплектация. Объём и состав фиксируем после разговора, а не по шаблону."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12",
				children: services.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "grid items-center gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-12 lg:py-14",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: index % 2 === 1 ? "lg:col-span-6 lg:col-start-7 lg:row-start-1" : "lg:col-span-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Photo, {
							src: service.image,
							alt: service.alt,
							width: service.width,
							height: service.height,
							className: "frame-service w-full"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: index % 2 === 1 ? "lg:col-span-5 lg:col-start-1 lg:row-start-1" : "lg:col-span-5 lg:col-start-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl text-accent",
								children: service.index
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-display text-4xl leading-none",
								children: service.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-base leading-relaxed text-muted",
								children: service.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "secondary",
								className: "mt-6",
								onClick: () => setActive(service),
								children: "Подробнее"
							})
						]
					})]
				}) }, service.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open: active !== null,
			onOpenChange: (next) => {
				if (!next) setActive(null);
			},
			kicker: "Услуга",
			title: active?.title ?? "Услуга",
			description: active?.detail ?? "",
			media: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Photo, {
				src: active.image,
				alt: active.alt,
				width: active.width,
				height: active.height,
				className: "dialog-photo"
			}) : null,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				className: "mt-6",
				onClick: () => {
					setActive(null);
					goToContact();
				},
				children: "Обсудить"
			})
		})]
	});
}
function Logo({ tone = "ink" }) {
	const text = tone === "bg" ? "text-bg" : "text-ink";
	const border = tone === "bg" ? "border-bg" : "border-ink";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-3 ${text}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: `grid size-8 shrink-0 place-items-center border ${border}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 bg-accent" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-2xl leading-none tracking-wide",
			children: "FORMA"
		})]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-line py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#top",
						"aria-label": "FORMA, наверх",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-sm leading-relaxed text-muted",
						children: "Студия дизайна интерьеров квартир и частных домов. Функция, свет и материалы — в одной спокойной концепции."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Навигация в подвале",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Навигация"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							className: "text-sm hover:text-accent",
							children: item.label
						}) }, item.href))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Контакты демонстрации"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: contacts.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [item.label, ": "]
						}), item.value]
					}, item.label))
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto mt-12 flex max-w-7xl flex-col gap-4 border-t border-line px-5 pt-6 sm:px-8 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-xl text-sm leading-relaxed text-muted",
				children: "Демонстрационный лендинг. Студия FORMA вымышлена, интерьеры — концепты, указанные контакты не принимают обращения."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-6 sm:justify-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-ink",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" FORMA"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "press inline-flex min-h-12 items-center gap-2 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
						className: "size-4",
						"aria-hidden": "true"
					}), "Наверх"]
				})]
			})]
		})]
	});
}
function BackToTop() {
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setVisible(window.scrollY > 700);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "#top",
		"aria-label": "Вернуться наверх",
		className: `press fixed bottom-5 right-5 z-30 grid size-12 place-items-center bg-ink text-bg transition-opacity duration-200 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
			className: "size-5",
			"aria-hidden": "true"
		})
	});
}
function goTo(href) {
	window.setTimeout(() => {
		document.getElementById(href.slice(1))?.scrollIntoView();
		history.pushState(null, "", href);
	}, 60);
}
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const closeRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		closeRef.current?.focus();
		const onKey = (event) => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#top",
					className: "shrink-0",
					"aria-label": "FORMA, наверх",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-6 lg:flex",
					"aria-label": "Разделы страницы",
					children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "text-sm text-ink hover:text-accent",
						children: item.label
					}, item.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
						href: "#contact",
						children: "Обсудить проект"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "press grid size-11 place-items-center border border-line text-ink",
						"aria-expanded": open,
						"aria-controls": "mobile-nav",
						onClick: () => setOpen(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
							className: "size-5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Открыть меню"
						})]
					})
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			id: "mobile-nav",
			className: "fixed inset-0 z-50 flex flex-col bg-bg px-5 py-4 sm:px-8",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Меню",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-12 items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						ref: closeRef,
						type: "button",
						className: "press grid size-11 place-items-center border border-line",
						onClick: () => setOpen(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Закрыть меню"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mt-10 flex flex-col gap-2",
					"aria-label": "Мобильная навигация",
					children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "border-b border-line py-3 font-display text-4xl leading-none",
						onClick: (event) => {
							event.preventDefault();
							setOpen(false);
							goTo(item.href);
						},
						children: item.label
					}, item.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
					href: "#contact",
					className: "mt-8",
					onClick: (event) => {
						event.preventDefault();
						setOpen(false);
						goTo("#contact");
					},
					children: "Обсудить проект"
				})
			]
		}) : null]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-4 focus:py-3",
				children: "К содержанию"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Services, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Process, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Advantages, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToTop, {})
		]
	});
}
export { Home as component };
