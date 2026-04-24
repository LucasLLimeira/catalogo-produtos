import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";
import FormularioProduto from "../components/FormularioProduto";
import produtosMock from "../data/produtos";

const STORAGE_KEY = "catalogo-produtos";

function Home() {
  const [produtos, setProdutos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : produtosMock;
    } catch {
      return produtosMock;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
  }, [produtos]);

  function adicionarProduto(novoProduto) {
    setProdutos((prev) => [...prev, novoProduto]);
  }

  function removerProduto(id) {
    setProdutos((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div>
      <header className="app-header">
        <h1>🛍️ Catálogo de Produtos</h1>
        <span className="contagem">{produtos.length} produtos</span>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <FormularioProduto onAdicionarProduto={adicionarProduto} />
        </aside>

        <main>
          <div className="lista-produtos">
            {produtos.map((p) => (
              <ProdutoCard key={p.id} {...p} onRemover={removerProduto} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Home;