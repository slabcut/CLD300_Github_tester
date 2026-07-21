import styles from "./textfield.module.css";

const TextField = ({type = "text", leftIcon, rightIcon, placeholder, value, onChange }) => {
  



  //create a style object to apply padding if icons are used
  const icn = {
    paddingLeft: leftIcon ? "40px" : undefined,
    paddingRight: rightIcon ? "40px" : undefined,
  };



  return (

    <div className={styles.textfield}>

      <input type={type} placeholder={placeholder} value={value} style={icn} onChange={onChange} />

      {leftIcon && <div className={styles.leftIcon}>{leftIcon} </div> }
      {rightIcon && <div className={styles.rightIcon}>{rightIcon} </div> }
    
    </div>


  );
};

export default TextField;


{/*    <TextField value={name} onChange={(e) => setName(e.target.value)} /> */}
