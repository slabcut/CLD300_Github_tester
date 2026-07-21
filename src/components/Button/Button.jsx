
import styles from "./button.module.css";

const Button = ({ variant="contained", children, ...props }) => {

  return (

    <button className={styles[variant]} {...props} > {children}</button>

  );
}

export default Button;
