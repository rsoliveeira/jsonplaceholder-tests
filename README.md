# Testes API JSONPlaceholder

Suíte automatizada usando Jest + Supertest.

## Estrutura

- `helpers/apiClient.ts`: configuração central da API.
- `factories/postFactory.ts`: payloads reutilizáveis.
- `fixtures/expectations.ts`: respostas esperadas fixas.
- `features/posts.test.ts`: testes de posts.
- `features/users.test.ts`: testes de usuários.

## Asserts usados

- Status HTTP: 200, 201 e 404.
- Validação de body.id.
- Validação de title como string não vazia.
- Validação de schema do usuário.
- Validação de email contendo `@`.
- Validação de resposta simulada no POST e PATCH.

## Observação

A JSONPlaceholder é uma API fake para testes e prototipação. POST e PATCH simulam alterações, mas não persistem dados no servidor.

## Rodar localmente

```bash
npm test