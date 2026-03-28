# 🎨 Frontend - React + Vite + GraphQL

Interface web da aplicação, construída com **React**, **Vite** e integração com **GraphQL (Apollo Client)**.

---

## 📦 Tecnologias

* React
* Vite
* TypeScript
* Apollo Client (GraphQL)
* React Router
* Docker 🐳

---

# 🐳 🚀 Rodando com Docker (RECOMENDADO)

## ✅ Pré-requisitos

* Docker instalado
* Docker Desktop em execução

---

## ▶️ 1. Build da aplicação

```bash
docker build -t frontend-app .
```

---

## ▶️ 2. Rodar container

```bash
docker run -p 8080:80 frontend-app
```

---

## 🌐 3. Acessar aplicação

```
http://localhost:8080
```

---

# 💻 ⚙️ Rodando local (sem Docker)

## ⚙️ Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
```

---

### 2. Rodar o projeto

```bash
npm run dev
```

A aplicação vai rodar em:

```
http://localhost:5173
```

---

# 🔗 Integração com API

Certifique-se de que o backend está rodando:

```
http://localhost:3001/graphql
```

---

## ⚙️ Configuração do Apollo Client

Arquivo:

```
src/lib/apollo.ts
```

Exemplo:

```ts
const httpLink = createHttpLink({
  uri: 'http://localhost:3001/graphql',
});
```

---

# 📜 Scripts disponíveis

```bash
# rodar em desenvolvimento
npm run dev

# build
npm run build

# preview produção
npm run preview
```

---

# ⚠️ Observações importantes

* O frontend depende do backend rodando
* Verifique se a URL da API está correta no Apollo Client
* Em ambiente Docker, o app é servido via Nginx
* Certifique-se de que o Docker Desktop está em execução

---

# 🚀 Pronto!

Agora você pode rodar o frontend de duas formas:

## 🐳 Docker

```bash
docker build -t frontend-app .
docker run -p 8080:80 frontend-app
```

## 💻 Local

```bash
npm install
npm run dev
```
