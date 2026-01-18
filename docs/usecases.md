# 🎭 Diagrama de Casos de Uso

> Casos de uso do sistema IA4J - Audio Course Factory

## 👥 Atores

### 🧑‍💻 Usuário (User)
Cliente que interage com a API REST para criar e gerenciar cursos.

### 🤖 Sistema de IA (AI System)
Agentes de inteligência artificial que geram conteúdo automaticamente.

### 🔊 Sistema de TTS (TTS System)
Serviço externo de text-to-speech (ElevenLabs).

### 📦 Sistema de Storage (Storage System)
Serviço de armazenamento de arquivos (Supabase/S3).

### 🐰 Message Broker (RabbitMQ)
Sistema de mensageria assíncrona.

## 📊 Diagrama de Casos de Uso Principal

```mermaid
graph TB
    subgraph "IA4J - Audio Course Factory"
        subgraph "Gerenciamento de Cursos"
            UC1[Criar Curso]
            UC2[Listar Cursos]
            UC3[Buscar Curso]
            UC4[Gerar Roteiros do Curso]
            UC5[Aprovar Roteiros do Curso]
        end
        
        subgraph "Gerenciamento de Lições"
            UC6[Buscar Lição]
            UC7[Gerar Roteiro da Lição]
            UC8[Aprovar Roteiro da Lição]
            UC9[Regenerar Roteiro]
        end
        
        subgraph "Processamento Assíncrono"
            UC10[Enfileirar Geração de Áudio]
            UC11[Processar Áudio]
            UC12[Armazenar Áudio]
        end
        
        subgraph "Monitoramento"
            UC13[Verificar Health]
            UC14[Consultar Status]
        end
    end
    
    User[👤 Usuário]
    AI[🤖 Sistema IA]
    TTS[🔊 TTS System]
    Storage[📦 Storage]
    Queue[🐰 RabbitMQ]
    
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
    User --> UC8
    User --> UC9
    User --> UC13
    User --> UC14
    
    UC1 --> AI
    UC4 --> AI
    UC7 --> AI
    UC9 --> AI
    
    UC8 --> UC10
    UC10 --> Queue
    Queue --> UC11
    UC11 --> TTS
    UC11 --> UC12
    UC12 --> Storage
```

## 📋 Casos de Uso Detalhados

### 🎯 UC1: Criar Curso

**Ator Principal:** Usuário  
**Atores Secundários:** Sistema de IA

**Descrição:**  
Usuário cria um novo curso especificando tema, público-alvo, objetivo e tom. O sistema utiliza IA para gerar um plano de aulas completo.

**Pré-condições:**
- Usuário possui API key válida
- Sistema de IA está disponível

**Fluxo Principal:**
1. Usuário envia requisição POST `/api/courses` com:
   - Tema do curso
   - Público-alvo
   - Objetivo
   - Tom desejado
   - Número de lições
   - (Opcional) Voice ID
   - (Opcional) Auto-approve flag

2. Sistema valida os dados de entrada
3. Sistema cria registro do curso com status `DRAFT`
4. Sistema invoca **CoursePlannerAgent** (IA)
5. IA analisa os dados e gera plano estruturado com:
   - Títulos das lições
   - Tópicos de cada lição
   - Ordem das lições

6. Sistema atualiza curso para status `PLANNING_COMPLETE`
7. Sistema cria registros de lições com status `WAITING_SCRIPT`
8. Sistema retorna CourseResponseDTO com dados completos

**Fluxo Alternativo 1A - Erro na IA:**
4a. IA falha ao gerar plano  
4b. Sistema marca curso como `ERROR`  
4c. Sistema retorna mensagem de erro ao usuário

**Pós-condições:**
- Curso criado no banco de dados
- Lições criadas aguardando geração de roteiro
- Usuário recebe ID do curso para acompanhamento

**Exemplo de Requisição:**
```json
POST /api/courses
{
  "theme": "Introdução ao Python",
  "targetAudience": "Iniciantes em programação",
  "objective": "Ensinar fundamentos de Python",
  "tone": "Amigável e didático",
  "totalLessons": 5,
  "autoApprove": true
}
```

---

### 🎯 UC2: Listar Cursos

**Ator Principal:** Usuário

**Descrição:**  
Usuário consulta todos os cursos existentes no sistema.

**Fluxo Principal:**
1. Usuário envia requisição GET `/api/courses`
2. Sistema busca todos os cursos no banco
3. Sistema retorna lista de CourseResponseDTO

**Pós-condições:**
- Usuário recebe lista de cursos com seus status

---

