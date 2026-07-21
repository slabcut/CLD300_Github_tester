import styles from "./docs.module.css";

import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Menu from "/src/components/Menu/Menu.jsx";
import Text from "/src/components/Text/Text.jsx";

const menuSnippet = `
const pages = [
  { label: "Products", to: "/products" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
];

<Menu items={pages} />
`;

const itemSnippet = `
{
  label: "Products",
  to: "/products"
}
`;

const DocsMenu = () => {

  const pages = [
    { label: "Products", to: "/products" },
    { label: "Pricing", to: "/pricing" },
    { label: "Blog", to: "/blog" },
  ];

  return (

    <>

      <Text.h1>Menu</Text.h1>
      <Text>The Menu component creates a navigation menu from an array of link objects.</Text>

      <hr />



      {/* ----------------------------------------------- */}



      <div className={styles.section}>

        <Text.h2>A Default Menu</Text.h2>
        <Text>Pass an array of objects to the <code>items</code> prop. Each object requires a <code>label</code> and a <code>to</code> value.</Text>

        <div className={styles.example}>

          <Menu items={pages} />

        </div>

        <Text>The Menu component maps over the array and creates a React Router <code>NavLink</code> for each item.</Text>

        <Codeblock snippet={menuSnippet} />

      </div>




      {/* ----------------------------------------------- */}




      <div className={styles.section}>

        <Text.h2>Menu Item Structure</Text.h2>
        <Text>The <code>label</code> value becomes the visible link text. The <code>to</code> value defines the React Router destination.</Text>

        <div className={styles.example}>

          <Text.body>
            label: Products
          </Text.body>

          <Text.body>
            to: /products
          </Text.body>

        </div>

        <Codeblock snippet={itemSnippet} />

      </div>




      {/* ----------------------------------------------- */}



    </>

  );

};

export default DocsMenu;
