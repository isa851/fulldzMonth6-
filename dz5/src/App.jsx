import Home from "./Home";
import Deteil from "./Deteil";
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  return (
    <BrowserRouter>
    <Header/>                                                                                                                   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<Deteil />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
