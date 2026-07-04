import { useEffect, useState } from "react";
import { Book, BookFormData } from "./types";
import { getBooks, addBook, deleteBook, updateBook } from "./api";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import "./App.css";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    try {
      setLoading(true);
      const response = await getBooks();
      setBooks(response.data);
      setError("");
    } catch (err) {
      setError("Erro ao carregar os livros.");
    } finally {
      setLoading(false);
    }
  }

  async function handleAddBook(newBook: BookFormData) {
    try {
      const response = await addBook(newBook);
      setBooks((prev) => [...prev, response.data]);
    } catch (err) {
      setError("Erro ao adicionar o livro.");
    }
  }

  async function handleDeleteBook(id: string) {
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (err) {
      setError("Erro ao remover o livro.");
    }
  }

  async function handleToggleStatus(book: Book) {
    const updatedStatus = book.status === "Lido" ? "Não lido" : "Lido";
    const updatedBook: BookFormData = {
      title: book.title,
      author: book.author,
      status: updatedStatus,
    };

    try {
      await updateBook(book._id as string, updatedBook);
      setBooks((prev) =>
        prev.map((b) => (b._id === book._id ? { ...b, status: updatedStatus } : b))
      );
    } catch (err) {
      setError("Erro ao atualizar o status do livro.");
    }
  }

  return (
    <div className="app">
      <h1>Catálogo de Livros</h1>

      <BookForm onAddBook={handleAddBook} />

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Carregando livros...</p>
      ) : (
        <BookList
          books={books}
          onDelete={handleDeleteBook}
          onToggleStatus={handleToggleStatus}
        />
      )}
    </div>
  );
}

export default App;
