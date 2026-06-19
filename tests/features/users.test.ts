import { api } from "../helpers/apiClient";

describe("Users - JSONPlaceholder", () => {
  test("GET /users/1 deve retornar usuário com schema válido", async () => {
    // Arrange
    const id = 1;

    // Act
    const response = await api.get(`/users/${id}`);

    // Assert
    expect(response.status).toBe(200);
    expect(typeof response.body.id).toBe("number");
    expect(typeof response.body.name).toBe("string");
    expect(typeof response.body.email).toBe("string");
    expect(response.body.email).toContain("@");
    expect(typeof response.body.username).toBe("string");
  });
});