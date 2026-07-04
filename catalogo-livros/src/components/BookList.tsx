import { Book } from "../types";
import BookItem from "./BookItem";

interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

function BookList({ books, onDelete, onToggleStatus }: BookListProps) {
  if (books.length === 0) {
    return <p>Nenhum livro cadastrado.</p>;
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </ul>
  );
}

export default BookList;
