# IA4J Frontend - Dev Container

Este projeto está configurado com um **Dev Container** que fornece um ambiente de desenvolvimento completo e consistente.

## 🐳 O que é um Dev Container?

Um Dev Container é um ambiente de desenvolvimento totalmente configurado executado em um contêiner Docker. Ele garante que todos os desenvolvedores tenham exatamente o mesmo ambiente, ferramentas e extensões.

## 🚀 Como usar

### Pré-requisitos

1. **Docker Desktop** instalado e em execução
   - [Download para Windows/Mac](https://www.docker.com/products/docker-desktop)
   - Para Linux: `sudo apt-get install docker.io docker-compose`

2. **Visual Studio Code** com a extensão **Dev Containers**
   - Instale a extensão: [ms-vscode-remote.remote-containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)

### Abrindo o projeto no Dev Container

1. Abra o projeto no VS Code
2. Pressione `F1` ou `Ctrl+Shift+P` (Windows/Linux) / `Cmd+Shift+P` (Mac)
3. Digite: **"Dev Containers: Reopen in Container"**
4. Aguarde o container ser construído (primeira vez demora ~2-5 min)
5. Pronto! O ambiente estará completamente configurado

### Ou via Command Palette

```
1. F1 ou Ctrl+Shift+P
2. Remote-Containers: Open Folder in Container...
3. Selecione a pasta do projeto
```

## ✨ O que está incluído

### Ambiente Base
- **Node.js 20** (LTS)
- **npm** e **npx**
- **Git** configurado
- **TypeScript** 5.3+

### Extensões VS Code
- ✅ **GitHub Copilot** - Assistente de código com IA
- ✅ **GitHub Copilot Chat** - Chat interativo com IA
- ✅ ESLint - Linting de código
- ✅ Prettier - Formatação automática
- ✅ Tailwind CSS IntelliSense - Autocomplete para classes
- ✅ ES7+ React Snippets - Snippets para React
- ✅ Path Intellisense - Autocomplete de caminhos
- ✅ Auto Rename Tag - Renomeia tags HTML/JSX automaticamente
- ✅ Error Lens - Exibe erros inline
- ✅ Material Icon Theme - Ícones de arquivos

### Portas Configuradas
- **3000** - Frontend (Vite Dev Server)
- **8080** - Backend API (proxy)

### Configurações Automáticas
- ✅ Format on save habilitado
- ✅ ESLint fix on save
- ✅ Prettier como formatador padrão
- ✅ Tab size: 2 espaços
- ✅ Tailwind CSS IntelliSense configurado
- ✅ TypeScript workspace version

## 🛠️ Comandos úteis

Após o container iniciar, você pode executar:

```bash
# Instalar dependências (já executado automaticamente)
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Lint
npm run lint
```

## 🔄 Atualizando o Container

Se você modificar o arquivo `devcontainer.json`:

1. `F1` → **"Dev Containers: Rebuild Container"**
2. Aguarde a reconstrução

## 🐛 Troubleshooting

### Container não inicia
- Certifique-se que o Docker Desktop está em execução
- Verifique se tem espaço em disco suficiente
- Tente: `F1` → "Dev Containers: Rebuild Container Without Cache"

### Extensões não aparecem
- Reabra o container: `F1` → "Dev Containers: Reopen in Container"
- Verifique se a extensão Dev Containers está instalada no VS Code local

### Portas não funcionam
- Verifique se as portas 3000 e 8080 estão livres no host
- No VS Code, vá em "Ports" tab e verifique o status

## 📦 Estrutura do Dev Container

```
.devcontainer/
├── devcontainer.json    # Configuração principal
└── README.md           # Este arquivo
```

## 🎯 Benefícios

- ✅ Ambiente consistente entre desenvolvedores
- ✅ Não polui o sistema host com dependências
- ✅ Onboarding rápido de novos desenvolvedores
- ✅ Todas as extensões e configurações pré-instaladas
- ✅ Isolamento completo do projeto
- ✅ Fácil de compartilhar e versionar

## 🔗 Links Úteis

- [Dev Containers Documentation](https://code.visualstudio.com/docs/devcontainers/containers)
- [Dev Container Specification](https://containers.dev/)
- [Available Features](https://containers.dev/features)