### 🎯 UC3: Buscar Curso

**Ator Principal:** Usuário

**Descrição:**  
Usuário busca detalhes de um curso específico incluindo todas as suas lições.

**Fluxo Principal:**
1. Usuário envia requisição GET `/api/courses/{id}`
2. Sistema busca curso por ID
3. Sistema carrega lições associadas (ordenadas)
4. Sistema retorna CourseResponseDTO completo

**Fluxo Alternativo 3A - Curso não encontrado:**
2a. Curso não existe  
2b. Sistema retorna HTTP 404  

---

### 🎯 UC4: Gerar Roteiros do Curso

**Ator Principal:** Usuário  
**Atores Secundários:** Sistema de IA

**Descrição:**  
Usuário solicita geração de roteiros para todas as lições de um curso.

**Pré-condições:**
- Curso existe e está em `PLANNING_COMPLETE`
- Lições estão em `WAITING_SCRIPT`

**Fluxo Principal:**
1. Usuário envia POST `/api/courses/{id}/generate-all-scripts`
2. Sistema atualiza curso para `GENERATING_SCRIPTS`
3. Para cada lição:
   - Sistema invoca **ScriptWriterAgent** (IA)
   - IA gera roteiro baseado em título e tópicos
   - Sistema atualiza lição com roteiro
   - Sistema muda status para `SCRIPT_READY`

4. Sistema retorna sucesso com total de scripts gerados

**Fluxo Alternativo 4A - Erro em alguma lição:**
3a. IA falha ao gerar roteiro de uma lição  
3b. Sistema marca lição como `ERROR`  
3c. Sistema continua processando outras lições  
3d. Sistema retorna lista de sucessos e falhas

---

### 🎯 UC5: Aprovar Roteiros do Curso

**Ator Principal:** Usuário  
**Atores Secundários:** RabbitMQ

**Descrição:**  
Usuário aprova todos os roteiros de um curso, enviando-os para geração de áudio.

**Pré-condições:**
- Curso possui lições com status `SCRIPT_READY`

**Fluxo Principal:**
1. Usuário envia POST `/api/courses/{id}/approve-all-scripts`
2. Sistema atualiza curso para `PROCESSING_AUDIO`
3. Para cada lição em `SCRIPT_READY`:
   - Sistema muda status para `QUEUED_FOR_AUDIO`
   - Sistema cria AudioGenerationMessage
   - Sistema envia mensagem para RabbitMQ queue

4. Sistema retorna confirmação com total de lições enfileiradas

---

### 🎯 UC6: Buscar Lição

**Ator Principal:** Usuário

**Descrição:**  
Usuário busca detalhes de uma lição específica.

**Fluxo Principal:**
1. Usuário envia GET `/api/lessons/{id}`
2. Sistema busca lição por ID
3. Sistema retorna LessonDTO

**Fluxo Alternativo 6A:**
2a. Lição não existe  
2b. Sistema retorna HTTP 404

---

### 🎯 UC7: Gerar Roteiro da Lição

**Ator Principal:** Usuário  
**Atores Secundários:** Sistema de IA

**Descrição:**  
Usuário solicita geração de roteiro para uma lição específica.

**Pré-condições:**
- Lição existe e está em `WAITING_SCRIPT`

**Fluxo Principal:**
1. Usuário envia POST `/api/lessons/{id}/generate-script`
2. Sistema busca lição e curso associado
3. Sistema invoca **ScriptWriterAgent** com contexto:
   - Tema do curso
   - Público-alvo
   - Tom
   - Título da lição
   - Tópicos da lição

4. IA gera roteiro em formato narrativo
5. Sistema atualiza lição:
   - Salva roteiro em `script_content`
   - Muda status para `SCRIPT_READY`

6. Sistema retorna LessonDTO atualizado

**Fluxo Alternativo 7A - Erro na IA:**
4a. IA falha ao gerar roteiro  
4b. Sistema marca lição como `ERROR`  
4c. Sistema salva mensagem de erro  

---

### 🎯 UC8: Aprovar Roteiro da Lição

**Ator Principal:** Usuário  
**Atores Secundários:** RabbitMQ

**Descrição:**  
Usuário aprova o roteiro de uma lição, enviando-a para geração de áudio.

**Pré-condições:**
- Lição está em `SCRIPT_READY` ou `PENDING_APPROVAL`
- Lição possui roteiro válido

**Fluxo Principal:**
1. Usuário envia POST `/api/lessons/{id}/approve-script`
2. Sistema valida que lição possui roteiro
3. Sistema muda status para `QUEUED_FOR_AUDIO`
4. Sistema cria AudioGenerationMessage com:
   - Lesson ID
   - Script content
   - Voice ID
   - Course theme

