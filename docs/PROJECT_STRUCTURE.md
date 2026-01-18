# 📋 Estrutura Completa do Projeto

## 🎯 Visão Geral

Aplicação Frontend React + TypeScript + Vite para o sistema IA4J Audio Course Factory.

## 📁 Estrutura de Arquivos

```
course-agent-frontend/
│
├── .devcontainer/                 # 🐳 Dev Container Configuration
│   ├── devcontainer.json         # Configuração do ambiente de desenvolvimento
│   └── README.md                 # Documentação do Dev Container
│
├── .vscode/                       # VS Code Settings
│   ├── extensions.json           # Extensões recomendadas
│   └── settings.json             # Configurações do workspace
│
├── docs/                          # 📚 Documentação Original
│   ├── front-end-instruction.md  # Instruções de integração com API
│   ├── usecases.md              # Casos de uso do sistema
│   └── er .md                   # Diagrama ER (vazio)
│
├── src/
│   ├── components/               # ⚛️ Componentes React
│   │   ├── common/              # Componentes reutilizáveis
│   │   │   ├── Alert.tsx        # Componente de alertas (success/error/warning/info)
│   │   │   ├── LoadingSpinner.tsx  # Spinner de carregamento
│   │   │   ├── ProgressBar.tsx     # Barra de progresso
│   │   │   └── StatusBadge.tsx     # Badge de status colorido
│   │   │
│   │   └── layout/              # Componentes de layout
│   │       ├── Header.tsx       # Header com logo e status
│   │       ├── Sidebar.tsx      # Sidebar com navegação
│   │       └── MainLayout.tsx   # Layout principal (Header + Sidebar + Content)
│   │
│   ├── config/                   # ⚙️ Configurações
│   │   └── api.ts               # Configuração do Axios com interceptors
│   │
│   ├── pages/                    # 📄 Páginas da aplicação
│   │   ├── Dashboard.tsx        # Dashboard principal com estatísticas
│   │   ├── CoursesList.tsx      # Lista de todos os cursos
│   │   ├── CreateCourse.tsx     # Formulário de criação de curso
│   │   ├── CourseDetails.tsx    # Detalhes do curso com lições
│   │   └── Monitoring.tsx       # Monitoramento do sistema
│   │
│   ├── services/                 # 🌐 Serviços de API
│   │   ├── courseService.ts     # Endpoints de cursos
│   │   └── lessonService.ts     # Endpoints de lições
│   │
│   ├── store/                    # 📦 Estado Global (Zustand)
│   │   ├── courseStore.ts       # Store de cursos
│   │   └── uiStore.ts           # Store de UI (sidebar, etc)
│   │
│   ├── types/                    # 🔷 TypeScript Types
│   │   └── index.ts             # Todos os tipos e interfaces
│   │
│   ├── utils/                    # 🛠️ Utilitários
│   │   ├── constants.ts         # Constantes da aplicação
│   │   └── helpers.ts           # Funções auxiliares
│   │
│   ├── App.tsx                   # 🎯 Componente principal
│   ├── main.tsx                  # 🚀 Entry point
│   ├── index.css                 # 🎨 Estilos globais (Tailwind)
│   └── vite-env.d.ts            # Tipos do Vite
│
├── .editorconfig                 # Configuração do editor
├── .eslintrc.cjs                 # ESLint config
├── .gitignore                    # Git ignore
├── .prettierrc                   # Prettier config
├── index.html                    # HTML principal
├── package.json                  # Dependências e scripts
├── postcss.config.js             # PostCSS config
├── tailwind.config.js            # Tailwind config
├── tsconfig.json                 # TypeScript config
├── tsconfig.node.json            # TypeScript config (Node)
├── vite.config.ts                # Vite config
└── README.md                     # Documentação principal
```

## 🎨 Páginas Implementadas

### 1. Dashboard (`/`)
- Estatísticas gerais (total, concluídos, em progresso, erros)
- Lista de cursos recentes
- Cards com métricas
- Navegação rápida

### 2. Courses List (`/courses`)
- Grid de todos os cursos
- Status visual com badges
- Click para ver detalhes

### 3. Create Course (`/create`)
- Formulário completo de criação
- Campos: tema, público, objetivo, tom, nº lições, voz, auto-approve
- Validações
- Feedback visual

### 4. Course Details (`/courses/:id`)
- Informações completas do curso
- Lista de lições com status
- Ações: Gerar Roteiros, Aprovar Todos
- Preview de roteiros
- Player de áudio (quando disponível)
- Polling automático para atualização de progresso

