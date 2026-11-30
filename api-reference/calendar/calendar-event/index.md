# События календаря: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

События календаря — это запланированные дела или встречи. Они содержат информацию о дате, времени, месте проведения и участниках события. События помогают пользователям управлять расписанием, напоминают о предстоящих делах и встречах.

> Быстрый переход: [все методы и события](#all-methods)
>
> Пользовательская документация: [Как создать событие в календаре](https://helpdesk.bitrix24.ru/open/5257065/)

## Связь события календаря с другими объектами

**Пользователь.** Событие имеет привязку к пользователю по идентификатору владельца календаря `ownerId` для типа календаря `user`. Если событие — встреча с участниками `is_meeting = 'Y'`, то оно дополнительно привязано к организатору события `host` и участникам `attendees`. Получить идентификатор пользователя можно с помощью метода [user.get](../../user/user-get.md).

**Группа.** Событие имеет привязку к группе по идентификатору владельца календаря `ownerId` для типа календаря `group`. Идентификатор можно получить методом [создания новой группы](../../sonet-group/sonet-group-create.md) или методом [получения списка групп](../../sonet-group/socialnetwork-api-workgroup-list.md).

**Объекты CRM.** К событию можно привязать объекты CRM: компании, контакты, лиды и сделки. Чтобы привязать объекты, перечислите их идентификаторы с [префиксами](../../crm/data-types.md#object_type) в параметре `crm_fields`. Например, `C_3` для контакта с `id = 3`. Получить идентификатор можно методом [создания нового элемента CRM](../../crm/universal/crm-item-add.md) или методом [получения списка элементов](../../crm/universal/crm-item-list.md).

## Список событий

Получить список событий календаря можно двумя методами:

- [calendar.event.get](./calendar-event-get.md) — возвращает список любых событий, прошедших и будущих, за указанный период
- [calendar.event.get.nearest](./calendar-event-get-nearest.md) — возвращает список только будущих событий за указанное количество дней

## Участие пользователя в событии

Пользователь решает, участвовать в событии или нет. Решение фиксируется в статусе участия и может иметь значение:

- `Y` — согласен
- `N` — отказался
- `Q` — приглашен, но еще не ответил

Узнать статус участия текущего пользователя в событии можно методом [calendar.meeting.status.get](./calendar-meeting-status-get.md). Установить статус — методом [calendar.meeting.status.set](./calendar-meeting-status-set.md).

Метод [calendar.accessibility.get](./calendar-accessibility-get.md) получает занятость пользователей из списка.

## Ограничения и особенности

- для календаря компании передавайте `type` = `company_calendar` и `ownerId` = `0`
- чтобы синхронизировать календарь с внешней системой, передайте в [calendar.event.get](./calendar-event-get.md#modified-since) параметр `modified_since`. Метод вернет только измененные события, включая удаленные
- даты в полях `DATE_FROM`, `DATE_TO`, `DATE_CREATE` и `TIMESTAMP_X` приходят в формате из настроек портала, например `11/20/2026 10:00:00 am`. Для машинной обработки используйте поля `DATE_CREATE_ISO` и `TIMESTAMP_X_ISO` в формате ISO 8601
- чтобы забронировать переговорную, передайте в `location` методов [calendar.event.add](./calendar-event-add.md) и [calendar.event.update](./calendar-event-update.md) строку `calendar_<id переговорной>`. Если переговорная занята, метод вернет ошибку `CALENDAR_LOCATION_OCCUPANCY_CONFLICT` с HTTP-статусом 200
- поля `DATE_FROM_TS_UTC` и `DATE_TO_TS_UTC` сдвинуты на смещение часового пояса сервера. Точное время события задают поля `DATE_FROM` и `TZ_FROM`, `DATE_TO` и `TZ_TO`
- метод [calendar.meeting.status.set](./calendar-meeting-status-set.md) возвращает `true`, даже если статус не изменился. Проверяйте результат методом [calendar.meeting.status.get](./calendar-meeting-status-get.md)

## Обзор методов и событий {#all-methods}

> Scope: [`calendar`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [calendar.event.add](./calendar-event-add.md) | Добавляет событие ||
    || [calendar.event.update](./calendar-event-update.md) | Обновляет событие ||
    || [calendar.event.getbyid](./calendar-event-get-by-id.md) | Получает событие по `id` ||
    || [calendar.event.get](./calendar-event-get.md) | Получает список событий календаря ||
    || [calendar.event.get.nearest](./calendar-event-get-nearest.md) | Получает список будущих событий ||
    || [calendar.event.delete](./calendar-event-delete.md) | Удаляет событие ||
    || [calendar.meeting.status.get](./calendar-meeting-status-get.md) | Получает статус участия текущего пользователя в событии ||
    || [calendar.meeting.status.set](./calendar-meeting-status-set.md) | Устанавливает статус участия в событии для текущего пользователя ||
    || [calendar.accessibility.get](./calendar-accessibility-get.md) | Получает занятость пользователей из списка ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [OnCalendarEntryAdd](./events/on-calendar-entry-add.md) | При добавлении события ||
    || [OnCalendarEntryUpdate](./events/on-calendar-entry-update.md) | При изменении события ||
    || [OnCalendarEntryDelete](./events/on-calendar-entry-delete.md) | При удалении события ||
    |#

{% endlist %}