5. Sistema envia mensagem para RabbitMQ
6. Sistema retorna confirmação

---

### 🎯 UC9: Regenerar Roteiro

**Ator Principal:** Usuário  
**Atores Secundários:** Sistema de IA

**Descrição:**  
Usuário solicita regeneração de um roteiro que não ficou satisfatório.

**Pré-condições:**
- Lição possui roteiro anterior

**Fluxo Principal:**
1. Usuário envia POST `/api/lessons/{id}/regenerate-script`
2. Sistema reseta status para `WAITING_SCRIPT`
3. Sistema invoca UC7 (Gerar Roteiro da Lição)

**Nota:** Roteiro anterior é sobrescrito

---

### 🎯 UC10: Enfileirar Geração de Áudio

**Ator Principal:** Sistema (interno)  
**Atores Secundários:** RabbitMQ

**Descrição:**  
Sistema envia mensagem para fila do RabbitMQ para processamento assíncrono.

**Fluxo Principal:**
1. Sistema cria AudioGenerationMessage
2. Sistema conecta ao RabbitMQ
3. Sistema publica mensagem na queue `audio.generation`
4. RabbitMQ confirma recebimento

**Estrutura da Mensagem:**
```json
{
  "lessonId": "uuid",
  "scriptContent": "texto completo...",
  "voiceId": "elevenlabs-voice-id",
  "courseTheme": "Tema do curso"
}
```

---

### 🎯 UC11: Processar Áudio

**Ator Principal:** AudioGenerationConsumer (Sistema)  
**Atores Secundários:** TTS System, Storage System

**Descrição:**  
Consumer consome mensagem da fila e processa geração de áudio.

**Pré-condições:**
- Mensagem disponível na fila
- ElevenLabs API disponível
- Storage disponível

**Fluxo Principal:**
1. Consumer consome mensagem do RabbitMQ
2. Consumer busca lição no banco
3. Consumer atualiza status para `PROCESSING_AUDIO`
4. Consumer chama ElevenLabsService:
   - Envia script content
   - Especifica voice ID
   - Recebe áudio em formato MP3

5. Consumer calcula duração do áudio
6. Consumer chama StorageService:
   - Upload do arquivo de áudio
   - Recebe URL pública

7. Consumer atualiza lição:
   - Salva audioUrl
   - Salva audioDurationSeconds
   - Muda status para `AUDIO_READY`

8. Consumer confirma mensagem (ACK) ao RabbitMQ
9. Consumer verifica se todas as lições do curso estão prontas:
   - Se sim: atualiza curso para `COMPLETED`

**Fluxo Alternativo 11A - Erro no TTS:**
4a. ElevenLabs retorna erro  
4b. Consumer marca lição como `ERROR`  
4c. Consumer salva mensagem de erro  
4d. Consumer confirma mensagem (ACK) para não reprocessar

**Fluxo Alternativo 11B - Erro no Storage:**
6a. Storage falha no upload  
6b. Consumer marca lição como `ERROR`  
6c. Consumer confirma mensagem (ACK)

**Fluxo Alternativo 11C - Timeout:**
4a. ElevenLabs não responde em 60s  
4b. Consumer marca lição como `ERROR`  
4c. Consumer confirma mensagem (ACK)

---

### 🎯 UC12: Armazenar Áudio

**Ator Principal:** StorageService (Sistema)  
**Atores Secundários:** Storage System (Supabase/S3)

**Descrição:**  
Sistema faz upload de arquivo de áudio para storage externo.

**Fluxo Principal:**
1. StorageService recebe byte[] do áudio
2. StorageService gera nome único do arquivo:
   - Formato: `course-{courseId}/lesson-{lessonId}.mp3`

3. StorageService conecta ao Storage (Supabase/S3)
4. StorageService faz upload do arquivo
5. Storage retorna URL pública
6. StorageService retorna URL

**Configurações:**
- Bucket: configurado em `.env`
- Permissões: público para leitura
- CDN: habilitado para performance

---

### 🎯 UC13: Verificar Health

**Ator Principal:** Usuário / Monitoring System

**Descrição:**  
Verifica se a aplicação está saudável e operacional.

**Fluxo Principal:**
1. Cliente envia GET `/actuator/health`
2. Sistema verifica:
   - Database connection
   - RabbitMQ connection
   - Disk space

