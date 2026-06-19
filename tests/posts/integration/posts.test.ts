import { api } from "../../helpers/apiClient";
import { assertCreated } from "../../helpers/assertions";
import { criarPostValido, criarPostInvalido } from "../factories/postFactory";

describe("Posts - integração", () => {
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

  test("GET /posts/9999 deve retornar 404 e corpo vazio para recurso inexistente", async () => {
    // Arrange
    const idInexistente = 9999;

    // Act
    const response = await api.get(`/posts/${idInexistente}`);

    // Assert
    expect(response.status).toBe(404);
    expect(response.body).toEqual({});
  });

  test("POST /posts deve simular criação e retornar id e title enviado", async () => {
    // Arrange
    const payload = criarPostValido();

    // Act
    const response = await api.post("/posts").send(payload);

    // Assert
    assertCreated(response, payload.title);
  });

  test("PATCH /posts/1 com payload inválido deve documentar limitação da API pública", async () => {
    // Arrange
    const id = 1;
    const payload = criarPostInvalido();

    // Act
    const response = await api.patch(`/posts/${id}`).send(payload);

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(id);

    // Limitação documentada:
    // A JSONPlaceholder não valida payload inválido com 400 ou 422.
    // Ela simula atualização e retorna 200.
  });
});