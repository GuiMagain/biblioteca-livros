COMO USAR
=========

1. Instalar as dependências:
   npm install

2. Pegar seu endpoint em https://crudcrud.com e colar em src/api.ts,
   substituindo SEU_ENDPOINT:

   const API_URL = "https://crudcrud.com/api/SEU_ENDPOINT/livros";

3. Rodar o projeto:
   npm run dev

OBS: endpoints do crudcrud expiram depois de algumas horas/uso.
Se parar de funcionar, gere um novo endpoint e atualize a API_URL.

ESTRUTURA
=========
catalogo-livros/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx          (entrada da aplicacao)
    ├── App.tsx           (componente raiz, integra tudo)
    ├── App.css
    ├── index.css
    ├── types.ts          (interfaces/types)
    ├── api.ts            (funcoes de acesso a API crudcrud)
    └── components/
        ├── BookForm.tsx
        ├── BookList.tsx
        └── BookItem.tsx
