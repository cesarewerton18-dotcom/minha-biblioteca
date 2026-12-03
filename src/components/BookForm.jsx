import { useEffect, useState } from "react";
import { GENRE_SUGGESTIONS, STATUS_OPTIONS, STATUS_QUERO_LER } from "../constants";

// Serve para cadastrar (book = null) e para editar (book = livro existente)
export default function BookForm({ book, saving, error, onSubmit, onCancel }) {
  const isEditing = Boolean(book);

  const [titulo, setTitulo] = useState(book?.titulo ?? "");
  const [autor, setAutor] = useState(book?.autor ?? "");
  const [genero, setGenero] = useState(book?.genero ?? "");
  const [paginas, setPaginas] = useState(book?.paginas ?? "");
  const [status, setStatus] = useState(book?.status ?? STATUS_QUERO_LER);
  const [localError, setLocalError] = useState("");

  // Fecha com a tecla Esc
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !saving && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel, saving]);

  function handleSubmit(e) {
    e.preventDefault();
    const pages = Number(paginas);

    if (!titulo.trim()) return setLocalError("Informe o título do livro.");
    if (!autor.trim()) return setLocalError("Informe o autor.");
    if (!genero.trim()) return setLocalError("Informe o gênero.");
    if (!Number.isInteger(pages) || pages < 1) {
      return setLocalError("Informe a quantidade de páginas (um número maior que zero).");
    }

    setLocalError("");
    onSubmit({
      titulo: titulo.trim(),
      autor: autor.trim(),
      genero: genero.trim(),
      paginas: pages,
      status,
    });
  }

  const message = localError || error;

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && !saving && onCancel()}>
      <form className="dialog" onSubmit={handleSubmit} role="dialog" aria-modal="true" aria-labelledby="form-title" noValidate>
        <h2 id="form-title">{isEditing ? "Editar livro" : "Novo livro"}</h2>

        <label className="field">
          <span>Título</span>
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} autoFocus />
        </label>

        <label className="field">
          <span>Autor</span>
          <input value={autor} onChange={(e) => setAutor(e.target.value)} />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Gênero</span>
            <input value={genero} onChange={(e) => setGenero(e.target.value)} list="generos" />
            <datalist id="generos">
              {GENRE_SUGGESTIONS.map((g) => (
                <option key={g} value={g} />
              ))}
            </datalist>
          </label>

          <label className="field">
            <span>Páginas</span>
            <input type="number" min="1" inputMode="numeric" value={paginas} onChange={(e) => setPaginas(e.target.value)} />
          </label>
        </div>

        <label className="field">
          <span>Status de leitura</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        {message && (
          <p className="form-error" role="alert">
            {message}
          </p>
        )}

        <div className="dialog-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={saving}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Salvando…" : isEditing ? "Salvar alterações" : "Adicionar"}
          </button>
        </div>
      </form>
    </div>
  );
}
