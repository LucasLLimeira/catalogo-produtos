function ProdutoCard({ id, nome, preco, descricao, imagem, onRemover }) {
  return (
    <div className="produto-card">
      <img
        src={imagem}
        alt={nome}
        width="300"
        height="130"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/placeholder.svg";
        }}
      />
      <div className="info">
        <h3>{nome}</h3>
        <p>{descricao}</p>
        <span>R$ {Number(preco).toFixed(2)}</span>
        <button className="btn-remover" onClick={() => onRemover(id)}>
          Remover
        </button>
      </div>
    </div>
  );
}

export default ProdutoCard;