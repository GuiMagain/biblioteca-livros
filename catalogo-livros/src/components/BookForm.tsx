import { useState, FormEvent } from "react";
import { BookFormData } from "../types";

interface BookFormProps {
  onAddBook: (book: BookFormData) => void;
}

function BookForm({ onAddBook }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!title.trim() || !author.trim()) {
      return;
    }

    onAddBook({ title, author, status });

    setTitle("");
    setAuthor("");
    setStatus("Não lido");
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as "Lido" | "Não lido")}
      >
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default BookForm;
