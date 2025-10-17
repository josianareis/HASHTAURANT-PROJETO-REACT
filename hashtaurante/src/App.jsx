import { useState } from 'react';
import "./App.css";
import Categorias from "./components/categorias.jsx";
import Cards from './components/Cards';
import Banner from "./components/Banner";

function App() {
  const [numCategoriaSelecionada, setNumCategoriaSelecionada] = useState(0);

  return (
    <div className="container">
      {/* Banner principal */}
      <Banner />

      {/* Categorias */}
      <Categorias 
        numCategoriaSelecionada={numCategoriaSelecionada} 
        setNumCategoriaSelecionada={setNumCategoriaSelecionada} 
      />

      {/* Cards */}
      <Cards numCategoriaSelecionada={numCategoriaSelecionada} />
    </div>
  );
}

export default App;


