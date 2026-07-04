import { Book } from "../types";

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

function BookItem({ book, onDelete, onToggleStatus }: BookItemProps) {
  return (
    <li className="book-item">
      <div>
        <strong>{book.title}</strong> — {book.author}
        <span className={`status ${book.status === "Lido" ? "lido" : "nao-lido"}`}>
          {book.status}
        </span>
      </div>
      <div className="book-actions">
        <button onClick={() => onToggleStatus(book)}>
          Marcar como {book.status === "Lido" ? "Não lido" : "Lido"}
        </button>
        <button onClick={() => book._id && onDelete(book._id)}>Remover</button>
      </div>
    </li>
  );
}

export default BookItem;
