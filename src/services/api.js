// Comunicação com o Back4App usando a Parse REST API.
// As chaves vêm do arquivo .env (nunca ficam escritas aqui).
const APP_ID = import.meta.env.VITE_APP_ID;
const REST_KEY = import.meta.env.VITE_REST_KEY;

const BASE_URL = "https://parseapi.back4app.com/classes/Tarefa";

// true somente se as duas chaves foram preenchidas
export const isConfigured = Boolean(APP_ID && REST_KEY);

async function request(path = "", options = {}) {
  if (!isConfigured) {
    throw new Error(
      "As chaves do Back4App não foram configuradas. Crie o arquivo .env com VITE_APP_ID e VITE_REST_KEY."
    );
  }

  let response;
  try {
    response = await fetch(BASE_URL + path, {
      ...options,
      headers: {
        "X-Parse-Application-Id": APP_ID,
        "X-Parse-REST-API-Key": REST_KEY,
        "Content-Type": "application/json",
      },
    });
  } catch {
    throw new Error("Não foi possível conectar ao Back4App. Verifique sua internet.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        "Back4App recusou o acesso. Confira a Application ID, a REST API Key e as permissões da classe Tarefa."
      );
    }
    throw new Error(data.error || `Erro ${response.status} ao falar com o Back4App.`);
  }
  return data;
}

// GET: lista todos os livros (mais recentes primeiro)
export async function listBooks() {
  const data = await request("?order=-createdAt&limit=1000");
  return data.results;
}

// POST: cria um livro. O Back4App devolve objectId e createdAt.
export async function createBook(book) {
  const data = await request("", { method: "POST", body: JSON.stringify(book) });
  return { ...book, objectId: data.objectId, createdAt: data.createdAt };
}

// PUT: atualiza um livro existente
export async function updateBook(objectId, book) {
  await request(`/${objectId}`, { method: "PUT", body: JSON.stringify(book) });
  return { ...book, objectId };
}

// DELETE: remove um livro
export async function deleteBook(objectId) {
  await request(`/${objectId}`, { method: "DELETE" });
}
