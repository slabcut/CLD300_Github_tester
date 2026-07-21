import styles from "./docs.module.css";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Text from "/src/components/Text/Text.jsx";

const headingSnippet = `
<Text.h1>h1 Heading</Text.h1>
<Text.h2>h2 Heading</Text.h2>
<Text.h3>h3 Heading</Text.h3>
<Text.h4>h4 Heading</Text.h4>
`;

const subtitleSnippet = `
<Text.subtitle>Subtitle</Text.subtitle>
`;

const bodySnippet = `
<Text.body>Body</Text.body>
`;

const colourSnippet = `
<Text.h3 color="success">Success Heading</Text.h3>
<Text.h3 color="error">Error Heading</Text.h3>
`;

const defaultSnippet = `
<Text>I do not have a variant</Text>
`;

const DocsText = () => {
  return (
    <>
      <Text.h1>Text</Text.h1>

      <Text>The Text component provides consistent text styles throughout the interface.</Text>

      <hr />

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Headings</Text.h2>

        <Text>Use the headings to create a clear hierarchy across page titles and section headings.</Text>

        <div className={styles.example}>
          <Text.h1>h1 Heading</Text.h1>
          <Text.h2>h2 Heading</Text.h2>
          <Text.h3>h3 Heading</Text.h3>
          <Text.h4>h4 Heading</Text.h4>
        </div>

        <Text>Choose a heading component based on the required heading level.</Text>

        <Codeblock snippet={headingSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Subtitles</Text.h2>

        <Text>Subtitles can be used for supporting headings and secondary information.</Text>

        <div className={styles.example}>
          <Text.subtitle>Subtitle</Text.subtitle>
        </div>

        <Codeblock snippet={subtitleSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Body</Text.h2>

        <Text>Body are used for paragraphs and supporting text content.</Text>

        <div className={styles.example}>
          <Text.body>Body</Text.body>
        </div>

        <Codeblock snippet={bodySnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Text Colours</Text.h2>

        <Text>
          Use the <code>color</code> prop to apply a theme colour to the text.
        </Text> 

        <div className={styles.example}>
          <Text.h3 color="success">Success Heading</Text.h3>
          <Text.h3 color="error">Error Heading</Text.h3>
        </div>

        <Codeblock snippet={colourSnippet} />
      </div>
    </>
  );
};

export default DocsText;
