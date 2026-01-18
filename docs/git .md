# GitFlow Workflow - IA4J

## 📋 Índice

1. [O que é GitFlow?](#o-que-é-gitflow)
2. [Estrutura de Branches](#estrutura-de-branches)
3. [Fluxo de Trabalho](#fluxo-de-trabalho)
4. [Comandos Essenciais](#comandos-essenciais)
5. [Convenções de Commits](#convenções-de-commits)
6. [Exemplos Práticos](#exemplos-práticos)

---

## O que é GitFlow?

GitFlow é um modelo de branching Git que define uma estrutura rigorosa de branches projetada para facilitar o desenvolvimento em equipe e o gerenciamento de releases. Foi criado por Vincent Driessen e se tornou um dos workflows mais populares para projetos com releases programadas.

### Vantagens
- ✅ Estrutura clara e organizada
- ✅ Isolamento de features em desenvolvimento
- ✅ Facilita releases e hotfixes
- ✅ Histórico limpo e rastreável
- ✅ Ideal para desenvolvimento em equipe

---

## Estrutura de Branches

### Branches Principais (Permanentes)

#### `main`
- Branch de **produção**
- Contém apenas código estável e testado
- Cada commit representa uma release em produção
- **Nunca** fazer commits diretos nesta branch
- Tags de versão são criadas aqui

#### `develop`
- Branch de **desenvolvimento**
- Integração contínua de features
- Base para criação de feature branches
- Reflete o estado mais recente do desenvolvimento

### Branches de Suporte (Temporárias)

#### `feature/*`
- **Propósito**: Desenvolvimento de novas funcionalidades
- **Origem**: `develop`
- **Destino**: `develop`
- **Nomenclatura**: `feature/nome-da-funcionalidade`
- **Exemplo**: `feature/user-authentication`, `feature/ai-course-planner`

```bash
# Criar e trabalhar em uma feature
git checkout develop
git checkout -b feature/nome-da-funcionalidade
# ... desenvolvimento ...
git add .
git commit -m "feat: descrição da funcionalidade"
git checkout develop
git merge --no-ff feature/nome-da-funcionalidade
git branch -d feature/nome-da-funcionalidade
```

#### `release/*`
- **Propósito**: Preparação para produção
- **Origem**: `develop`
- **Destino**: `main` e `develop`
- **Nomenclatura**: `release/vX.Y.Z`
- **Exemplo**: `release/v1.0.0`, `release/v2.1.0`

```bash
# Criar uma release
git checkout develop
git checkout -b release/v1.0.0
# ... ajustes finais, bump de versão ...
git checkout main
git merge --no-ff release/v1.0.0
git tag -a v1.0.0 -m "Release version 1.0.0"
git checkout develop
git merge --no-ff release/v1.0.0
git branch -d release/v1.0.0
```

#### `hotfix/*`
- **Propósito**: Correção urgente em produção
- **Origem**: `main`
- **Destino**: `main` e `develop`
- **Nomenclatura**: `hotfix/vX.Y.Z`
- **Exemplo**: `hotfix/v1.0.1`, `hotfix/v2.1.1`

```bash
# Criar um hotfix
git checkout main
git checkout -b hotfix/v1.0.1
# ... correção do bug ...
git commit -m "fix: correção crítica de segurança"
git checkout main
git merge --no-ff hotfix/v1.0.1
git tag -a v1.0.1 -m "Hotfix version 1.0.1"
git checkout develop
git merge --no-ff hotfix/v1.0.1
git branch -d hotfix/v1.0.1
```

---

## Fluxo de Trabalho

### 1. Início do Projeto

```bash
# Inicializar repositório
git init

# Criar branch develop
git checkout -b develop

# Adicionar remote
git remote add origin git@github.com:seu-usuario/seu-projeto.git

# Push inicial
git push -u origin main
git push -u origin develop
```

### 2. Desenvolvimento de Feature

```mermaid
graph LR
    A[develop] -->|checkout -b| B[feature/nova-funcionalidade]
    B -->|commit, commit| B
    B -->|merge --no-ff| A
```

**Passos:**
1. Criar feature branch a partir de `develop`
2. Desenvolver e commitar mudanças
3. Fazer merge de volta para `develop`
4. Deletar feature branch

### 3. Preparação de Release

```mermaid
graph LR
    A[develop] -->|checkout -b| B[release/v1.0.0]
    B -->|ajustes finais| B
    B -->|merge --no-ff| C[main]
    B -->|merge --no-ff| A
    C -->|tag| D[v1.0.0]
```

**Passos:**
1. Criar release branch a partir de `develop`
2. Fazer ajustes finais (bump versão, changelog)
3. Merge para `main` e tag de versão
4. Merge de volta para `develop`
5. Deletar release branch

### 4. Correção de Emergência (Hotfix)

```mermaid
graph LR
    A[main] -->|checkout -b| B[hotfix/v1.0.1]
    B -->|correção| B
    B -->|merge --no-ff| A
    B -->|merge --no-ff| C[develop]
    A -->|tag| D[v1.0.1]
```

**Passos:**
1. Criar hotfix branch a partir de `main`
2. Corrigir o bug
3. Merge para `main` e tag de versão
4. Merge de volta para `develop`
5. Deletar hotfix branch

---

## Comandos Essenciais

### Configuração Inicial

```bash
# Clonar repositório
git clone git@github.com:seu-usuario/seu-projeto.git
cd seu-projeto

# Configurar informações do usuário
git config user.name "Seu Nome"
git config user.email "seu.email@example.com"

# Listar branches remotas
git branch -r

# Criar branch local tracking remota
git checkout -b develop origin/develop
```

### Trabalhando com Features

```bash
# Criar nova feature
git checkout develop
git pull origin develop
git checkout -b feature/minha-feature

# Commitar mudanças
git add .
git commit -m "feat: adiciona funcionalidade X"

# Atualizar com develop (rebase opcional)
git checkout develop
git pull origin develop
git checkout feature/minha-feature
git rebase develop

# Finalizar feature
git checkout develop
git merge --no-ff feature/minha-feature
git push origin develop
git branch -d feature/minha-feature
```

### Criando uma Release

```bash
# Criar release branch
git checkout develop
git pull origin develop
git checkout -b release/v1.0.0

# Atualizar versão no pom.xml
# Atualizar CHANGELOG.md
git add pom.xml CHANGELOG.md
git commit -m "chore: bump version to 1.0.0"

# Finalizar release
git checkout main
git merge --no-ff release/v1.0.0
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin main
git push origin v1.0.0

git checkout develop
git merge --no-ff release/v1.0.0
git push origin develop
git branch -d release/v1.0.0
```

### Aplicando um Hotfix

```bash
# Criar hotfix branch
git checkout main
git pull origin main
git checkout -b hotfix/v1.0.1

# Corrigir bug
git add .
git commit -m "fix: corrige vulnerabilidade crítica"

# Atualizar versão
# Editar pom.xml
git add pom.xml
git commit -m "chore: bump version to 1.0.1"

# Finalizar hotfix
git checkout main
git merge --no-ff hotfix/v1.0.1
git tag -a v1.0.1 -m "Hotfix version 1.0.1"
git push origin main
git push origin v1.0.1

git checkout develop
git merge --no-ff hotfix/v1.0.1
git push origin develop
git branch -d hotfix/v1.0.1
```

---

## Convenções de Commits

Seguimos o padrão **Conventional Commits** para manter um histórico claro e automatizar releases.

### Formato

```
<tipo>(<escopo>): <descrição curta>

<corpo opcional>

<rodapé opcional>
```

### Tipos

- **feat**: Nova funcionalidade
- **fix**: Correção de bug
- **docs**: Mudanças na documentação
- **style**: Formatação, espaços, ponto e vírgula (sem mudança de código)
- **refactor**: Refatoração de código (sem adicionar feature ou corrigir bug)
- **perf**: Melhorias de performance
- **test**: Adicionar ou corrigir testes
- **chore**: Tarefas de build, configurações, dependências
- **ci**: Mudanças em CI/CD

### Exemplos

```bash
# Feature
git commit -m "feat(ai): adiciona agente de planejamento de cursos"

# Fix
git commit -m "fix(controller): corrige validação de input no CourseController"

# Docs
git commit -m "docs: atualiza README com instruções de instalação"

# Refactor
git commit -m "refactor(service): simplifica lógica de processamento de lições"

# Chore
git commit -m "chore(deps): atualiza LangChain4j para versão 0.27.0"

# Breaking change
git commit -m "feat(api)!: altera estrutura de resposta do endpoint de cursos

BREAKING CHANGE: O campo 'lessons' agora retorna um array de objetos ao invés de IDs"
```

---

## Exemplos Práticos

### Cenário 1: Desenvolvendo uma Nova Feature

```bash
# 1. Atualizar develop
git checkout develop
git pull origin develop

# 2. Criar feature branch
git checkout -b feature/ai-lesson-enhancer

# 3. Desenvolver
# ... codificar ...
git add src/main/java/com/byt3union/ia4j/ai/LessonEnhancerAgent.java
git commit -m "feat(ai): adiciona agente de aprimoramento de lições"

# ... mais desenvolvimento ...
git add src/main/java/com/byt3union/ia4j/service/LessonEnhancerService.java
git commit -m "feat(service): integra LessonEnhancerAgent ao serviço"

# ... adicionar testes ...
git add src/test/java/com/byt3union/ia4j/service/LessonEnhancerServiceTest.java
git commit -m "test(service): adiciona testes para LessonEnhancerService"

# 4. Atualizar com develop (caso necessário)
git checkout develop
git pull origin develop
git checkout feature/ai-lesson-enhancer
git merge develop

# 5. Finalizar feature
git checkout develop
git merge --no-ff feature/ai-lesson-enhancer
git push origin develop
git branch -d feature/ai-lesson-enhancer
```

### Cenário 2: Release para Produção

```bash
# 1. Criar release branch
git checkout develop
git pull origin develop
git checkout -b release/v1.0.0

# 2. Preparar release
# Atualizar pom.xml: <version>1.0.0</version>
git add pom.xml
git commit -m "chore: bump version to 1.0.0"

# Criar/Atualizar CHANGELOG.md
git add CHANGELOG.md
git commit -m "docs: atualiza changelog para v1.0.0"

# 3. Testes finais e ajustes
# ... executar testes ...
# ... correções de última hora ...

# 4. Merge para main
git checkout main
git pull origin main
git merge --no-ff release/v1.0.0

# 5. Criar tag
git tag -a v1.0.0 -m "Release version 1.0.0 - Course Planner MVP"
git push origin main
git push origin v1.0.0

# 6. Merge de volta para develop
git checkout develop
git merge --no-ff release/v1.0.0
git push origin develop

# 7. Limpar
git branch -d release/v1.0.0
git push origin --delete release/v1.0.0
```

### Cenário 3: Hotfix Urgente

```bash
# 1. Bug crítico identificado em produção
git checkout main
git pull origin main
git checkout -b hotfix/v1.0.1

# 2. Corrigir bug
git add src/main/java/com/byt3union/ia4j/controller/CourseController.java
git commit -m "fix(controller): corrige NPE ao processar curso sem lições"

# 3. Atualizar versão
# Editar pom.xml: <version>1.0.1</version>
git add pom.xml
git commit -m "chore: bump version to 1.0.1"

# 4. Merge para main
git checkout main
git merge --no-ff hotfix/v1.0.1
git tag -a v1.0.1 -m "Hotfix version 1.0.1 - Corrige NPE crítico"
git push origin main
git push origin v1.0.1

# 5. Merge para develop
git checkout develop
git merge --no-ff hotfix/v1.0.1
git push origin develop

# 6. Limpar
git branch -d hotfix/v1.0.1
```

---

## Boas Práticas

### ✅ Fazer

- Sempre usar `--no-ff` ao fazer merge de features/releases/hotfixes
- Manter commits atômicos e com mensagens descritivas
- Testar antes de fazer merge para `develop` ou `main`
- Deletar branches após merge
- Criar tags para todas as releases
- Manter `develop` e `main` sempre em estado deployável
- Fazer pull antes de criar novas branches
- Documentar breaking changes nos commits

### ❌ Evitar

- Commits diretos em `main` ou `develop`
- Branches de longa duração (features devem ser pequenas)
- Merge de features incompletas para `develop`
- Pushes forçados (`git push -f`) em branches compartilhadas
- Misturar funcionalidades diferentes em uma única feature branch
- Deixar branches antigas sem deletar
- Commits sem mensagens descritivas

---

## Referências

- [A successful Git branching model](https://nvie.com/posts/a-successful-git-branching-model/) - Vincent Driessen
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Flow Cheatsheet](https://danielkummer.github.io/git-flow-cheatsheet/)
- [Atlassian GitFlow Workflow](https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow)

---

## Suporte

Para dúvidas ou problemas com o GitFlow neste projeto, consulte:
- [DEVELOPMENT.md](DEVELOPMENT.md) - Guia de desenvolvimento
- [COMO-USAR.md](COMO-USAR.md) - Como usar a aplicação

**Última atualização**: Janeiro 2026
