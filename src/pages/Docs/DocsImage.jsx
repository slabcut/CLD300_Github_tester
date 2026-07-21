import styles from "./docs.module.css";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Text from "/src/components/Text/Text.jsx";
import Image from "/src/components/Image/Image.jsx";

import promotionimg from "/src/images/promotion.jpg";

const defaultSnippet = `
<Image
  src={promotionimg}
  alt="A fun party"
/>
`;

const prettySnippet = `
<Image
  src={promotionimg}
  alt="A fun party"
  pretty
/>
`;

const DocsImage = () => {

  return (

    <>

      <Text.h1>Image</Text.h1>
      <Text>The Image component provides a simple and consistent way to display images throughout your application.</Text>

      <hr />



      {/* ----------------------------------------------- */}



      <div className={styles.section}>

        <Text.h2>A Default Image</Text.h2>
        <Text>The default Image component displays an image using the supplied source and alternative text.</Text>

        <div className={styles.example}>

          <Image
            src={promotionimg}
            alt="A fun party"
          />

        </div>

        <Text>Provide the image source using the <code>src</code> prop and a description using the <code>alt</code> prop.</Text>

        <Codeblock snippet={defaultSnippet} />

      </div>




      {/* ----------------------------------------------- */}




      <div className={styles.section}>

        <Text.h2>A Pretty Image</Text.h2>
        <Text>Add the <code>pretty</code> prop to apply the decorative image styling.</Text>

        <div className={styles.example}>

          <Image
            src={promotionimg}
            alt="A fun party"
            pretty
          />

        </div>

        <Codeblock snippet={prettySnippet} />

      </div>



      {/* ----------------------------------------------- */}



    </>

  );

};

export default DocsImage;
