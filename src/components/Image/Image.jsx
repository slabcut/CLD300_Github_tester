import styles from "./image.module.css";

var placeholder = "https://placehold.co/600x400";

const Image = ({ src = placeholder, pretty, ...props }) => {
  console.log(pretty);
  return (
    <img
      src={src}
      className={`${styles.default} ${pretty ? styles.decoration : ""}`}
      {...props}
    />
  );
};

export default Image;


//       className={`${styles.default} ` + (pretty && `${styles.decoration}`)}
