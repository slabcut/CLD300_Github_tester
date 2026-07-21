import styles from "./docs.module.css";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Card from "/src/components/Card/Card.jsx";
import Text from "/src/components/Text/Text.jsx";
import Image from "/src/components/Image/Image.jsx";
import promotionimg from "/src/images/promotion.jpg";

const defaultSnippet = `
<Card>
  <Text.h3>Hello World</Text.h3>
  <Text.body>Cards Are Fun</Text.body>
</Card>
`;

const prettySnippet = `
<Card pretty>
  <Text.h3>Hello World</Text.h3>
  <Text.body>Cards Are Fun</Text.body>
</Card>
`;

const outlinedSnippet = `
<Card outlined>
  <Text.h3>Hello World</Text.h3>
  <Text.body>Cards Are Fun</Text.body>
</Card>
`;

const imageSnippet = `
<Card>
  <Text.h3>Hello World</Text.h3>
  <Image src={promotionimg} pretty alt="A fun party" />
  <Text.body>Cards Are Fun</Text.body>
</Card>
`;

const DocsCard = () => {
  return (
    <>
      <Text.h1>Card</Text.h1>
      <Text>The Card component groups related content inside a contained layout.</Text>

      <hr />

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>A Default Card</Text.h2>
        <Text>The default Card component displays content without a visible border.</Text>

        <div className={styles.example}>
          <Card>
            <Text.h3>Hello World</Text.h3>
            <Text.body>Cards Are Fun</Text.body>
          </Card>
        </div>

        <Text>Use the Card component and place the card content between its opening and closing tags.</Text>

        <Codeblock snippet={defaultSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>A Pretty Card</Text.h2>
        <Text>
          Add the <code>pretty</code> prop to apply the decorative styling.
        </Text>

        <div className={styles.example}>
          <Card pretty>
            <Text.h3>Hello World</Text.h3>
            <Text.body>Cards Are Fun</Text.body>
          </Card>
        </div>

        <Codeblock snippet={prettySnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>An Outlined Card</Text.h2>
        <Text>
          Add the <code>outlined</code> prop to display a border around the
          card.
        </Text>

        <div className={styles.example}>
          <Card outlined>
            <Text.h3>Hello World</Text.h3>
            <Text.body>Cards Are Fun</Text.body>
          </Card>
        </div>

        <Codeblock snippet={outlinedSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>A Card With an Image</Text.h2>

        <Text>
          Other components such as Image can be placed inside a Card.
        </Text>

        <div className={styles.example}>
          <Card>
            <Text.h3>Hello World</Text.h3>
            <Image src={promotionimg} pretty alt="A fun party" />
            <Text.body>Cards Are Fun</Text.body>
          </Card>
        </div>

        <Codeblock snippet={imageSnippet} />
      </div>

      {/* ----------------------------------------------- */}
    </>
  );
};

export default DocsCard;
