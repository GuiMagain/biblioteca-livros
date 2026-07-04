import axios from "axios";
import { Book, BookFormData } from "./types";

// Troque SEU_ENDPOINT pelo endpoint gerado em https://crudcrud.com
const API_URL = "https://crudcrud.com/api/SEU_ENDPOINT/livros";

export const getBooks = () => axios.get<Book[]>(API_URL);

export const addBook = (book: BookFormData) => axios.post<Book>(API_URL, book);

export const deleteBook = (id: string) => axios.delete(`${API_URL}/${id}`);

// (Opcional) atualizar o status do livro
export const updateBook = (id: string, book: BookFormData) =>
  axios.put(`${API_URL}/${id}`, book);
