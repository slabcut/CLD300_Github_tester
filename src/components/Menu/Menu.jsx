import styles from "./menu.module.css";
import { NavLink } from "react-router-dom";

const Menu = ({ items = [] }) => {

  return (

    <nav className={styles.menu}>

      {items.map((item) => (

        <NavLink  key={item.to} to={item.to}>
          {item.label}
        </NavLink>

      ))}

    </nav>

  );

};

export default Menu;

/*

const menuItems = [
  { label: "Home", to: "/" },
  { label: "Docs", to: "/docs" },
  { label: "Components", to: "/components" },
 ];

 <Menu items={menuItems} />

 */
