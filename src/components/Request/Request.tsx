import { useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import styles from "./Request.module.css";

type Status = "idle" | "submitting" | "sent" | "error";

export const Request = () => {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("https://formspree.io/f/xvkrlaoy", {
        method: "POST",
        body: new FormData(event.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();

      (event.target as HTMLFormElement).reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className={styles.section} id="request">
      <Container>
        <div className={styles.card}>
          <div>
            <span>Начнём с разговора</span>
            <h2>
              Расскажите
              <br />о своей задаче
            </h2>
            <p>
              Оставьте номер — перезвоним в течение рабочего дня и ответим на
              вопросы.
            </p>
          </div>
          <form onSubmit={submit}>
            <label>
              Ваше имя
              <input
                name="name"
                type="text"
                placeholder="Как к вам обращаться"
                required
              />
            </label>
            <label>
              Телефон
              <input
                name="phone"
                type="tel"
                placeholder="+7 (___) ___-__-__"
                required
              />
            </label>
            <Button type="submit" disabled={status === "submitting"}>
              {status === "sent" || status === "submitting"
                ? "Заявка принята"
                : "Оставить заявку"}
              <span>↗</span>
            </Button>
            {status === "sent" && (
              <small>Спасибо! Мы скоро свяжемся с вами.</small>
            )}
            {status === "error" && (
              <small>Что-то пошло не так. Попробуйте ещё раз.</small>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
};
