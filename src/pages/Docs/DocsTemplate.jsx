import styles from "./docs.module.css";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Template from "/src/components/Template.jsx";
import Text from "/src/components/Text/Text.jsx";

const defaultSnippet = `
<Template />
`;

const DocsTemplate = () => {
  return (
    <>
      <Text.h1>Template</Text.h1>

      <Text>The Template component provides a starting point for a component.</Text>

      <hr />

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Default Template</Text.h2>

        <Text>Render the component without props to use its default output.</Text>

        <div className={styles.example}>
          <Template />
        </div>

        <Codeblock snippet={defaultSnippet} />
      </div>
    </>
  );
};

export default DocsTemplate;
