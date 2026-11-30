# Скрам: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Скрам — это гибкий способ организации работы с задачами. Команда может разбить на части крупный проект и выполнять его постепенно, по одному фрагменту.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как работать в Скрам](https://helpdesk.bitrix24.ru/open/14659922/)

## Скрам в Битрикс24

Технически Скрам является группой. Идентификатор Скрама `groupId` в параметрах методов и полях элементов Скрама — это идентификатор `id` группы.

Чтобы создать Скрам, используйте метод [создания новой группы](../sonet-group-create.md). Группа является Скрамом, если заполнено поле `SCRUM_MASTER_ID`.

## Как начать работу

1. Создайте группу методом [sonet_group.create](../sonet-group-create.md) и заполните поле `SCRUM_MASTER_ID`.
2. Получите идентификатор Скрама методом [socialnetwork.api.workgroup.list](../socialnetwork-api-workgroup-list.md).
3. Создайте бэклог методом [tasks.api.scrum.backlog.add](./backlog/tasks-api-scrum-backlog-add.md).
4. Добавьте задачи в Скрам методом [tasks.api.scrum.task.update](./task/tasks-api-scrum-task-update.md).
5. Сгруппируйте задачи по эпикам и спринтам методами [tasks.api.scrum.epic.*](./epic/index.md) и [tasks.api.scrum.sprint.*](./sprint/index.md).

Сокращенный пример создания Скрама и бэклога:

```http
POST sonet_group.create
{
    "NAME": "Разработка сайта",
    "PROJECT": "Y",
    "SCRUM_MASTER_ID": 6
}

POST tasks.api.scrum.backlog.add
{
    "fields": {
        "groupId": 125,
        "createdBy": 6
    }
}
```

Метод `sonet_group.create` возвращает идентификатор созданного Скрама. Передайте его в `fields.groupId` метода `tasks.api.scrum.backlog.add`:

```json
{
    "result": 125
}
```

Ответ `tasks.api.scrum.backlog.add` содержит идентификаторы бэклога и Скрама:

```json
{
    "result": {
        "id": 42,
        "groupId": 125,
        "createdBy": 6,
        "modifiedBy": 0
    }
}
```

`result.id` — идентификатор бэклога, а `result.groupId` — идентификатор Скрама. Метод добавления бэклога нужен, если у Скрама еще нет активного бэклога, например при импорте.

## Элементы Скрама

Задачи в Скраме — это стандартные задачи Битрикс24 с расширенными возможностями для работы по методологии Скрам. Для создания или изменения задач используется группа методов [tasks.api.scrum.task.*](./task/index.md).

Команда Скрама собирает все задачи проекта в одном месте — в бэклоге. Задачи, пожелания, идеи, обратная связь записываются и приоритизируются. Работать с бэклогом можно с помощью группы методов [tasks.api.scrum.backlog.*](./backlog/index.md).

Чтобы сделать бэклог нагляднее, задачи прикрепляются к эпикам. Эпик — это тема, контекст или большая цель, к которой относится задача. Для создания, изменения, получения или удаления эпиков используется группа методов [tasks.api.scrum.epic.*](./epic/index.md).

Участники команды просматривают бэклог и решают, какие задачи брать в спринт. Спринт — это короткий итерационный цикл, за который команда выполняет определенную работу. Управлять спринтами можно с помощью группы методов [tasks.api.scrum.sprint.*](./sprint/index.md).

Команда передвигает задачи по стадиям канбана, работая над задачами спринта. Канбан — это инструмент, который помогает визуально представить работу с задачами в виде колонок и карточек. Колонки — это стадии работы, карточки — задачи. Работа со стадиями и управление задачами в канбане выполняется методами [tasks.api.scrum.kanban.*](./kanban/index.md).

## Обзор методов {#all-methods}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять методы: зависит от метода

### Бэклог

#|
|| **Метод** | **Описание** ||
|| [tasks.api.scrum.backlog.add](./backlog/tasks-api-scrum-backlog-add.md) | Добавляет бэклог в Скрам ||
|| [tasks.api.scrum.backlog.update](./backlog/tasks-api-scrum-backlog-update.md) | Обновляет бэклог ||
|| [tasks.api.scrum.backlog.get](./backlog/tasks-api-scrum-backlog-get.md) | Получает значения полей бэклога по идентификатору Скрама ||
|| [tasks.api.scrum.backlog.delete](./backlog/tasks-api-scrum-backlog-delete.md) | Удаляет бэклог ||
|| [tasks.api.scrum.backlog.getFields](./backlog/tasks-api-scrum-backlog-get-fields.md) | Получает доступные поля бэклога ||
|#

