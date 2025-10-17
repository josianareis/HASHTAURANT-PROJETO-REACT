const Card = ({ titulo, descricao, preco, imagem }) => {
  return (
    <div className="card">
      <img src={imagem} alt={titulo} />
      <div className="card-text">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <p className="preco">R$ {preco}</p>
      </div>
    </div>
  );
};

export default Card;
