import { steps } from "../../data/steps";
import { Container } from "../ui/Container";
import { SectionTitle } from "../ui/SectionTitle";
import styles from "./Steps.module.css";

export const Steps = () => (
  <section className={styles.section} id="steps">
    <Container>
      <SectionTitle
        eyebrow="Как работаем"
        title="Понятный путь от идеи до готового дома"
      />
      <div className={styles.list}>
        {steps.map((step) => (
          <article key={step.id}>
            <span>{step.number}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