3. Sistema retorna status:
```json
{
  "status": "UP",
  "components": {
    "db": { "status": "UP" },
    "rabbit": { "status": "UP" },
    "diskSpace": { "status": "UP" }
  }
}
```

---

### 🎯 UC14: Consultar Status

**Ator Principal:** Usuário

**Descrição:**  
Usuário acompanha o progresso de processamento de um curso.

**Fluxo Principal:**
1. Usuário busca curso (UC3)
2. Sistema retorna curso com:
   - Status do curso
   - Status de cada lição
   - URLs de áudios prontos
   - Mensagens de erro (se houver)

3. Usuário interpreta status:
   - `AUDIO_READY`: lição pronta para consumo
   - `PROCESSING_AUDIO`: em processamento
   - `ERROR`: verificar error_message

---

## 🔄 Fluxo Completo End-to-End

```mermaid
sequenceDiagram
    participant U as 👤 Usuário
    participant API as 🌐 API
    participant AI as 🤖 IA
    participant Q as 🐰 Queue
    participant C as 📡 Consumer
    participant TTS as 🔊 ElevenLabs
    participant S as 📦 Storage
    
    U->>API: UC1: Criar Curso
    API->>AI: Gerar Plano
    AI-->>API: Plano estruturado
    API-->>U: Curso criado
    
    U->>API: UC4: Gerar Roteiros
    loop Para cada lição
        API->>AI: Gerar Roteiro
        AI-->>API: Roteiro gerado
    end
    API-->>U: Roteiros prontos
    
    U->>API: UC5: Aprovar Roteiros
    loop Para cada lição
        API->>Q: UC10: Enfileirar
    end
    API-->>U: Lições enfileiradas
    
    loop Processamento Assíncrono
        C->>Q: Consumir mensagem
        C->>TTS: UC11: Gerar Áudio
        TTS-->>C: Arquivo de áudio
        C->>S: UC12: Upload
        S-->>C: URL do áudio
        C->>API: Atualizar lição
    end
    
    U->>API: UC14: Consultar Status
    API-->>U: Status atualizado
```

## 📊 Matriz de Casos de Uso x Atores

| Caso de Uso | Usuário | Sistema IA | TTS | Storage | RabbitMQ |
|-------------|---------|------------|-----|---------|----------|
| UC1: Criar Curso | ✅ | ✅ | | | |
| UC2: Listar Cursos | ✅ | | | | |
| UC3: Buscar Curso | ✅ | | | | |
| UC4: Gerar Roteiros | ✅ | ✅ | | | |
| UC5: Aprovar Roteiros | ✅ | | | | ✅ |
| UC6: Buscar Lição | ✅ | | | | |
| UC7: Gerar Roteiro | ✅ | ✅ | | | |
| UC8: Aprovar Roteiro | ✅ | | | | ✅ |
| UC9: Regenerar Roteiro | ✅ | ✅ | | | |
| UC10: Enfileirar Áudio | | | | | ✅ |
| UC11: Processar Áudio | | | ✅ | ✅ | ✅ |
| UC12: Armazenar Áudio | | | | ✅ | |
| UC13: Verificar Health | ✅ | | | | |
| UC14: Consultar Status | ✅ | | | | |

## 🎯 Casos de Uso por Prioridade

### Alta Prioridade (MVP)
- ✅ UC1: Criar Curso
- ✅ UC7: Gerar Roteiro da Lição
- ✅ UC8: Aprovar Roteiro da Lição
- ✅ UC11: Processar Áudio

### Média Prioridade
- ✅ UC2: Listar Cursos
- ✅ UC3: Buscar Curso
- ✅ UC4: Gerar Roteiros do Curso
- ✅ UC5: Aprovar Roteiros do Curso
- ✅ UC13: Verificar Health

### Baixa Prioridade (Nice to Have)
- ✅ UC6: Buscar Lição
- ✅ UC9: Regenerar Roteiro
- ✅ UC14: Consultar Status

## 🚀 Casos de Uso Futuros

### 📝 UC15: Editar Roteiro Manualmente
Permitir edição manual do roteiro antes da aprovação.

### 🎨 UC16: Customizar Voz por Lição
Permitir escolha de voz diferente para cada lição.

### 📊 UC17: Dashboard de Analytics
Visualizar métricas de uso e performance.

### 🔔 UC18: Notificações
Notificar usuário quando curso estiver pronto.

### 🗂️ UC19: Exportar Curso
Exportar curso completo em formato ZIP.

### 👥 UC20: Compartilhar Curso
Gerar link público para compartilhamento.

---

**Última atualização:** Janeiro 2026  
**Status:** Implementado e em produção
