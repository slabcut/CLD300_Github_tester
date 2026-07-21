import styles from "./docs.module.css";
import Text from "/src/components/Text/Text.jsx";

const DocsOverview = () => {
  return (
    <>
      <Text.h1>Welcome to the Docs</Text.h1>

      <Text>
        Explore the component library, its available options, and examples of
        how each component is used.
      </Text>

      <hr />

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Getting Started</Text.h2>

        <Text>
          Choose a component from the navigation to see a rendered example and
          its corresponding JSX snippet.
        </Text>
      </div>
    </>
  );
};

export default DocsOverview;