### 5. Monitoring (`/monitoring`)
- Health check da API
- Status dos serviços
- Links para documentação (Swagger)
- Informações do sistema

## 🔧 Funcionalidades Implementadas

### State Management (Zustand)
- **courseStore**: Gerencia cursos e lições
- **uiStore**: Gerencia estado da UI (sidebar)

### API Integration
- Axios configurado com interceptors
- Tratamento de erros global
- Logging de requests/responses
- Timeout configurado (60s)

### UI Components
- Alert (4 tipos: success, error, warning, info)
- LoadingSpinner (3 tamanhos)
- ProgressBar (com label e percentual)
- StatusBadge (cores automáticas por status)

### Features
- ✅ Responsive (Mobile-first)
- ✅ Tailwind CSS (utility-first)
- ✅ TypeScript (type-safe)
- ✅ Polling para status updates
- ✅ Error handling
- ✅ Loading states
- ✅ Audio player integrado
- ✅ Real-time progress tracking

## 🐳 Dev Container

### Incluído:
- Node.js 20 (LTS)
- Git
- Extensões VS Code pré-instaladas:
  - ✅ GitHub Copilot
  - ✅ GitHub Copilot Chat
  - ✅ ESLint
  - ✅ Prettier
  - ✅ Tailwind CSS IntelliSense
  - ✅ React Snippets
  - ✅ Auto Rename Tag
  - ✅ Error Lens
  - E mais...

### Portas:
- 3000: Frontend (Vite)
- 8080: Backend API (proxy)

## 🚀 Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia dev server (port 3000)

# Build
npm run build        # Build de produção

# Preview
npm run preview      # Preview da build

# Lint
npm run lint         # Executa ESLint
```

## 🎯 Fluxo de Uso da Aplicação

1. **Criar Curso**
   - Dashboard → "Criar Curso"
   - Preencher formulário
   - Submit → AI gera planejamento (5-15s)

2. **Gerar Roteiros**
   - Abrir curso criado
   - "Gerar Roteiros" → AI escreve roteiros (1-3min)
   - Polling automático monitora progresso

3. **Aprovar e Gerar Áudio**
   - Revisar roteiros
   - "Aprovar Todos" → Envia para fila de áudio
   - Polling monitora processamento

4. **Consumir Conteúdo**
   - Áudios aparecem automaticamente
   - Player integrado na página
   - Download disponível

## 🔐 Segurança

- Atualmente sem autenticação (planejado para futuro)
- CORS configurado no backend
- Validações no frontend e backend

## 📊 Status dos Cursos

- `DRAFT`: Rascunho inicial
- `PLANNING_COMPLETE`: Planejamento completo
- `GENERATING_SCRIPTS`: Gerando roteiros
- `SCRIPTS_READY`: Roteiros prontos para aprovação
- `PROCESSING_AUDIO`: Processando áudio
- `COMPLETED`: Curso completo
- `ERROR`: Erro no processamento

## 📊 Status das Lições

- `WAITING_SCRIPT`: Aguardando roteiro
- `GENERATING_SCRIPT`: Gerando roteiro
- `SCRIPT_READY`: Roteiro pronto
- `QUEUED_FOR_AUDIO`: Na fila para áudio
- `PROCESSING_AUDIO`: Processando áudio
- `AUDIO_READY`: Áudio disponível
- `ERROR`: Erro no processamento

## 🎨 Design System

### Cores Principais
- **Primary**: Blue (#0ea5e9 - #0284c7)
- **Secondary**: Purple (#a855f7 - #9333ea)
- **Success**: Green
- **Warning**: Yellow
- **Error**: Red
- **Info**: Blue

### Componentes Reutilizáveis
- `.btn-primary`: Botão primário
- `.btn-secondary`: Botão secundário
- `.card`: Container de conteúdo
- `.input-field`: Campo de formulário
- `.label`: Label de formulário

## 📝 Próximas Melhorias Sugeridas

1. Autenticação e autorização
2. Filtros e busca na lista de cursos
3. Edição de cursos existentes
4. Exclusão de cursos
5. Regeneração individual de roteiros/áudios
6. Dashboard com gráficos
7. Notificações em tempo real (WebSocket)
8. Testes unitários e E2E
9. PWA capabilities
10. Dark mode

## 🤝 Como Contribuir

1. Use o Dev Container
2. Siga a estrutura existente
3. TypeScript strict mode
4. Componentes pequenos e reutilizáveis
5. Tailwind CSS (sem CSS custom)
6. Mobile-first approach
7. Commits semânticos

---

**Desenvolvido com ❤️ usando React, TypeScript, Tailwind CSS e Vite**
