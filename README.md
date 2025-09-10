# 🚀 API Formula 1 (Fastify)

Projeto desenvolvido como parte da atividade no bootcamp da **DIO**.
A aplicação simula uma API simples com informações de **times** e **pilotos** de Fórmula 1, utilizando o framework [Fastify](https://www.fastify.io/).

Este projeto foi teve como base o modelo do professor Felipe Aguiar, disponível em:
[Node Blue Boilerplate](https://github.com/felipeAguiarCode/node-blue-boilerplate/releases/tag/release)

---

## 🔧 Tecnologias utilizadas
- [Node.js](https://nodejs.org/)
- [Fastify](https://fastify.io/)
- [@fastify/cors](https://github.com/fastify/fastify-cors)

---

## 📌 Endpoints disponíveis

### Times
- `GET /teams` → Retorna todos os times cadastrados.
- `GET /teams/:id` → Retorna um time específico pelo **id**.

### Pilotos
- `GET /drivers` → Retorna todos os pilotos cadastrados.
- `GET /drivers/:id` → Retorna um piloto específico pelo **id**.

---

## ▶️ Como rodar o projeto

1. Clone este repositório:
   ```bash
   git clone <url-do-repositorio>
