import { reviews } from "../../data/reviews";
import { Container } from "../ui/Container";
import { SectionTitle } from "../ui/SectionTitle";
import styles from "./Reviews.module.css";

export const Reviews = () => (
  <section className={styles.section} id="reviews">
    <Container>
      <SectionTitle
        eyebrow="Нас рекомендуют"
        title="Что говорят клиенты"
        centered
      />
      <div className={styles.grid}>
        {reviews.map((review) => (
          <blockquote key={review.id}>
            <div className={styles.stars}>★★★★★</div>
            <p>«{review.text}»</p>
            <footer>
              <span>{review.author}</span>
              <small>Клиент «Чистого Ремонта»</small>
            </footer>
          </blockquote>
        ))}
      </div>
    </Container>
  </section>
);
