# Календарь: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Календарь помогает пользователям планировать встречи, задачи и мероприятия. Управлять календарями можно с помощью группы методов [calendar.section.*](#base).

События календаря — это запланированные дела или встречи. Для создания, изменения, получения или удаления событий используется группа методов [calendar.event.*](./calendar-event/index.md).

> Быстрый переход: [все методы и события](#all-methods)
>
> Пользовательская документация: [Календарь Битрикс24](https://helpdesk.bitrix24.ru/open/17525000/)

## Связь календаря с другими объектами

**Пользователь.** Календарь привязан к пользователю по идентификатору владельца календаря `ownerId` для типа календаря `user`. Получить идентификатор пользователя можно с помощью метода [user.get](../user/user-get.md).

**Группа.** Календарь привязан к группе по идентификатору владельца календаря `ownerId` для типа календаря `group`. Идентификатор можно получить методом [создания новой группы](../sonet-group/sonet-group-create.md) или методом [получения списка групп](../sonet-group/socialnetwork-api-workgroup-list.md).

**Комментарии.** Комментарии к событиям календаря хранятся как сообщения форума. Удалить комментарий можно методом [forum.message.delete](../forum/message/forum-message-delete.md) раздела [Форум](../forum/index.md). Удалить комментарий может его автор или администратор.

{% note tip "Пользовательская документация" %}

- [Как создать проект в Битрикс24](https://helpdesk.bitrix24.ru/open/28540716/)

{% endnote %}

## Настройки календаря

В основных настройках календаря указывается рабочий график компании, выходные и праздничные дни. Получить настройки можно методом [calendar.settings.get](./calendar-settings-get.md).

В пользовательских настройках сотрудник может указать персональные особенности, например часовой пояс или показ номеров недель. Получить пользовательские настройки можно методом [calendar.user.settings.get](./calendar-user-settings-get.md), установить — методом [calendar.user.settings.set](./calendar-user-settings-set.md).

{% note tip "Пользовательская документация" %}

- [Как настроить календарь Битрикс24](https://helpdesk.bitrix24.ru/open/7397539/)

{% endnote %}

## Бронирование ресурсов

В Битрикс24 ресурсы бронируют через пользовательское поле CRM типа `resourcebooking`. Такое поле можно создать в карточках [лида](../crm/leads/userfield/index.md) и [сделки](../crm/deals/user-defined-fields/index.md).

Отслеживать занятость ресурсов можно в Календаре CRM. Технически ресурс — это секция календаря, а бронирование — это событие календаря.

Ресурсами управляет группа методов [calendar.resource.*](./resource/index.md).

{% note tip "Пользовательская документация" %}

- [Как настроить бронирование ресурсов в CRM для записи клиентов](https://helpdesk.bitrix24.ru/open/18260410/)

{% endnote %}

## Виджеты

В календарь можно встроить приложение. В списке видов отображения календаря есть точка встраивания `CALENDAR_GRIDVIEW`, куда можно добавить свой пункт. Параметры точки встраивания описаны на странице [Вид отображения в календаре CALENDAR_GRIDVIEW](../widgets/calendar.md).

{% note tip "Частые кейсы и сценарии" %}

- [{#T}](../widgets/index.md)
- [{#T}](./calendar-grid-view.md)

{% endnote %}

## Обзор методов и событий {#all-methods}

> Scope: [`calendar`](../scopes/permissions.md)
>
> Кто может выполнять метод: зависит от метода

### Основные {#base}

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [calendar.section.add](./calendar-section-add.md) | Добавляет новый календарь ||
    || [calendar.section.update](./calendar-section-update.md) | Обновляет календарь ||
    || [calendar.section.get](./calendar-section-get.md) | Получает список календарей ||
    || [calendar.section.delete](./calendar-section-delete.md) | Удаляет календарь ||
    || [calendar.settings.get](./calendar-settings-get.md) | Получает основные настройки календаря ||
    || [calendar.user.settings.get](./calendar-user-settings-get.md) | Получает пользовательские настройки календаря ||
    || [calendar.user.settings.set](./calendar-user-settings-set.md) | Устанавливает пользовательские настройки календаря ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [OnCalendarSectionAdd](./events/on-calendar-section-add.md) | При добавлении секции календаря или ресурса ||
    || [OnCalendarSectionUpdate](./events/on-calendar-section-update.md) | При изменении секции календаря или ресурса ||
    || [OnCalendarSectionDelete](./events/on-calendar-section-delete.md) | При удалении секции календаря или ресурса ||
    |#

{% endlist %}

### События календаря

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [calendar.event.add](./calendar-event/calendar-event-add.md) | Добавляет событие ||
    || [calendar.event.update](./calendar-event/calendar-event-update.md) | Обновляет событие ||
    || [calendar.event.getbyid](./calendar-event/calendar-event-get-by-id.md) | Получает событие по `id` ||
    || [calendar.event.get](./calendar-event/calendar-event-get.md) | Получает список событий календаря ||
    || [calendar.event.get.nearest](./calendar-event/calendar-event-get-nearest.md) | Получает список будущих событий ||
    || [calendar.event.delete](./calendar-event/calendar-event-delete.md) | Удаляет событие ||
    || [calendar.meeting.status.get](./calendar-event/calendar-meeting-status-get.md) | Получает статус участия текущего пользователя в событии ||
    || [calendar.meeting.status.set](./calendar-event/calendar-meeting-status-set.md) | Устанавливает статус участия в событии для текущего пользователя ||
    || [calendar.accessibility.get](./calendar-event/calendar-accessibility-get.md) | Получает занятость пользователей из списка ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [OnCalendarEntryAdd](./calendar-event/events/on-calendar-entry-add.md) | При добавлении события ||
    || [OnCalendarEntryUpdate](./calendar-event/events/on-calendar-entry-update.md) | При изменении события ||
    || [OnCalendarEntryDelete](./calendar-event/events/on-calendar-entry-delete.md) | При удалении события ||
    |#

{% endlist %}

### Методы для работы с ресурсами

#|
|| **Метод** | **Описание** ||
|| [calendar.resource.add](./resource/calendar-resource-add.md) | Добавляет ресурс ||
|| [calendar.resource.update](./resource/calendar-resource-update.md) | Меняет название ресурса ||
|| [calendar.resource.list](./resource/calendar-resource-list.md) | Получает список ресурсов ||
|| [calendar.resource.delete](./resource/calendar-resource-delete.md) | Удаляет ресурс вместе с бронированиями ||
|| [calendar.resource.booking.list](./resource/calendar-resource-booking-list.md) | Получает бронирования ресурсов по фильтру ||
|#
