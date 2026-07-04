// Estrutura de um livro vindo/enviado para a API
export interface Book {
  _id?: string;
  title: string;
  author: string;
  status: "Lido" | "Não lido";
}

// Dados do formulário (sem o _id, que é gerado pela API)
export type BookFormData = Omit<Book, "_id">;
