import { api } from "../helpers/apiClient";
import { criarPostPayload } from "../factories/postFactory";
import { postInexistenteBodyEsperado } from "../fixtures/expectations";

describe("Posts - JSONPlaceholder", () => {
  test("GET /posts/1 deve retornar um post existente com título válido", async () => {
    // Arrange
    const id = 1;

    // Act
    const response = await api.get(`/posts/${id}`);

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(id);
    expect(typeof response.body.title).toBe("string");
    expect(response.body.title.trim().length).toBeGreaterThan(0);
  });

  test("GET /posts/9999 deve retornar 404 para recurso inexistente", async () => {
    // Arrange
    const idInexistente = 9999;

    // Act
    const response = await api.get(`/posts/${idInexistente}`);

    // Assert
    expect(response.status).toBe(404);
    expect(response.body).toEqual(postInexistenteBodyEsperado);
  });

  test("POST /posts deve simular criação e retornar id e title enviado", async () => {
    // Arrange
    const payload = criarPostPayload();

    // Act
    const response = await api.post("/posts").send(payload);

    // Assert
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("id");
    expect(typeof response.body.id).toBe("number");
    expect(response.body.title).toBe(payload.title);
  });

  test("PATCH /posts/1 deve simular atualização parcial do título", async () => {
    // Arrange
    const id = 1;
    const payload = { title: "novo título" };

    // Act
    const response = await api.patch(`/posts/${id}`).send(payload);

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(id);
    expect(response.body.title).toBe(payload.title);

    // Limitação: JSONPlaceholder simula PATCH, mas não persiste alteração no servidor.
  });
});