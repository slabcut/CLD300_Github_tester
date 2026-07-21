
 import "./styles/variables.css";
 import "./styles/app.css";

 import Navbar from "./components/Navbar/Navbar.jsx";
 import Router from "./Router.jsx";
 import Footer from "./components/Footer/Footer.jsx";

const App = () => {
  return (
    <>
       <Navbar/> 
       <Router/> 
       <Footer /> 
    </>
  );
}

export default App;