import styles from "./card.module.css";

const Card = ({ children,pretty,minimal,outlined }) => {
  var cardClass = styles.card;

  if (pretty) {
    cardClass = `${styles.card} ${styles.pretty}`;
  }

  if (minimal) {
    cardClass = `${styles.card} ${styles.minimal}`;
  }

  if (outlined) {
    cardClass = `${styles.card} ${styles.outlined}`;
  }

  return <div className={cardClass}>{children}</div>;
};

export default Card;
