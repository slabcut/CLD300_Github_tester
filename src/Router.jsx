
import { Routes, Route, Navigate } from "react-router-dom";

 import Home from "./pages/Home/Home.jsx";
 import Docs from "./pages/Docs/Docs.jsx";
 import DocsOverview from "./pages/Docs/DocsOverview.jsx";
import DocsCard from "./pages/Docs/DocsCard.jsx";
import DocsTypography from "./pages/Docs/DocsTypography.jsx";
import DocsImage from "./pages/Docs/DocsImage.jsx";
import DocsMenu from "./pages/Docs/DocsMenu.jsx";
import DocsButton from "./pages/Docs/DocsButton.jsx";
import DocsTextField from "./pages/Docs/DocsTextField.jsx";

const Router = () => {
  
  return (

    <Routes>
    
      <Route index element={<Home />} />

 <Route path="docs" element={<Docs />} >
        <Route index element={<Navigate to="overview" />} />
        <Route path="overview" element={<DocsOverview />} />
        <Route path="card" element={<DocsCard />} />
        <Route path="typography" element={<DocsTypography />} />
        <Route path="image" element={<DocsImage />} />
        <Route path="menu" element={<DocsMenu />} />
        <Route path="textfield" element={<DocsTextField />} />
        <Route path="button" element={<DocsButton />} />
      </Route> 

    </Routes>
    
  );
}


export default Router;