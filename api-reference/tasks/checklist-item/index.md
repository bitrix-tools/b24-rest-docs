# Чек-листы: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Чек-лист — это список шагов для задачи. Каждый пункт чек-листа можно выполнить отдельно.

> Быстрый переход: [все методы](#all-methods)
> 
> Пользовательская документация: [Чек-листы в задачах: как создать и работать с ними](https://helpdesk.bitrix24.ru/open/27333140/)

## Структура чек-листов

Чек-лист в Битрикс24 — это иерархический список с древовидной структурой. Он привязан к задаче.

Пункты чек-листа поддерживают вложенность. Поле `PARENT_ID` указывает на родительский пункт. У корневого пункта `PARENT_ID` равен `0`, его `TITLE` — название чек-листа.

```plaintext
Чек-лист 1 (431)            ← PARENT_ID=0
├── первый пункт (433)      ← PARENT_ID=431
│   ├── подпункт 1 (435)    ← PARENT_ID=433
│   └── подпункт 2 (445)    ← PARENT_ID=433
├── второй пункт (447)      ← PARENT_ID=431
└── третий пункт (449)      ← PARENT_ID=431
```

Поле `SORT_INDEX` задает позицию пункта. Чем меньше число, тем выше пункт.

Каждый пункт может иметь статус *Выполнен* `IS_COMPLETE = 'Y'` или *Не выполнен* `IS_COMPLETE = 'N'`. При смене статуса система автоматически заполняет поля *Кто сменил* `TOGGLED_BY` и *Когда сменил* `TOGGLED_DATE`.

Пункт можно отметить как важный `IS_IMPORTANT = 'Y'`.

## Связь чек-листа с другими объектами

**Задача.** Методы принимают идентификатор задачи в параметре `TASKID`, а в данных пункта он возвращается в поле `TASK_ID`. Получить идентификатор можно методом [создания новой задачи](../tasks-task-add.md) или методом [получения списка задач](../tasks-task-list.md).

**Пользователь.** Пункт чек-листа может иметь связь с пользователями в полях:

- `TOGGLED_BY` — идентификатор пользователя, который последним сменил статус пункта

- `MEMBERS` — массив с информацией о наблюдателях `"TYPE": "U"` и соисполнителях `"TYPE": "A"` в пункте чек-листа

**Файлы.** Пункт чек-листа может содержать файлы. Поле `ATTACHMENTS` хранит объекты с описанием каждого файла, включая идентификатор `FILE_ID`. Получить информацию о файле по идентификатору можно методом [disk.file.get](../../disk/file/disk-file-get.md).

{% note tip "Пользовательская документация" %}

- [Задачи в Битрикс24: как создать и настроить](https://helpdesk.bitrix24.ru/open/27359038/)

{% endnote %}

## Как начать работу

1. Получите идентификатор задачи методом [tasks.task.list](../tasks-task-list.md).
2. Добавьте пункты методом [task.checklistitem.add](./task-checklist-item-add.md) — метод вернет идентификатор пункта.
3. Получите пункты задачи методом [task.checklistitem.getlist](./task-checklist-item-get-list.md) или один пункт методом [task.checklistitem.get](./task-checklist-item-get.md).
4. Измените пункт методом [task.checklistitem.update](./task-checklist-item-update.md), переместите — методом [task.checklistitem.moveafteritem](./task-checklist-item-move-after-item.md), отметьте выполнение — методами [task.checklistitem.complete](./task-checklist-item-complete.md) и [task.checklistitem.renew](./task-checklist-item-renew.md), удалите — методом [task.checklistitem.delete](./task-checklist-item-delete.md). Для этих методов нужна пара `TASKID` и `ITEMID`.
5. Чтобы удалить все чек-листы задачи разом, вызовите метод [task.checklistitem.deleteall](./task-checklist-item-delete-all.md) — ему нужен только `TASKID`.

Все методы раздела принимают параметры по порядку, а не по имени: имена `TASKID`, `ITEMID`, `FIELDS` не учитываются, поэтому соблюдайте порядок из таблицы параметров метода. На несуществующий `ITEMID` методы реагируют по-разному: одни возвращают ошибку, другие — `false`, `true` или `null`. Как обработать такой ответ, описано на странице каждого метода.

## Проверить права перед действием

Узнать, разрешено ли пользователю добавить, изменить, удалить, переместить пункт или сменить его статус, можно методом [task.checklistitem.isactionallowed](./task-checklist-item-is-action-allowed.md).

## Справочная информация о методах

Актуальное описание методов работы с чек-листами возвращает метод [task.checklistitem.getmanifest](./task-checklist-item-get-manifest.md). Структура его ответа может измениться, поэтому используйте метод только как справочник.

## Обзор методов {#all-methods}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: в зависимости от метода

#|
|| **Метод** | **Описание** ||
|| [task.checklistitem.add](./task-checklist-item-add.md) | Добавляет новый пункт чек-листа к задаче ||
|| [task.checklistitem.update](./task-checklist-item-update.md) | Обновляет пункт чек-листа ||
|| [task.checklistitem.get](./task-checklist-item-get.md) | Получает пункт чек-листа по идентификатору ||
|| [task.checklistitem.getlist](./task-checklist-item-get-list.md) | Получает все пункты чек-листов задачи одним ответом ||
|| [task.checklistitem.delete](./task-checklist-item-delete.md) | Удаляет пункт чек-листа вместе с подпунктами ||
|| [task.checklistitem.deleteall](./task-checklist-item-delete-all.md) | Удаляет все чек-листы задачи ||
|| [task.checklistitem.moveafteritem](./task-checklist-item-move-after-item.md) | Помещает пункт чек-листа в списке после указанного ||
|| [task.checklistitem.complete](./task-checklist-item-complete.md) | Отмечает пункт чек-листа как выполненный ||
|| [task.checklistitem.renew](./task-checklist-item-renew.md) | Отмечает выполненный пункт чек-листа как невыполненный ||
|| [task.checklistitem.isactionallowed](./task-checklist-item-is-action-allowed.md) | Проверяет, разрешено ли действие с пунктом чек-листа ||
|| [task.checklistitem.getmanifest](./task-checklist-item-get-manifest.md) | Получает список методов и их описание ||
|#
