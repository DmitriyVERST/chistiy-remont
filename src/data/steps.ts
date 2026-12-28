import type { Step } from "../types";

export const steps: Step[] = [
  {
    id: "request",
    number: "01",
    title: "Заявка",
    description:
      "Вы оставляете заявку или звоните, мы задаём пару вопросов о вашей квартире.",
  },
  {
    id: "measure",
    number: "02",
    title: "Замер и смета",
    description:
      "Приезжаем на замер, считаем точную смету и фиксируем её в договоре.",
  },
  {
    id: "materials",
    number: "03",
    title: "Материалы",
    description:
      "Помогаем выбрать и закупаем материалы со скидками у проверенных поставщиков.",
  },
  {
    id: "work",
    number: "04",
    title: "Ремонт",
    description: "Выполняем работы по графику, убираем за собой каждый день.",
  },
  {
    id: "accept",
    number: "05",
    title: "Приёмка",
    description:
      "Принимаем работу вместе с вами, подписываем акт и выдаём гарантию.",
  },
];
