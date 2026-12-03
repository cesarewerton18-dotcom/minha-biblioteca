# Minha Biblioteca

Aplicativo web para organizar minha coleção pessoal de livros e acompanhar o andamento das leituras. Projeto acadêmico desenvolvido com React + Vite e integrado ao Back4App.

**Link publicado (Vercel):** _cole aqui o link depois de publicar_

## Funcionalidades

- Cadastrar livros (título, autor, gênero, páginas e status de leitura).
- Status: Quero ler, Lendo e Concluído.
- Listar todos os livros, com capa gerada automaticamente.
- Pesquisar por título ou autor.
- Filtrar por status.
- Editar e excluir livros.
- Indicadores: total, concluídos, em andamento e quero ler.
- Dados salvos no Back4App (continuam ali após atualizar a página).

## Tecnologias

React 18, Vite, JavaScript, CSS e Back4App (Parse REST API).

## Como instalar

```bash
npm install
```

## Como configurar o .env

1. Na raiz do projeto, copie o arquivo `.env.example` e renomeie a cópia para `.env`.
2. Abra o `.env` e preencha com as chaves do seu app no Back4App (App Settings > Security & Keys):

```
VITE_APP_ID=sua_application_id
VITE_REST_KEY=sua_rest_api_key
```

O arquivo `.env` está no `.gitignore` e não deve ser enviado ao GitHub.

## Como executar localmente

```bash
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

## Back4App

Classe `Tarefa`: `titulo` (String, obrigatório), `autor` (String), `genero` (String), `paginas` (Number), `status` (String).
