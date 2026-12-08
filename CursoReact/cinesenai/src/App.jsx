<<<<<<< HEAD
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Rodape } from "./components/Rodape";
import DetalheFilme from "./pages/DetalheFilme";
import Login from "./pages/Login";
import Sessoes from "./pages/Sessoes";

//  O BrowserRouter sempre tem que esta no topo porque ele controla qual pagina entra e sai
function App () {

  return (
  <BrowserRouter> 
    <Navbar />
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/filmes/:id" element={<DetalheFilme />} />
      <Route path="*" element={<Home />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/sessoes" element={<Sessoes />} />
    </Routes>

    <Rodape />
  </BrowserRouter>
  );
}

export default App;
=======

import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";


function App() {

  return (
<>
<Navbar />
<Home />

</>
  )
}

export default App;

>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
