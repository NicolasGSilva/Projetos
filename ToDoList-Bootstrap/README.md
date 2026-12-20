TO-DO-LIST desenvolvida com Laravel, utilizando Blade e Bootstrap.

## Funcionalidades
- Criar novas tarefas
- Listar todas as tarefas
- Filtrar tarefas concluídas
- Atualizar tarefas existentes
- Marcar tarefas como concluídas ou não concluídas
- Remover tarefas

---

## Rotas da Aplicação
| Método | Rota           | Descrição                         |
|------|----------------|-----------------------------------|
| GET  | /tasks         | Listar tarefas                    |
| POST | /tasks         | Criar nova tarefa                 |
| PUT  | /tasks/{id}    | Atualizar uma tarefa              |
| DELETE | /tasks/{id}  | Remover uma tarefa                |

---

## Controller
O projeto utiliza o TaskController, que contém os seguintes métodos:
- `index()` – Lista as tarefas (com filtro de concluídas)
- `store()` – Cria uma nova tarefa
- `edit()` – Retorna os dados da tarefa para edição
- `update()` – Atualiza os dados da tarefa
- `destroy()` – Remove a tarefa

### Tecnologias utilizadas

![PHP](https://img.shields.io/badge/PHP-8.x-blue?logo=php)
![Laravel](https://img.shields.io/badge/Laravel-Framework-red?logo=laravel)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-purple?logo=bootstrap)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
