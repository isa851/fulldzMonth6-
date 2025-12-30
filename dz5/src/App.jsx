import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Detail from "./Deteil";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/deteil/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
