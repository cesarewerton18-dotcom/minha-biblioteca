import BookCover from "./BookCover";
import { STATUS_CONCLUIDO, STATUS_LENDO } from "../constants";

function statusClass(status) {
  if (status === STATUS_CONCLUIDO) return "badge badge-done";
  if (status === STATUS_LENDO) return "badge badge-reading";
  return "badge badge-wish";
}

export default function BookCard({ book, onEdit, onDelete, busy }) {
  return (
    <article className="book">
      <BookCover titulo={book.titulo} autor={book.autor} />

      <div className="book-info">
        <h3 className="book-title">{book.titulo}</h3>
        <p className="book-author">{book.autor || "Autor não informado"}</p>
        <p className="book-meta">
          {[book.genero, book.paginas ? `${book.paginas} páginas` : null]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <span className={statusClass(book.status)}>{book.status || "Sem status"}</span>
      </div>

      <div className="book-actions">
        <button type="button" className="btn btn-ghost" onClick={() => onEdit(book)} disabled={busy}>
          Editar
        </button>
        <button type="button" className="btn btn-danger" onClick={() => onDelete(book)} disabled={busy}>
          {busy ? "Excluindo…" : "Excluir"}
        </button>
      </div>
    </article>
  );
}
