import { site, hero } from "@/data/resort";
import { Picture } from "./PageBanner";
import styles from "./Hero.module.css";
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <div className={styles.intro + " rise"}>
          <div className="eyebrow">{hero.subtitle}</div>
          <h1>
            {hero.headingLine1} <em>{hero.headingLine2}</em>
          </h1>
        </div>
        <div className={styles.thumbs}>
          {site.hero.photos.map((p) => (
            <Picture key={p.image} photo={p} eager />
          ))}
        </div>
      </div>
      <Picture photo={{ image: hero.backgroundImage, imageAlt: hero.backgroundAlt }} eager />
    </section>
  );
}
