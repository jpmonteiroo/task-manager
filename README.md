# Tech Tasks

Aplicação full stack para organizar projetos e tarefas técnicas. O sistema permite criar uma conta, autenticar-se, cadastrar projetos, acompanhar tarefas em lista ou quadro Kanban, filtrar e ordenar o trabalho, atribuir tarefas, registrar comentários e consultar o histórico de atividades.

O repositório é dividido em duas aplicações independentes:

- `backend/`: API REST em Ruby on Rails;
- `frontend/`: SPA em React, servida pelo Vite.

## Sumário

- [Funcionalidades](#funcionalidades)
- [Regras de negócio](#regras-de-negócio)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Modelo de dados](#modelo-de-dados)
- [Pré-requisitos](#pré-requisitos)
- [Executando localmente](#executando-localmente)
- [Variáveis e configurações](#variáveis-e-configurações)
- [API REST](#api-rest)
- [Filtros e ordenação](#filtros-e-ordenação)
- [Testes e qualidade](#testes-e-qualidade)
- [Estrutura de diretórios](#estrutura-de-diretórios)
- [Solução de problemas](#solução-de-problemas)

## Funcionalidades

### Autenticação

- criação de conta com nome, e-mail e senha;
- login por e-mail e senha;
- emissão de token JWT com validade de 24 horas;
- persistência da sessão no `localStorage` do navegador;
- envio automático do token no cabeçalho `Authorization` das requisições;
- proteção das rotas de projetos e tarefas;
- encerramento local da sessão por meio da ação de logout.

### Projetos

- criação de projetos com nome e descrição;
- listagem dos projetos do usuário autenticado;
- exibição da quantidade de tarefas de cada projeto;
- consulta dos detalhes de um projeto;
- isolamento dos dados: um usuário acessa somente os próprios projetos.

### Tarefas

- criação de tarefas dentro de um projeto;
- título, descrição, tipo, prioridade, prazo e responsável;
- visualização em lista ou em quadro Kanban;
- movimentação por arrastar e soltar entre as colunas do Kanban;
- edição dos dados da tarefa;
- conclusão por uma operação de domínio específica;
- exclusão com confirmação em modal;
- página individual com todos os detalhes;
- busca, filtros e diferentes critérios de ordenação.

### Colaboração e histórico

- comentários em cada tarefa;
- autoria e data/hora dos comentários;
- histórico cronológico de criação, alteração, conclusão e comentário;
- registro dos campos alterados em uma atualização;
- metadados específicos de conclusão conforme o tipo da tarefa.

## Regras de negócio

### Catálogos de tarefa

| Campo | Valores aceitos |
| --- | --- |
| Status | `pending`, `in_progress`, `completed`, `archived` |
| Prioridade | `low`, `medium`, `high`, `urgent` |
| Tipo | `feature`, `bug`, `chore`, `study` |

Ao criar uma tarefa sem informar os campos correspondentes, o backend assume:

- status `pending`;
- prioridade `medium`;
- tipo `feature`.

### Conclusão

Uma tarefa somente pode ser concluída quando estiver em `pending` ou `in_progress`. A transição para `completed` deve passar pela operação `complete`, que também:

- preenche `completed_at` com o horário atual;
- registra o evento `task_completed`;
- adiciona ao evento uma mensagem coerente com o tipo da tarefa.

Alterar o status diretamente para `completed` pelo endpoint genérico de edição é rejeitado pela validação de domínio.

### Responsável

No modelo atual, uma tarefa pode ficar sem responsável ou ser atribuída ao proprietário do projeto. A política do backend rejeita usuários que não sejam donos daquele projeto.

### Propriedade e autorização

Consultas de projeto, tarefa, comentário e evento partem do usuário autenticado. IDs pertencentes a outro usuário não são expostos e resultam em `404 Not Found`.

## Tecnologias

### Backend

- Ruby 3.3.1;
- Rails 8.1.3 em modo API;
- PostgreSQL;
- Active Model Serializers;
- BCrypt para hash de senhas;
- JWT para autenticação;
- Rack CORS;
- RSpec, Factory Bot, Faker e Shoulda Matchers;
- RuboCop, Brakeman e Bundler Audit;
- Solid Cache, Solid Queue e Solid Cable;
- Puma, Thruster e Kamal para execução e entrega.

### Frontend

- Node.js 22.22.2;
- React 19;
- Vite 8;
- React Router 7;
- TanStack React Query 5;
- Axios;
- React Hook Form;
- Tailwind CSS 3;
- ESLint 10.

## Arquitetura

O navegador acessa a SPA React, que se comunica por JSON com a API Rails:

## Visão geral da arquitetura
<img width="1536" height="1024" alt="arquitetura" src="https://github.com/user-attachments/assets/8cb36f14-d01e-4c2c-85fa-db4708f8552e" />

```text
Navegador
   │
   ▼
React + React Router
   │  componentes, páginas e hooks
   ▼
Casos de uso do frontend
   │
   ▼
Repositórios HTTP + Axios ── Authorization: Bearer <token>
   │
   ▼
Rails API ── Controllers ── Queries / Use Cases / Domínio
   │
   ▼
Active Record ── PostgreSQL
```

### Backend

O backend mantém os controllers enxutos e distribui responsabilidades entre:

- **models**: associações, validações e invariantes persistentes;
- **domain**: catálogos, política de atribuição e metadados de conclusão;
- **use cases**: criação, atualização e conclusão de tarefas, incluindo seus comentários;
- **queries/filters**: composição dos filtros de projetos e tarefas;
- **services**: gravação padronizada dos eventos de atividade;
- **serializers**: definição das representações JSON da API.

Operações que alteram uma tarefa e seu histórico utilizam transações. A conclusão também adquire um lock na tarefa para evitar transições concorrentes inconsistentes.

### Frontend

O frontend é organizado por funcionalidade (`auth`, `projects`, `tasks` e `activities`). Comentários pertencem ao contexto de `tasks`, pois não existem sem uma tarefa. Cada módulo pode conter:

- entidades e fábricas de domínio;
- casos de uso;
- gateways ou repositórios HTTP;
- hooks e queries do React Query e contexto React para autenticação;
- páginas e componentes de interface;
- composição explícita de dependências.

O TanStack React Query gerencia o estado remoto e invalida os caches relacionados após mutações. Um provider próprio injeta os casos de uso, e o provider de autenticação mantém o usuário da sessão disponível para a interface.

## Modelo de dados

```text
User 1 ────── N Project 1 ────── N Task
 │                                  │
 │                                  ├──── N TaskEvent
 │                                  │
 ├──── N TaskComment N ─────────────┘
 │
 └──── N Task (como responsável, associação opcional)
```

| Entidade | Campos principais | Observações |
| --- | --- | --- |
| `users` | `name`, `email`, `password_digest` | E-mail único; senha armazenada como hash |
| `projects` | `name`, `description`, `user_id` | Pertence ao usuário e remove suas tarefas em cascata |
| `tasks` | `title`, `description`, `status`, `priority`, `kind`, `due_date`, `completed_at`, `project_id`, `assignee_id` | Responsável opcional; eventos e comentários dependentes |
| `task_comments` | `body`, `task_id`, `user_id` | Guarda conteúdo e autoria |
| `task_events` | `event_type`, `metadata`, `task_id` | `metadata` é JSON e registra ator, alterações e dados adicionais |

## Executando localmente

### 1. Backend

Entre na aplicação Rails e instale as dependências:

```bash
cd backend
bundle install
```

Garanta que o PostgreSQL esteja em execução e que o usuário do sistema consiga criar e acessar bancos locais. Em seguida, prepare o banco:

```bash
bin/rails db:prepare
```

Para carregar os dados de demonstração:

```bash
bin/rails db:seed
```

Inicie a API:

```bash
bin/rails server
```

A API ficará disponível em `http://localhost:3000/api/v1`.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A interface ficará disponível em `http://localhost:5173`.

### 3. Acesso de demonstração

Se os seeds foram carregados, use:

```text
E-mail: joao@example.com
Senha: password
```

Os seeds também criam o projeto `Home` e três tarefas de exemplo.

## Variáveis e configurações

### Frontend

| Variável | Obrigatória | Padrão | Descrição |
| --- | --- | --- | --- |
| `VITE_API_URL` | Não | `http://localhost:3000/api/v1` | URL base da API |

Exemplo para executar contra outra API:

```bash
VITE_API_URL=https://api.exemplo.com/api/v1 npm run dev
```

### Backend e banco de dados

Em desenvolvimento, o Rails usa o banco `backend_development`; em testes, `backend_test`. É possível sobrescrever a conexão com a variável padrão `DATABASE_URL` do Rails:

```bash
DATABASE_URL=postgresql://usuario:senha@localhost/tech_tasks_development bin/rails server
```

Em produção, a configuração atual espera `BACKEND_DATABASE_PASSWORD` e bancos separados para dados principais, cache, fila e Action Cable.

### CORS

O backend aceita requisições de navegador originadas em `http://localhost:5173`. Se o frontend for executado em outro host ou porta, atualize `backend/config/initializers/cors.rb`.

### Sessão no navegador

O frontend salva estes itens no `localStorage`:

- `@tech_tasks_token`;
- `@tech_tasks_user`.

O token é enviado como `Authorization: Bearer <token>` e expira em 24 horas. Atualmente, ao receber um `401`, o cliente não remove a sessão automaticamente; nesse caso, use **Sair** ou limpe o armazenamento local e autentique-se novamente.

## API REST

Todos os endpoints usam o prefixo `/api/v1`. Com exceção de cadastro e login, todos exigem:

```http
Authorization: Bearer <token>
Content-Type: application/json
```

### Endpoints

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/signup` | Cria usuário e devolve sessão |
| `POST` | `/login` | Autentica e devolve sessão |
| `GET` | `/projects` | Lista os projetos do usuário |
| `POST` | `/projects` | Cria um projeto |
| `GET` | `/projects/:id` | Exibe um projeto |
| `PATCH`/`PUT` | `/projects/:id` | Atualiza um projeto |
| `DELETE` | `/projects/:id` | Exclui um projeto e suas tarefas |
| `GET` | `/projects/:project_id/tasks` | Lista as tarefas do projeto |
| `POST` | `/projects/:project_id/tasks` | Cria uma tarefa |
| `GET` | `/tasks/:id` | Exibe uma tarefa |
| `PATCH`/`PUT` | `/tasks/:id` | Atualiza uma tarefa |
| `DELETE` | `/tasks/:id` | Exclui uma tarefa |
| `PATCH` | `/tasks/:id/complete` | Conclui uma tarefa |
| `GET` | `/tasks/:task_id/comments` | Lista comentários em ordem crescente de criação |
| `POST` | `/tasks/:task_id/comments` | Adiciona um comentário |
| `GET` | `/tasks/:task_id/events` | Lista eventos do mais recente para o mais antigo |

### Exemplos

Criar conta:

```bash
curl -X POST http://localhost:3000/api/v1/signup \
  -H 'Content-Type: application/json' \
  -d '{"user":{"name":"Ada Lovelace","email":"ada@example.com","password":"secret123"}}'
```

Resposta de cadastro ou login:

```json
{
  "user": {
    "id": 1,
    "name": "Ada Lovelace",
    "email": "ada@example.com"
  },
  "token": "<jwt>"
}
```

Criar projeto:

```bash
curl -X POST http://localhost:3000/api/v1/projects \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"project":{"name":"Plataforma","description":"Evolução do produto"}}'
```

Criar tarefa:

```bash
curl -X POST http://localhost:3000/api/v1/projects/1/tasks \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"task":{"title":"Criar endpoint","description":"Publicar métricas","kind":"feature","priority":"high","due_date":"2026-07-31"}}'
```

Concluir tarefa:

```bash
curl -X PATCH http://localhost:3000/api/v1/tasks/1/complete \
  -H 'Authorization: Bearer <token>'
```

Adicionar comentário:

```bash
curl -X POST http://localhost:3000/api/v1/tasks/1/comments \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"comment":{"body":"Endpoint revisado e aprovado."}}'
```

## Filtros e ordenação

### Projetos

`GET /projects` aceita `name`, com busca parcial e sem distinção entre maiúsculas e minúsculas.

### Tarefas

`GET /projects/:project_id/tasks` aceita:

| Parâmetro | Comportamento |
| --- | --- |
| `title` | Busca parcial no título, sem distinção de caixa |
| `status` | Filtra por um status exato |
| `priority` | Filtra por uma prioridade exata |
| `kind` | Filtra por um tipo exato |
| `assignee` | ID do responsável ou `unassigned` para tarefas não atribuídas |
| `sort` | `created_at_desc`, `created_at_asc`, `due_date_asc` ou `priority_desc` |

Sem um `sort` reconhecido, as tarefas são ordenadas da mais recente para a mais antiga.

Exemplo:

```bash
curl 'http://localhost:3000/api/v1/projects/1/tasks?status=in_progress&priority=high&sort=due_date_asc' \
  -H 'Authorization: Bearer <token>'
```

## Estrutura de diretórios

```text
tech-tasks/
├── README.md
├── .tool-versions
├── backend/
│   ├── app/
│   │   ├── controllers/api/v1/   # Endpoints HTTP
│   │   ├── domain/tasks/         # Regras de domínio
│   │   ├── models/               # Entidades Active Record
│   │   ├── queries/              # Consultas e filtros compostos
│   │   ├── serializers/          # Formatos JSON
│   │   ├── services/             # Gravação de eventos
│   │   └── use_cases/            # Operações da aplicação
│   ├── config/                    # Rotas, ambientes, banco e CORS
│   ├── db/                        # Migrations, schema e seeds
│   └── spec/                      # Testes RSpec
└── frontend/
    ├── src/
    │   ├── app/                   # Rotas e composição de dependências
    │   ├── features/              # Auth, projetos, tarefas (com comentários) e atividades
    │   └── shared/                # Cliente HTTP, providers e componentes reutilizáveis
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---
