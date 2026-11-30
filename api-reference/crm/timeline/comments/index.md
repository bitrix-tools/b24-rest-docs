# Комментарии таймлайна CRM: обзор методов и событий

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Комментарии в таймлайне фиксируют договоренности, уточнения и служебные заметки в карточке CRM. Например, менеджер может оставить комментарий о результате звонка или прикрепить файл с договором.

Методы раздела помогают управлять такими записями: создавать, получать, обновлять и удалять комментарии. События позволяют отслеживать изменения в реальном времени.

Добавить и получить текстовый комментарий можно и методами REST 3.0 [crm.<тип>.timeline.comment.*](../../rest-v3/timeline-comments/index.md). Изменить, удалить комментарий и прикрепить к нему файлы можно только методами этого раздела.

> Быстрый переход: [все методы и события](#all-methods)
>
> Пользовательская документация: [Таймлайн в карточке CRM](https://helpdesk.bitrix24.ru/open/23960160/)

## Связь с другими объектами

Комментарии существуют только в привязке к элементам CRM.

**Элемент CRM.** Связь комментария с элементом задают параметры `ENTITY_TYPE` и `ENTITY_ID`.

- `ENTITY_TYPE` хранит символьный код типа объекта CRM в нижнем регистре, например `deal` или `dynamic_1046`. Коды системных типов смотрите в справочнике [Тип объекта CRM](../../data-types.md#object_type), коды смарт-процессов — в разделе [Пользовательские типы объектов CRM](../../universal/user-defined-object-types/index.md).
- `ENTITY_ID` хранит идентификатор элемента CRM. Его возвращают методы списка и методы создания, например, [crm.item.list](../../universal/crm-item-list.md), [crm.item.add](../../universal/crm-item-add.md).

Параметры `ENTITY_TYPE` и `ENTITY_ID` используются в методах [crm.timeline.comment.add](./crm-timeline-comment-add.md) и [crm.timeline.comment.list](./crm-timeline-comment-list.md).

**Файлы.** Комментарий может содержать вложения в поле `FILES`. Формат передачи файлов описан в статьях [Как загрузить файлы](../../../files/how-to-upload-files.md) и [Как обновить файлы](../../../files/how-to-update-files.md).

Поле `FILES` обрабатывают методы [crm.timeline.comment.add](./crm-timeline-comment-add.md) и [crm.timeline.comment.update](./crm-timeline-comment-update.md), а в ответах вложения возвращают [crm.timeline.comment.get](./crm-timeline-comment-get.md) и [crm.timeline.comment.list](./crm-timeline-comment-list.md).

## Как работать с комментариями

1. Определите элемент CRM, к которому относится комментарий.
2. Проверьте права доступа к элементу CRM. Для чтения комментариев нужно право на чтение элемента, для добавления — право на его изменение. Изменить комментарий может только его автор с правом изменения элемента CRM. Удалить комментарий с тем же правом может автор или администратор соответствующего объекта CRM с учетом воронки.
3. Получите описание полей методом [crm.timeline.comment.fields](./crm-timeline-comment-fields.md).
4. Чтобы отслеживать изменения, подпишитесь на [события комментариев](./events/index.md).
5. Добавьте комментарий методом [crm.timeline.comment.add](./crm-timeline-comment-add.md).
6. Получите список комментариев методом [crm.timeline.comment.list](./crm-timeline-comment-list.md) или данные конкретного комментария методом [crm.timeline.comment.get](./crm-timeline-comment-get.md).
7. При необходимости измените комментарий методом [crm.timeline.comment.update](./crm-timeline-comment-update.md).
8. При необходимости удалите комментарий методом [crm.timeline.comment.delete](./crm-timeline-comment-delete.md).

Если комментарий привязан к нескольким элементам CRM, изменение и удаление работают с одной выбранной привязкой: передайте `ownerTypeId` и `ownerId` нужного элемента. Без них метод удаления вернет ошибку `MULTIPLE_BINDINGS`. Особенности описаны на страницах методов [crm.timeline.comment.update](./crm-timeline-comment-update.md) и [crm.timeline.comment.delete](./crm-timeline-comment-delete.md). Там же — ошибки и условия доступа.

## Обзор методов и событий {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: зависит от метода и прав пользователя на элемент CRM

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [crm.timeline.comment.add](./crm-timeline-comment-add.md) | Добавляет новый комментарий в таймлайн ||
    || [crm.timeline.comment.update](./crm-timeline-comment-update.md) | Обновляет комментарий ||
    || [crm.timeline.comment.get](./crm-timeline-comment-get.md) | Получает информацию о комментарии ||
    || [crm.timeline.comment.list](./crm-timeline-comment-list.md) | Получает список комментариев для элемента CRM ||
    || [crm.timeline.comment.delete](./crm-timeline-comment-delete.md) | Удаляет комментарий ||
    || [crm.timeline.comment.fields](./crm-timeline-comment-fields.md) | Получает список полей комментария таймлайна ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [onCrmTimelineCommentAdd](./events/on-Crm-Timeline-Comment-Add.md) | При создании нового комментария в таймлайне вручную или методом [crm.timeline.comment.add](./crm-timeline-comment-add.md) ||
    || [onCrmTimelineCommentUpdate](./events/on-Crm-Timeline-Comment-Update.md) | При обновлении комментария в таймлайне вручную или методом [crm.timeline.comment.update](./crm-timeline-comment-update.md) ||
    || [onCrmTimelineCommentDelete](./events/on-Crm-Timeline-Comment-Delete.md) | При удалении комментария в таймлайне вручную или методом [crm.timeline.comment.delete](./crm-timeline-comment-delete.md) ||
    |#

{% endlist %}
