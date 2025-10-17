import Card from "./card";
import { pratosPrincipais, sobremesas, bebidas } from "../assets/cardapio";

const Cards = ({ numCategoriaSelecionada }) => {
  const itensCategoria = [pratosPrincipais, sobremesas, bebidas];
  const categoriaSelecionada = itensCategoria[numCategoriaSelecionada];

  return (
    <div className="cards-wrapper">
      {categoriaSelecionada.map((item, index) => (
        <Card
          key={index} 
          titulo={item.nome}
          descricao={item.descricao}
          preco={item.preco}
          imagem={item.imagem}
        />
      ))}
    </div>
  );
};

export default Cards;

