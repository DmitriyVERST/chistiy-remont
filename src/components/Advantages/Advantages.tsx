import { advantages } from "../../data/advantages";
import { Container } from "../ui/Container";
import styles from "./Advantages.module.css";

export const Advantages = () => (
  <section className={styles.section}>
    <Container>
      <div className={styles.intro}>
        <span>Почему мы</span>
        <h2>
          Порядок
          <br />
          на каждом этапе
        </h2>
      </div>
      <div className={styles.grid}>
        {advantages.map((item, index) => (
          <article key={item.id}>
            <i>0{index + 1}</i>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
