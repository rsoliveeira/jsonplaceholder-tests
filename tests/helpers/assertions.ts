export function assertCreated(response: any, expectedTitle: string) {
  expect(response.status).toBe(201);
  expect(response.body).toHaveProperty("id");
  expect(typeof response.body.id).toBe("number");
  expect(response.body.title).toBe(expectedTitle);
}

export function assertValidationError(response: any) {
  expect([400, 422]).toContain(response.status);
  expect(response.body).toBeDefined();
}