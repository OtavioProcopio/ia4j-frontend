# 🚀 Guia de Início Rápido

## Pré-requisitos

- **Docker Desktop** instalado e rodando
- **VS Code** com extensão **Dev Containers**

## 📦 Iniciando o Projeto (3 passos)

### 1️⃣ Clone e Abra o Projeto

```bash
cd /caminho/do/projeto/course-agent-frontend
code .
```

### 2️⃣ Abra no Dev Container

No VS Code:
- Pressione `F1`
- Digite: **"Dev Containers: Reopen in Container"**
- Aguarde (~2-5 min na primeira vez)

### 3️⃣ Inicie o Servidor

No terminal integrado do VS Code:

```bash
npm run dev
```

Pronto! Acesse: http://localhost:3000 🎉

## 🔧 Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de dev (port 3000)

# Build
npm run build           # Build de produção
npm run preview         # Preview da build

# Qualidade de Código
npm run lint            # ESLint
```

## 📚 Backend API

Certifique-se que o backend está rodando em:
- http://localhost:8080

Swagger UI disponível em:
- http://localhost:8080/swagger-ui.html

## 🎯 Primeira Vez?

1. Vá para **Dashboard** (`/`)
2. Clique em **"Criar Curso"**
3. Preencha o formulário:
   - **Tema**: "Introdução ao Python"
   - **Público-Alvo**: "Iniciantes em programação"
   - **Objetivo**: "Aprender fundamentos de Python"
   - **Tom**: "Amigável e didático"
   - **Lições**: 3
4. Clique em **"Criar Curso"**
5. Aguarde ~10 segundos
6. Clique em **"Gerar Roteiros"**
7. Aguarde ~1-2 minutos
8. Clique em **"Aprovar Todos"**
9. Aguarde ~3-5 minutos
10. Ouça os áudios! 🎧

## 🐛 Problemas Comuns

### Container não inicia
```bash
# Verifique se Docker está rodando
docker ps

# Reconstrua o container
F1 → "Dev Containers: Rebuild Container"
```

### Porta 3000 ocupada
```bash
# Mate o processo na porta 3000
# Linux/Mac:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### npm install falha
```bash
# Limpe cache e reinstale
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## 📖 Documentação Completa

- [README.md](README.md) - Documentação principal
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Estrutura detalhada
- [.devcontainer/README.md](.devcontainer/README.md) - Dev Container docs
- [docs/front-end-instruction.md](docs/front-end-instruction.md) - API docs

## 🎨 Stack Tecnológica

- ⚛️ **React 18** - Framework UI
- 📘 **TypeScript** - Type safety
- ⚡ **Vite** - Build tool
- 🎨 **Tailwind CSS** - Styling
- 🚦 **React Router** - Routing
- 📦 **Zustand** - State management
- 🔌 **Axios** - HTTP client
- 🎭 **Lucide React** - Icons

## 💡 Dicas

- Use `Ctrl+Shift+P` para abrir a paleta de comandos
- GitHub Copilot está ativo - use para autocompletar
- Tailwind IntelliSense mostra classes disponíveis
- ESLint e Prettier formatam automaticamente ao salvar
- Hot reload está ativo - mudanças aparecem instantaneamente

## 🆘 Ajuda

Se tiver problemas:
1. Verifique se Docker está rodando
2. Verifique se backend está em localhost:8080
3. Veja os logs no terminal
4. Reconstrua o container
5. Consulte a documentação

---

**Bom desenvolvimento! 🚀**
