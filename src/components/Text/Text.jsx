import styles from "./text.module.css";

const typeMap = {
  body: "p",
  subtitle: "h3",
};



const renderText = ({ children, color} , type) => {

  console.log(type)
  const Tag = typeMap[type] ?? type;

  return <Tag className={styles[color]}>{children}</Tag>;

};

const Text = (props) => renderText(props, "p");

Text.h1 = (props) => renderText(props, "h1");
Text.h2 = (props) => renderText(props, "h2");
Text.h3 = (props) => renderText(props, "h3");
Text.h4 = (props) => renderText(props, "h4");
Text.body = (props) => renderText(props, "body");
Text.subtitle = (props) => renderText(props, "subtitle");

export default Text;




/*



const Tag = tagMap[type] ?? type;
nullish coalescing operator
means : 
use one of these two possible values   (coalescing)
depending on whether or not the first value is 'nullish'
nullish means its is either undefined or null. 
null ISH because it is "a bit like a truly null variable"
anyhooo...
that line of code is the same as this : 

if (tagMap[type] !== undefined ) {
  Tag = tagMap[type];
} else {
  Tag = type;
}




*/ 