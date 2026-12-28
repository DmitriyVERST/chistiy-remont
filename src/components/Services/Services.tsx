import { services } from "../../data/services";
import { Container } from "../ui/Container";
import { SectionTitle } from "../ui/SectionTitle";
import styles from "./Services.module.css";

export const Services = () => (
  <section className={styles.section} id="services">
    <Container>
      <SectionTitle eyebrow="Что мы делаем" title="Ремонт без лишних забот" />
      <div className={styles.grid}>
        {services.map((service, index) => (
          <article className={styles.card} key={service.id}>
            <div className={styles.top}>
              <span className={styles.number}>0{index + 1}</span>
              <span className={styles.arrow}>↗</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <strong>{service.price}</strong>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
