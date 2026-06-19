export const criarPostValido = () => ({
  title: "Título de teste",
  body: "Corpo do post de teste",
  userId: 1,
});

export const criarPostInvalido = () => ({
  title: "",
});