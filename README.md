# IA4J - Audio Course Factory (Frontend)

Este é o frontend da aplicação **IA4J Audio Course Factory**, uma plataforma para criação e gerenciamento de cursos em áudio gerados por IA. Desenvolvido com **React**, **TypeScript** e **Vite**.

## 🚀 Tech Stack

- **React 18** - Biblioteca UI
- **TypeScript** - Linguagem
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Estilização
- **Zustand** - Gerenciamento de estado
- **Axios** - Requisições API
- **Lucide React** - Ícones

## 📂 Estrutura do Projeto

Para manter a raiz limpa, os arquivos de configuração foram movidos para a pasta `src/`.

```
/
├── docs/               # Documentação detalhada (ignorada no git)
├── public/             # Ativos estáticos públicos
├── src/                # Código fonte e configurações
│   ├── components/     # Componentes React (common, layout)
│   ├── config/         # Configurações de API e ambiente
│   ├── pages/          # Páginas/Views da aplicação
│   ├── services/       # Integração com backend (Axios)
│   ├── store/          # Gerenciamento de estado (Zustand)
│   ├── types/          # Definições de tipos TypeScript
│   ├── utils/          # Funções utilitárias e constantes
│   ├── vite.config.ts  # Configuração do Vite
│   ├── tsconfig.json   # Configuração do TypeScript
│   └── ...             # Outros arquivos de config (Tailwind, PostCSS, Prettier)
├── index.html          # Ponto de entrada HTML
├── package.json        # Dependências e scripts
└── README.md           # Este arquivo
```

## 🛠️ Como Executar

### Pré-requisitos
- Node.js (v18+) ou Docker instalado.

### Desenvolvimento (Local)
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
   O frontend estará disponível em `http://localhost:3000`.

### Desenvolvimento (Docker/Dev Container)
Este projeto possui suporte nativo para Dev Containers. Se estiver usando VS Code:
1. Abra a pasta do projeto.
2. Clique em **"Reopen in Container"** quando o pop-up aparecer ou via paleta de comandos (`F1`).
3. O ambiente será configurado automaticamente com todas as dependências.

### Build para Produção
```bash
npm run build
```
Os arquivos otimizados serão gerados na pasta `dist/`.

## ⚙️ Configurações

Os arquivos de configuração (`vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, etc.) estão localizados dentro da pasta `src/`. Os scripts no `package.json` já apontam para esses locais:

- **Vite Config:** `src/vite.config.ts`
- **Tailwind Config:** `src/tailwind.config.js`
- **TS Config:** `src/tsconfig.json`

## 📝 Notas
O diretório `/docs` está configurado para ser ignorado pelo Git, servindo apenas para documentação local ou de referência.
