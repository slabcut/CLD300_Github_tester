import styles from "./docs.module.css";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Button from "/src/components/Button/Button.jsx";
import Text from "/src/components/Text/Text.jsx";

const containedSnippet = `
<Button>Contained Button</Button>
`;

const textSnippet = `
<Button variant="text">Text Button</Button>
`;

const outlinedSnippet = `
<Button variant="outlined">Outlined Button</Button>
`;

const DocsButton = () => {
  return (
    <>
      <Text.h1>Button</Text.h1>

      <Text>The Button component provides consistent styles for actions.</Text>

      <hr />

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Contained Button</Text.h2>

        <Text>The default button uses the contained style.</Text>

        <div className={styles.example}>
          <Button>Contained Button</Button>
        </div>

        <Codeblock snippet={containedSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Text Button</Text.h2>

        <Text>
          Use the <code>text</code> variant for a lower-emphasis action.
        </Text>

        <div className={styles.example}>
          <Button variant="text">Text Button</Button>
        </div>

        <Codeblock snippet={textSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Outlined Button</Text.h2>

        <Text>
          Use the <code>outlined</code> variant for an action with a visible
          border.
        </Text>

        <div className={styles.example}>
          <Button variant="outlined">Outlined Button</Button>
        </div>

        <Codeblock snippet={outlinedSnippet} />
      </div>
    </>
  );
};

export default DocsButton;
