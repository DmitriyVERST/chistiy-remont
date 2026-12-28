import { useState } from "react";
import { faq } from "../../data/faq";
import { Container } from "../ui/Container";
import { SectionTitle } from "../ui/SectionTitle";
import styles from "./Faq.module.css";

export const Faq = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.layout}>
          <SectionTitle
            eyebrow="Частые вопросы"
            title="Всё, что важно знать до начала ремонта"
          />
          <div className={styles.list}>
            {faq.map((item, index) => (
              <div className={styles.item} key={item.question}>
                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  aria-expanded={open === index}
                >
                  <span>{item.question}</span>
                  <b>{open === index ? "−" : "+"}</b>
                </button>
                {open === index && <p>{item.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