### Канбан

#|
|| **Метод** | **Описание** ||
|| [tasks.api.scrum.kanban.addStage](./kanban/tasks-api-scrum-kanban-add-stage.md) | Создает стадию канбана Скрама ||
|| [tasks.api.scrum.kanban.updateStage](./kanban/tasks-api-scrum-kanban-update-stage.md) | Обновляет стадию канбана Скрама ||
|| [tasks.api.scrum.kanban.getStages](./kanban/tasks-api-scrum-kanban-get-stages.md) | Получает стадии канбана по `id` спринта ||
|| [tasks.api.scrum.kanban.deleteStage](./kanban/tasks-api-scrum-kanban-delete-stage.md) | Удаляет стадию ||
|| [tasks.api.scrum.kanban.addTask](./kanban/tasks-api-scrum-kanban-add-task.md) | Добавляет задачу в канбан Скрама ||
|| [tasks.api.scrum.kanban.deleteTask](./kanban/tasks-api-scrum-kanban-delete-task.md) | Удаляет задачу из канбана Скрама ||
|| [tasks.api.scrum.kanban.getFields](./kanban/tasks-api-scrum-kanban-get-fields.md) | Получает доступные поля стадии канбана ||
|#

### Эпики

#|
|| **Метод** | **Описание** ||
|| [tasks.api.scrum.epic.add](./epic/tasks-api-scrum-epic-add.md) | Добавляет эпик в Скрам ||
|| [tasks.api.scrum.epic.update](./epic/tasks-api-scrum-epic-update.md) | Обновляет эпик в Скраме ||
|| [tasks.api.scrum.epic.get](./epic/tasks-api-scrum-epic-get.md) | Получает значения полей эпика по его `id` ||
|| [tasks.api.scrum.epic.list](./epic/tasks-api-scrum-epic-list.md) | Получает список эпиков ||
|| [tasks.api.scrum.epic.delete](./epic/tasks-api-scrum-epic-delete.md) | Удаляет эпик ||
|| [tasks.api.scrum.epic.getFields](./epic/tasks-api-scrum-epic-get-fields.md) | Получает доступные поля эпика ||
|#

### Спринты

#|
|| **Метод** | **Описание** ||
|| [tasks.api.scrum.sprint.add](./sprint/tasks-api-scrum-sprint-add.md) | Добавляет спринт в Скрам ||
|| [tasks.api.scrum.sprint.update](./sprint/tasks-api-scrum-sprint-update.md) | Обновляет спринт ||
|| [tasks.api.scrum.sprint.get](./sprint/tasks-api-scrum-sprint-get.md) | Получает значения полей спринта по его `id` ||
|| [tasks.api.scrum.sprint.list](./sprint/tasks-api-scrum-sprint-list.md) | Получает список спринтов ||
|| [tasks.api.scrum.sprint.delete](./sprint/tasks-api-scrum-sprint-delete.md) | Удаляет спринт ||
|| [tasks.api.scrum.sprint.start](./sprint/tasks-api-scrum-sprint-start.md) | Запускает спринт ||
|| [tasks.api.scrum.sprint.complete](./sprint/tasks-api-scrum-sprint-complete.md) | Завершает активный спринт выбранного Скрама ||
|| [tasks.api.scrum.sprint.getFields](./sprint/tasks-api-scrum-sprint-get-fields.md) | Получает доступные поля спринта ||
|#

### Задачи Скрама

#|
|| **Метод** | **Описание** ||
|| [tasks.api.scrum.task.update](./task/tasks-api-scrum-task-update.md) | Создает или обновляет задачу Скрама ||
|| [tasks.api.scrum.task.get](./task/tasks-api-scrum-task-get.md) | Получает значения полей задачи Скрама по `id` ||
|| [tasks.api.scrum.task.getFields](./task/tasks-api-scrum-task-get-fields.md) | Получает доступные поля задачи Скрама ||
|#
