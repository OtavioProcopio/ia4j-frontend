# 🖥️ Guia de Integração para Frontend

> Guia completo para implementar o frontend do IA4J - Audio Course Factory

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Base URL e Autenticação](#base-url-e-autenticação)
3. [Documentação Interativa (Swagger)](#documentação-interativa-swagger)
4. [Endpoints da API](#endpoints-da-api)
5. [Fluxos de Implementação](#fluxos-de-implementação)
6. [Estados e Transições](#estados-e-transições)
7. [Tratamento de Erros](#tratamento-de-erros)
8. [Exemplos de Código](#exemplos-de-código)

---

## Visão Geral

O IA4J é uma API REST que permite criar cursos em áudio usando IA. O frontend deve implementar:

1. **Criação de Cursos** - Formulário para definir tema, público, objetivo
2. **Geração de Roteiros** - Disparo e acompanhamento da geração via IA
3. **Aprovação** - Revisar roteiros e aprovar para gerar áudio
4. **Reprodução** - Player de áudio para lições prontas
5. **Monitoramento** - Dashboard de status e progresso

---

## Base URL e Autenticação

```
Base URL: http://localhost:8080/api/v1
```

> ⚠️ Atualmente não há autenticação implementada. Planejado para versões futuras.

### Versionamento da API

A API utiliza versionamento via URL path:
- **v1** (atual): `/api/v1/courses`, `/api/v1/lessons`, `/api/v1/health`

### Headers Padrão

```http
Content-Type: application/json
Accept: application/json
```

---

## Documentação Interativa (Swagger)

A API possui documentação interativa via Swagger UI:

| Recurso | URL |
|---------|-----|
| **Swagger UI** | http://localhost:8080/swagger-ui.html |
| **OpenAPI JSON** | http://localhost:8080/v3/api-docs |
| **OpenAPI YAML** | http://localhost:8080/v3/api-docs.yaml |

### Funcionalidades do Swagger UI

- 📖 Documentação completa de todos os endpoints
- ▶️ **Try it out** - Testar endpoints diretamente no browser
- 📋 Schemas de request/response
- 🔍 Filtro por tags (Courses, Lessons, Health)

---

## Endpoints da API

### 🏥 Health Check

#### Verificar Status do Sistema

```http
GET /api/v1/health
```

**Resposta (200 OK):**
```json
{
  "status": "UP",
  "service": "ia4j-audio-course-factory",
  "version": "1.1.0"
}
```

Use para: Mostrar indicador de conexão no header/footer.

---

### 📚 Courses (Cursos)

#### Criar Novo Curso

```http
POST /api/v1/courses
```

**Request Body:**
```json
{
  "theme": "Python para Data Science",
  "targetAudience": "Cientistas de dados iniciantes",
  "objective": "Dominar pandas, numpy e matplotlib",
  "tone": "Técnico e prático",
  "totalLessons": 5,
  "voiceId": "21m00Tcm4TlvDq8ikWAM",  // opcional
  "autoApprove": false                  // opcional
}
```

| Campo | Tipo | Obrigatório | Validação |
|-------|------|-------------|-----------|
| `theme` | string | ✅ | não vazio |
| `targetAudience` | string | ✅ | não vazio |
| `objective` | string | ✅ | não vazio |
| `tone` | string | ✅ | não vazio |
| `totalLessons` | integer | ❌ | 1-20 (default: 5) |
| `voiceId` | string | ❌ | ID válido do ElevenLabs |
| `autoApprove` | boolean | ❌ | default: false |

**Resposta (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "theme": "Python para Data Science",
  "targetAudience": "Cientistas de dados iniciantes",
  "objective": "Dominar pandas, numpy e matplotlib",
  "tone": "Técnico e prático",
  "totalLessons": 5,
  "voiceId": "21m00Tcm4TlvDq8ikWAM",
  "status": "PLANNING_COMPLETE",
  "lessons": [
    {
      "id": "lesson-uuid-1",
      "orderIndex": 1,
      "title": "Introdução ao Python",
      "topics": "Instalação\nVariáveis\nTipos de dados",
      "status": "WAITING_SCRIPT",
      "scriptContent": null,
      "audioUrl": null
    }
  ],
  "createdAt": "2026-01-10T12:00:00Z"
}
```

**⏱️ Tempo esperado:** 5-15 segundos (IA gera planejamento)

---

#### Listar Todos os Cursos

```http
GET /api/courses
```

**Resposta (200 OK):**
```json
[
  {
    "id": "uuid-1",
    "theme": "Python para Data Science",
    "status": "COMPLETED",
    "totalLessons": 5,
    "createdAt": "2026-01-10T12:00:00Z"
  },
  {
    "id": "uuid-2",
    "theme": "JavaScript Moderno",
    "status": "GENERATING_SCRIPTS",
    "totalLessons": 8,
    "createdAt": "2026-01-09T10:00:00Z"
  }
]
```

---

#### Buscar Curso por ID

```http
GET /api/courses/{id}
```

**Resposta (200 OK):** Retorna curso completo com todas as lições (igual ao POST).

**Resposta (404 Not Found):**
```json
{
  "status": 404,
  "error": "COURSE_NOT_FOUND",
  "message": "Curso não encontrado: {id}",
  "timestamp": "2026-01-10T12:00:00Z"
}
```

---

#### Consultar Status do Curso

```http
GET /api/courses/{id}/status
```

**Resposta (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "status": "PROCESSING_AUDIO",
  "total": 5,
  "completed": 2,
  "progress": 40
}
```

Use para: Progress bar, polling de atualização.

---

#### Gerar Roteiros do Curso

```http
POST /api/courses/{id}/generate-scripts?autoApprove=false
```

| Query Param | Tipo | Default | Descrição |
|-------------|------|---------|-----------|
| `autoApprove` | boolean | `false` | Se `true`, envia direto para gerar áudio |

**Resposta (200 OK):** Retorna curso atualizado com roteiros nas lições.

**⏱️ Tempo esperado:** 1-3 minutos (depende do número de lições)

---

#### Aprovar Todas as Lições

```http
POST /api/courses/{id}/approve-all
```

**Resposta (200 OK):** Retorna curso com lições em `QUEUED_FOR_AUDIO`.

---

### 📖 Lessons (Lições)

#### Buscar Lição por ID

```http
GET /api/lessons/{id}
```

**Resposta (200 OK):**
```json
{
  "id": "lesson-uuid",
  "orderIndex": 1,
  "title": "Introdução ao Python",
  "topics": "Instalação\nVariáveis\nTipos de dados",
  "status": "AUDIO_READY",
  "scriptContent": "Olá! Bem-vindo à primeira aula do nosso curso...",
  "audioUrl": "https://supabase.co/storage/v1/.../lesson_01.mp3",
  "audioDurationSeconds": 180,
  "errorMessage": null
}
```

---

#### Consultar Status da Lição

```http
GET /api/lessons/{id}/status
```

**Resposta (200 OK):**
```json
{
  "id": "lesson-uuid",
  "status": "PROCESSING_AUDIO",
  "hasAudio": false
}
```

---

#### Obter Roteiro da Lição

```http
GET /api/lessons/{id}/script
```

**Resposta (200 OK):**
```json
{
  "id": "lesson-uuid",
  "title": "Introdução ao Python",
  "script": "Olá! Bem-vindo à primeira aula...",
  "words": 450
}
```

Use para: Preview de roteiro, estimativa de duração (1 palavra ≈ 0.4s).

---

#### Aprovar Lição Individual

```http
POST /api/lessons/{id}/approve
```

**Resposta (200 OK):**
```json
{
  "message": "Approved",
  "id": "lesson-uuid"
}
```

---

#### Gerar Áudio Diretamente (Bypass)

```http
POST /api/lessons/{id}/generate-audio
```

**Resposta (200 OK):**
```json
{
  "message": "Audio queued",
  "id": "lesson-uuid"
}
```

Use para: Regenerar áudio após erro, testes.

---

## Fluxos de Implementação

### 🔄 Fluxo Principal (Com Aprovação Manual)

```
┌──────────────┐     ┌─────────────────┐     ┌──────────────┐
│  Formulário  │────▶│  POST /courses  │────▶│   Aguardar   │
│  de Criação  │     │   (5-15 seg)    │     │   Resposta   │
└──────────────┘     └─────────────────┘     └──────┬───────┘
                                                    │
                     ┌─────────────────┐            │
                     │  Exibir Curso   │◀───────────┘
                     │  + Lições       │
                     └────────┬────────┘
                              │ [Botão: Gerar Roteiros]
                              ▼
                     ┌─────────────────┐
                     │ POST .../       │
                     │ generate-scripts│
                     │   (1-3 min)     │
                     └────────┬────────┘
                              │
                     ┌────────▼────────┐
                     │  Polling Status │◀──────────────┐
                     │  GET .../status │               │
                     └────────┬────────┘               │
                              │                        │
                      progress < 100?──────────────────┘
                              │ progress = 100
                              ▼
                     ┌─────────────────┐
                     │ Exibir Roteiros │
                     │ para Revisão    │
                     └────────┬────────┘
                              │ [Botão: Aprovar Todos]
                              ▼
                     ┌─────────────────┐
                     │ POST .../       │
                     │ approve-all     │
                     └────────┬────────┘
                              │
                     ┌────────▼────────┐
                     │  Polling Status │◀──────────────┐
                     │  (áudio)        │               │
                     └────────┬────────┘               │
                              │                        │
                     completed < total?────────────────┘
                              │ completed = total
                              ▼
                     ┌─────────────────┐
                     │  Curso Pronto!  │
                     │  Exibir Player  │
                     └─────────────────┘
```

### ⚡ Fluxo Rápido (Auto-Aprovação)

```typescript
// 1. Criar curso com autoApprove
const course = await api.post('/courses', {
  theme: 'Python Básico',
  targetAudience: 'Iniciantes',
  objective: 'Aprender fundamentos',
  tone: 'Amigável',
  totalLessons: 5,
  autoApprove: true  // Chave!
});

// 2. Gerar scripts (já envia para áudio automaticamente)
await api.post(`/courses/${course.id}/generate-scripts?autoApprove=true`);

// 3. Polling até completar
const poll = setInterval(async () => {
  const status = await api.get(`/courses/${course.id}/status`);
  if (status.progress === 100) {
    clearInterval(poll);
    showPlayer(course.id);
  }
}, 5000); // Cada 5 segundos
```

---

## Estados e Transições

### Status do Curso (`CourseStatus`)

```
┌───────┐   POST    ┌──────────────────┐   generate   ┌────────────────────┐
│ DRAFT │─────────▶│ PLANNING_COMPLETE │────────────▶│ GENERATING_SCRIPTS │
└───────┘  /courses └──────────────────┘   -scripts   └─────────┬──────────┘
                                                                 │
                    ┌───────────┐   approve-all   ┌─────────────▼──────────┐
                    │ COMPLETED │◀────────────────│   PROCESSING_AUDIO     │
                    └───────────┘                 └────────────────────────┘
                          ▲                                    │
                          │ (todos áudios prontos)             │ (erro)
                          │                                    ▼
                          │                              ┌───────────┐
                          └──────────────────────────────│   ERROR   │
                                                         └───────────┘
```

### Status da Lição (`LessonStatus`)

| Status | Descrição | Ação do Usuário | Cor Sugerida |
|--------|-----------|-----------------|--------------|
| `WAITING_SCRIPT` | Aguardando geração de roteiro | Gerar Roteiros | 🔵 Azul |
| `SCRIPT_READY` | Roteiro gerado | Revisar e Aprovar | 🟡 Amarelo |
| `PENDING_APPROVAL` | Aguardando aprovação | Aprovar | 🟠 Laranja |
| `QUEUED_FOR_AUDIO` | Na fila para áudio | Aguardar | ⚪ Cinza |
| `PROCESSING_AUDIO` | Gerando áudio | Aguardar | 🔵 Azul (loading) |
| `AUDIO_READY` | Áudio disponível | Reproduzir | 🟢 Verde |
| `ERROR` | Erro no processamento | Retry | 🔴 Vermelho |

---

## Tratamento de Erros

### Formato de Erro Padrão

```json
{
  "status": 400,
  "error": "VALIDATION_ERROR",
  "message": "Tema principal é obrigatório",
  "timestamp": "2026-01-10T12:00:00Z"
}
```

### Códigos de Erro Comuns

| HTTP Status | Código | Descrição | Ação do Frontend |
|-------------|--------|-----------|------------------|
| 400 | `VALIDATION_ERROR` | Campos inválidos | Mostrar erros no formulário |
| 400 | `INVALID_STATE` | Operação inválida para o status atual | Atualizar UI e informar usuário |
| 404 | `COURSE_NOT_FOUND` | Curso não existe | Redirecionar para lista |
| 404 | `LESSON_NOT_FOUND` | Lição não existe | Recarregar curso |
| 429 | `EXTERNAL_API_CLIENT_ERROR` | Rate limit atingido | Aguardar e retry automático |
| 503 | `EXTERNAL_API_SERVER_ERROR` | Serviço externo indisponível | Mostrar mensagem e retry |
| 503 | `MESSAGING_ERROR` | RabbitMQ indisponível | Informar e tentar novamente |

### Estratégia de Retry

```typescript
async function fetchWithRetry(url: string, retries = 3, delay = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (response.status === 503 || response.status === 429) {
        await sleep(delay * Math.pow(2, i)); // Exponential backoff
        continue;
      }
      return response.json();
    } catch (error) {
      if (i === retries - 1) throw error;
      await sleep(delay * Math.pow(2, i));
    }
  }
}
```

---

## Exemplos de Código

### React: Hook para Criar Curso

```typescript
import { useState } from 'react';

interface CourseInput {
  theme: string;
  targetAudience: string;
  objective: string;
  tone: string;
  totalLessons: number;
}

export function useCreateCourse() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createCourse = async (input: CourseInput) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message);
      }

      return await response.json();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro desconhecido');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return { createCourse, loading, error };
}
```

### React: Componente de Polling de Status

```typescript
import { useEffect, useState } from 'react';

interface CourseStatus {
  id: string;
  status: string;
  total: number;
  completed: number;
  progress: number;
}

export function CourseProgress({ courseId }: { courseId: string }) {
  const [status, setStatus] = useState<CourseStatus | null>(null);

  useEffect(() => {
    const interval = setInterval(async () => {
      const res = await fetch(`/api/courses/${courseId}/status`);
      const data = await res.json();
      setStatus(data);

      if (data.progress === 100 || data.status === 'COMPLETED') {
        clearInterval(interval);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [courseId]);

  if (!status) return <div>Carregando...</div>;

  return (
    <div>
      <progress value={status.completed} max={status.total} />
      <span>{status.progress}% concluído</span>
      <span>({status.completed}/{status.total} lições)</span>
    </div>
  );
}
```

### Vue 3: Composable para API

```typescript
import { ref } from 'vue';

export function useCourseApi() {
  const loading = ref(false);
  const error = ref<string | null>(null);

  const api = async <T>(url: string, options?: RequestInit): Promise<T> => {
    loading.value = true;
    error.value = null;

    try {
      const res = await fetch(`/api${url}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message);
      }

      return res.json();
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Erro';
      throw e;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    error,
    createCourse: (data: any) => api('/courses', { method: 'POST', body: JSON.stringify(data) }),
    getCourse: (id: string) => api(`/courses/${id}`),
    getStatus: (id: string) => api(`/courses/${id}/status`),
    generateScripts: (id: string, autoApprove = false) =>
      api(`/courses/${id}/generate-scripts?autoApprove=${autoApprove}`, { method: 'POST' }),
    approveAll: (id: string) => api(`/courses/${id}/approve-all`, { method: 'POST' }),
  };
}
```

---

## 🎨 Sugestões de UI/UX

### Telas Recomendadas

1. **Home/Dashboard**
   - Lista de cursos com status e progresso
   - Botão "Criar Novo Curso"

2. **Criar Curso**
   - Formulário com validação em tempo real
   - Preview do planejamento após criação

3. **Detalhes do Curso**
   - Lista de lições com status visual
   - Botões de ação contextual
   - Progress bar geral

4. **Revisar Roteiro**
   - Exibição do texto do roteiro
   - Contador de palavras
   - Estimativa de duração
   - Botões: Aprovar / Regenerar

5. **Player de Áudio**
   - Lista de lições como playlist
   - Player com controles básicos
   - Download individual/completo

### Polling Recomendado

| Situação | Intervalo | Timeout |
|----------|-----------|---------|
| Gerando roteiros | 5 segundos | 5 minutos |
| Processando áudio | 5 segundos | 10 minutos |
| Verificação de saúde | 30 segundos | - |

---

## 📚 Recursos Adicionais

- **Collection Postman**: [IA4J-Postman-Collection.json](./IA4J-Postman-Collection.json)
- **Diagrama ER**: [ER-DIAGRAM.md](./ER-DIAGRAM.md)
- **Casos de Uso**: [USE-CASES.md](./USE-CASES.md)

---

**Última atualização:** Janeiro 2026  
**Versão da API:** 1.1.0
