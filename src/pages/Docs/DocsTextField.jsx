import styles from "./docs.module.css";

import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Text from "/src/components/Text/Text.jsx";
import TextField from "/src/components/TextField/TextField.jsx";

import userSvg from "/src/images/user.svg";
import lockSvg from "/src/images/lock.svg";
import eyeSvg from "/src/images/eye.svg";

const defaultSnippet = `
<TextField placeholder="Enter some text" />
`;

const leftIconSnippet = `
<TextField
  leftIcon={<img src={userSvg} alt="" />}
  placeholder="Username"
/>
`;

const iconPairSnippet = `
<TextField
  leftIcon={<img src={lockSvg} alt="" />}
  rightIcon={<img src={eyeSvg} alt="" />}
  placeholder="Password"
  type="password"
/>
`;

const DocsTextField = () => {
  return (
    <>
      <Text.h1>TextField</Text.h1>
      <Text>
        The TextField component provides a consistent input field with optional
        icons and placeholder text.
      </Text>

      <hr />

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>A Default TextField</Text.h2>
        <Text>
          The default TextField displays a standard text input.
        </Text>

        <div className={styles.example}>
          <TextField placeholder="Enter some text" />
        </div>

        <Text>
          Use the <code>placeholder</code> prop to display hint text inside the
          input.
        </Text>

        <Codeblock snippet={defaultSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>A Left Icon</Text.h2>
        <Text>
          Add a left icon using the <code>leftIcon</code> prop.
        </Text>

        <div className={styles.example}>
          <TextField leftIcon={<img src={userSvg} alt="" />} placeholder="Username" />
        </div>

        <Codeblock snippet={leftIconSnippet} />
      </div>

      {/* ----------------------------------------------- */}

      <div className={styles.section}>
        <Text.h2>Left and Right Icons</Text.h2>
        <Text>
          Both icon positions can be used together. This is commonly used for
          password fields.
        </Text>

        <div className={styles.example}>
          <TextField
            leftIcon={<img src={lockSvg} alt="" />}
            rightIcon={<img src={eyeSvg} alt="" />}
            placeholder="Password"
            type="password"
          />
        </div>

        <Codeblock snippet={iconPairSnippet} />
      </div>

      {/* ----------------------------------------------- */}
    </>
  );
};

export default DocsTextField;
