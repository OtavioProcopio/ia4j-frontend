# IA4J - Audio Course Factory (Frontend)

![React](https://img.shields.io/badge/React-18-blue?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat&logo=tailwind-css)

Interface administrativa para a fábrica de cursos em áudio IA4J. Através desta interface, é possível criar cursos, revisar roteiros gerados por IA e monitorar a produção de áudios.

## 🚀 Tech Stack

- **React 18** (UI Library)
- **TypeScript** (Linguagem)
- **Vite** (Build Tool)
- **Tailwind CSS** (Estilização)
- **Zustand** (State Management)
- **Axios** (API Client)

## 🛠️ Como Executar

### Pré-requisitos
- Node.js (v18+)
- Backend ([ia4j](../ia4j)) rodando em `localhost:8080`

### Passo a Passo

1. **Instalar Dependências:**
   ```bash
   npm install
   ```

2. **Configuração de Ambiente (Opcional):**
   Crie um arquivo `.env` na raiz do frontend (ou `src/.env.local` dependendo da config do Vite) se desejar apontar para um backend diferente:
   ```env
   VITE_API_URL=http://localhost:8080/api/v1
   ```

3. **Iniciar Servidor de Desenvolvimento:**
   ```bash
   npm run dev
   ```
   O frontend estará acessível em `http://localhost:3000`.

## 🔄 Integração com o Backend

O frontend depende do backend **ia4j** para funcionar.
- Certifique-se de que o backend foi iniciado via `make dev-local`.
- As chamadas da API são roteadas via proxy do Vite para evitar problemas de CORS durante o desenvolvimento.

## 📂 Estrutura de Pastas

```
src/
├── components/     # Componentes reutilizáveis e layouts
├── config/         # Configurações de API (Axios instance)
├── pages/          # Páginas principais (Dashboard, Listagem, Criação)
├── services/       # Camada de comunicação com a API
├── store/          # Estados globais (Cursos, UI)
├── types/          # Tipagem TypeScript
└── utils/          # Helpers e constantes
```

## 📦 Build para Produção
```bash
npm run build
```
Os arquivos gerados em `dist/` podem ser servidos por qualquer servidor estático.

---
© 2024 IA4J Team
