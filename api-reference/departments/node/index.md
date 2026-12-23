# Отделы и команды: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Отделы и команды в Битрикс24 формируют структуру компании. Методы `humanresources.node.*` помогают получить данные отдела или команды, найти нужный отдел или команду, построить иерархию, создать новый отдел или команду, изменить их положение в дереве, настроить полномочия руководителей и удалить отдел или команду.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Структура компании: интерфейс и возможности](https://helpdesk.bitrix24.ru/open/23039004/)

{% note info "" %}

Методы раздела относятся к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

## Чем отличаются отделы и команды

**Отделы.** Используйте отделы, когда нужно описать постоянную структуру компании: направления работы, подчиненность и состав сотрудников. При создании отдела укажите название и вышестоящий отдел. Сразу можно добавить описание, руководителей, заместителей и сотрудников.

**Команды.** Используйте команды, когда нужно собрать сотрудников из разных отделов для общей задачи или проекта. У команды тоже есть руководитель и заместитель. При создании команды укажите название и вышестоящий отдел или команду. Дополнительно можно задать описание и цвет.

## Порядок работы с отделами и командами

1. Если нужны имена и типы полей в ответе, получите их методами [humanresources.node.field.list](./humanresources-node-field-list.md) и [humanresources.node.field.get](./humanresources-node-field-get.md). Какие значения можно передавать, описано на страницах методов [humanresources.node.add](./humanresources-node-add.md) и [humanresources.node.edit](./humanresources-node-edit.md)
2. Получите список отделов или команд через [humanresources.node.list](./humanresources-node-list.md). В запросе укажите `type`: `DEPARTMENT` для отделов или `TEAM` для команд
3. Выберите нужный `id` и запросите детали через [humanresources.node.get](./humanresources-node-get.md). Если нужно найти отдел или команду по части названия, используйте [humanresources.node.search](./humanresources-node-search.md)
4. Чтобы получить дочерние отделы и команды, передайте `id` родительского отдела или команды в метод [humanresources.node.children](./humanresources-node-children.md)
5. Создайте новый отдел или команду методом [humanresources.node.add](./humanresources-node-add.md). При создании можно сразу передать список будущих участников, а также создать или привязать чаты, каналы и коллабы
6. Измените свойства отдела или команды методом [humanresources.node.edit](./humanresources-node-edit.md), переместите их к новому родителю методом [humanresources.node.move](./humanresources-node-move.md), передвиньте среди соседних методом [humanresources.node.changeorder](./humanresources-node-changeorder.md) или удалите методом [humanresources.node.delete](./humanresources-node-delete.md). Полномочия руководителей возвращает метод [humanresources.node.settings.get](./humanresources-node-settings-get.md), изменяет — [humanresources.node.settings.update](./humanresources-node-settings-update.md)
7. Используйте [humanresources.node.count](./humanresources-node-count.md), когда нужно быстро узнать количество отделов и команд без загрузки полного списка

## Ограничения раздела

- Методы вызываются только по адресу с `/rest/api/`, например `https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.list`. По адресу без `/api/` Битрикс24 не найдет метод
- Доступ к просмотру и изменению отделов и команд зависит от прав текущего пользователя. Методы [humanresources.node.list](./humanresources-node-list.md), [humanresources.node.search](./humanresources-node-search.md) и [humanresources.node.children](./humanresources-node-children.md) возвращают только те отделы и команды, которые пользователь может просматривать
- Метод [humanresources.node.count](./humanresources-node-count.md) работает, только если пользователь может просматривать и отделы, и команды. Без одного из этих прав он возвращает ошибку `INTERNAL_SERVER_ERROR`
- Фильтровать и сортировать список методом [humanresources.node.list](./humanresources-node-list.md) нельзя, даже если метод [humanresources.node.field.list](./humanresources-node-field-list.md) вернул для поля `filterable` или `sortable` со значением `true`
- Отдел может быть дочерним только для другого отдела, команда — для отдела или другой команды

{% note tip "Пользовательская документация" %}

- [Как создать и изменить отдел в структуре компании](https://helpdesk.bitrix24.ru/open/23238334/)
- [Кроссфункциональные команды в Битрикс24](https://helpdesk.bitrix24.ru/open/25545568/)
- [Как добавить отдел в чат, канал или коллабу в Битрикс24](https://helpdesk.bitrix24.ru/open/24946138/)
- [Как настроить права доступа к структуре компании](https://helpdesk.bitrix24.ru/open/23274718/)

{% endnote %}

## Связь с другими объектами

**Пользователи.** При создании отдела или команды метод [humanresources.node.add](./humanresources-node-add.md) принимает `userIds` с идентификаторами руководителей, заместителей и сотрудников. Идентификаторы пользователей можно получить методом [user.get](../../user/user-get.md). Для отделов параметр `moveUsersToNode` определяет, будут ли сотрудники переведены в новый отдел или добавлены как совместители.

**Чаты и каналы.** При создании отдела или команды можно сразу создать отдельный чат или канал через `createChat` и `createChannel` либо привязать существующие чаты и каналы через `bindingChatIds` и `bindingChannelIds`. Идентификаторы существующих чатов и каналов можно получить методом [im.recent.list](../../chats/im-recent-list.md).

**Коллабы.** При создании отдела или команды можно создать новый коллаб через `createCollab` или привязать существующие коллабы через `bindingCollabIds`, если коллабы доступны в тарифе. Идентификаторы коллабов можно получить методом [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md).

## Обзор методов {#all-methods}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: зависит от метода

#|
|| **Метод** | **Описание** ||
|| [humanresources.node.add](./humanresources-node-add.md) | Создает отдел или команду ||
|| [humanresources.node.edit](./humanresources-node-edit.md) | Обновляет поля отдела или команды ||
|| [humanresources.node.get](./humanresources-node-get.md) | Возвращает отдел или команду по идентификатору ||
|| [humanresources.node.list](./humanresources-node-list.md) | Возвращает список отделов или команд ||
|| [humanresources.node.delete](./humanresources-node-delete.md) | Удаляет отдел или команду ||
|| [humanresources.node.search](./humanresources-node-search.md) | Ищет отделы или команды по названию ||
|| [humanresources.node.children](./humanresources-node-children.md) | Возвращает дочерние отделы и команды ||
|| [humanresources.node.count](./humanresources-node-count.md) | Возвращает количество отделов и команд ||
|| [humanresources.node.move](./humanresources-node-move.md) | Перемещает отдел или команду к новому родителю ||
|| [humanresources.node.changeorder](./humanresources-node-changeorder.md) | Изменяет положение отдела или команды среди соседних ||
|| [humanresources.node.settings.get](./humanresources-node-settings-get.md) | Возвращает полномочия руководителей отдела или команды ||
|| [humanresources.node.settings.update](./humanresources-node-settings-update.md) | Изменяет полномочия руководителей отдела или команды ||
|| [humanresources.node.field.list](./humanresources-node-field-list.md) | Возвращает список полей отдела или команды ||
|| [humanresources.node.field.get](./humanresources-node-field-get.md) | Возвращает описание поля отдела или команды ||
|#

## Продолжите изучение

- [{#T}](../node-member/index.md)
- [{#T}](../index.md)
