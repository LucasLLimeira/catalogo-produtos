import { useRef, useState } from "react";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Falha ao ler arquivo"));
    reader.readAsDataURL(file);
  });
}

function FormularioProduto({ onAdicionarProduto }) {
  const [form, setForm] = useState({ nome: "", preco: "", descricao: "" });
  const [imagemArquivo, setImagemArquivo] = useState(null);
  const [previewImagem, setPreviewImagem] = useState("");
  const [enviando, setEnviando] = useState(false);
  const inputImagemRef = useRef(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleImagemChange(e) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) {
      setImagemArquivo(null);
      setPreviewImagem("");
      return;
    }
    setImagemArquivo(arquivo);
    setPreviewImagem(URL.createObjectURL(arquivo));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome || !form.preco || !form.descricao || !imagemArquivo) return;

    setEnviando(true);
    let imagemDataUrl = "/placeholder.svg";
    try {
      imagemDataUrl = await fileToDataUrl(imagemArquivo);
    } catch {
      imagemDataUrl = "/placeholder.svg";
    }

    onAdicionarProduto({
      ...form,
      id: crypto.randomUUID(),
      imagem: imagemDataUrl,
    });

    setForm({ nome: "", preco: "", descricao: "" });
    setImagemArquivo(null);
    setPreviewImagem("");
    setEnviando(false);
    if (inputImagemRef.current) inputImagemRef.current.value = "";
  }

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <h2>Adicionar Produto</h2>
      <label htmlFor="campo-nome">Nome do produto</label>
      <input
        id="campo-nome"
        name="nome"
        placeholder="Nome do produto"
        value={form.nome}
        onChange={handleChange}
        required
      />
      <label htmlFor="campo-preco">Preço</label>
      <input
        id="campo-preco"
        name="preco"
        type="number"
        placeholder="Preço"
        min="0"
        step="0.01"
        value={form.preco}
        onChange={handleChange}
        required
      />
      <label htmlFor="campo-descricao">Descrição</label>
      <textarea
        id="campo-descricao"
        name="descricao"
        placeholder="Descrição"
        value={form.descricao}
        onChange={handleChange}
        required
      />
      <label htmlFor="campo-imagem">Imagem do produto</label>
      <input
        id="campo-imagem"
        ref={inputImagemRef}
        name="imagem"
        type="file"
        accept="image/*"
        onChange={handleImagemChange}
        required
      />
      {previewImagem && (
        <img className="preview-imagem" src={previewImagem} alt="Pré-visualização" />
      )}
      <button type="submit" disabled={enviando}>
        {enviando ? "Adicionando..." : "Cadastrar"}
      </button>
    </form>
  );
}

export default FormularioProduto;