import { useEffect, useMemo, useState } from "react";
import { createBook, deleteBook, isConfigured, listBooks, updateBook } from "./services/api";
import { STATUS_OPTIONS } from "./constants";
import Stats from "./components/Stats";
import BookCard from "./components/BookCard";
import BookForm from "./components/BookForm";

// Remove acentos e maiúsculas para a pesquisa ser mais amigável
const normalize = (text = "") =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");

  const [formOpen, setFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // GET: carrega os livros do Back4App assim que o app abre
  async function loadBooks() {
    setLoading(true);
    setError("");
    try {
      setBooks(await listBooks());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isConfigured) {
      loadBooks();
    } else {
      setLoading(false);
    }
  }, []);

  // Pesquisa (título ou autor) + filtro por status
  const visibleBooks = useMemo(() => {
    const term = normalize(search.trim());
    return books.filter((book) => {
      const matchesStatus = statusFilter === "Todos" || book.status === statusFilter;
      const matchesSearch =
        !term || normalize(book.titulo).includes(term) || normalize(book.autor).includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [books, search, statusFilter]);

  function openNewForm() {
    setEditingBook(null);
    setFormError("");
    setFormOpen(true);
  }

  function openEditForm(book) {
    setEditingBook(book);
    setFormError("");
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingBook(null);
    setFormError("");
  }

  // POST (novo livro) ou PUT (edição)
  async function handleSave(data) {
    setSaving(true);
    setFormError("");
    try {
      if (editingBook) {
        const updated = await updateBook(editingBook.objectId, data);
        setBooks((prev) =>
          prev.map((b) => (b.objectId === updated.objectId ? { ...b, ...updated } : b))
        );
      } else {
        const created = await createBook(data);
        setBooks((prev) => [created, ...prev]);
      }
      closeForm();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // DELETE: apaga no Back4App e só depois tira da tela
  async function handleDelete(book) {
    if (!window.confirm(`Excluir "${book.titulo}" da sua biblioteca?`)) return;
    setDeletingId(book.objectId);
    setError("");
    try {
      await deleteBook(book.objectId);
      setBooks((prev) => prev.filter((b) => b.objectId !== book.objectId));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>Minha Biblioteca</h1>
          <p className="subtitle">Sua coleção de livros e o andamento de cada leitura.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openNewForm} disabled={!isConfigured}>
          Novo livro
        </button>
      </header>

      {!isConfigured && (
        <div className="notice notice-warn" role="alert">
          <strong>Falta configurar o Back4App.</strong> Crie um arquivo <code>.env</code> na raiz do projeto com{" "}
          <code>VITE_APP_ID</code> e <code>VITE_REST_KEY</code>, depois reinicie o <code>npm run dev</code>.
        </div>
      )}

      {error && (
        <div className="notice notice-error" role="alert">
          <span>{error}</span>
          <span className="notice-actions">
            {isConfigured && books.length === 0 && (
              <button type="button" className="link-btn" onClick={loadBooks}>
                Tentar de novo
              </button>
            )}
            <button type="button" className="link-btn" onClick={() => setError("")}>
              Fechar
            </button>
          </span>
        </div>
      )}

      <Stats books={books} />

      <section className="toolbar" aria-label="Pesquisa e filtros">
        <input
          type="search"
          className="search"
          placeholder="Pesquisar por título ou autor"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Pesquisar por título ou autor"
        />
        <div className="filters" role="group" aria-label="Filtrar por status">
          {["Todos", ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              type="button"
              className={`chip ${statusFilter === status ? "chip-active" : ""}`}
              aria-pressed={statusFilter === status}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </section>

      <main>
        {loading ? (
          <p className="empty">Carregando seus livros…</p>
        ) : !isConfigured ? null : books.length === 0 && !error ? (
          <div className="empty">
            <p>Sua estante está vazia.</p>
            <button type="button" className="btn btn-primary" onClick={openNewForm}>
              Cadastrar o primeiro livro
            </button>
          </div>
        ) : visibleBooks.length === 0 && books.length > 0 ? (
          <p className="empty">Nenhum livro encontrado com esses filtros.</p>
        ) : (
          <div className="grid">
            {visibleBooks.map((book) => (
              <BookCard
                key={book.objectId}
                book={book}
                onEdit={openEditForm}
                onDelete={handleDelete}
                busy={deletingId === book.objectId}
              />
            ))}
          </div>
        )}
      </main>

      {formOpen && (
        <BookForm
          key={editingBook ? editingBook.objectId : "novo"}
          book={editingBook}
          saving={saving}
          error={formError}
          onSubmit={handleSave}
          onCancel={closeForm}
        />
      )}
    </div>
  );
}
