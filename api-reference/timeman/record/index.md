# Записи о рабочем времени: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Записи рабочего времени помогают контролировать, когда сотрудник начал и завершил рабочий день, сколько времени заняли перерывы и сколько часов было отработано за выбранный период. Эти данные используют, чтобы анализировать рабочую нагрузку, отслеживать незакрытые или неподтвержденные дни и сверять фактически отработанное время.

С записями о рабочем времени работают две версии API. Методы прошлой версии `timeman.worktimerecord.*` вызываются по адресу `/rest/`, методы REST 3.0 `timeman.record.*` — по адресу `/rest/api/`. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

#|
|| **Задача** | **Прошлая версия** | **REST 3.0** ||
|| Сотрудники в одном запросе | Все доступные пользователю, фильтр по `USER_ID` необязателен | Один сотрудник, фильтр по `userId` обязателен ||
|| Набор полей | Все поля записи, включая IP-адреса, координаты, график и смену | `id`, `userId`, `startTime`, `endTime`, `duration`, `breakLength`, `state`, `isApproved`, `comments`, [описание полей](./timeman-record-field-list.md) ||
|| Коды полей в запросе | В верхнем регистре, например `USER_ID` | В camelCase, например `userId` ||
|| Отбор за период | Поле `RECORDED_START_TIMESTAMP` в формате Unix | Поле `startTime` в формате ISO 8601 ||
|| Постраничная навигация | `start`, по 50 записей | `pagination`, до 1000 записей ||
|| Запись по идентификатору | [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) | Нет отдельного метода ||
|| Комментарии к рабочим дням | Нет | Поле `comments` и метод [timeman.record.comment.list](./timeman-record-comment-list.md) ||
|| Нет доступа к записям | Пустой массив `[]` без ошибки | Ошибка `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` ||
|#

> Быстрый переход: [методы прошлой версии](#all-methods) | [методы REST 3.0](#rest-v3)
>
> Пользовательская документация: [Как следить за рабочим временем](https://helpdesk.bitrix24.ru/open/17934454/)

## Как начать работу

1. Получите идентификатор сотрудника методом [user.get](../../user/user-get.md)
2. Получите записи за нужный период:
    - в прошлой версии — методом [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) с условиями по `USER_ID` и `RECORDED_START_TIMESTAMP` в `filter`. Следующую страницу запрашивайте с `start` из поля `next` ответа
    - в REST 3.0 — методом [timeman.record.list](./timeman-record-list.md) v 3.0 с условиями по `userId` и `startTime` в `filter`
3. В прошлой версии получите одну запись по идентификатору методом [timeman.worktimerecord.get](./timeman-worktimerecord-get.md). Идентификатор записи текущего дня возвращает [timeman.status](../base/timeman-status.md)
4. В REST 3.0 получите комментарии к рабочим дням: укажите поле `comments` в `select` метода [timeman.record.list](./timeman-record-list.md) или передайте идентификаторы записей в [timeman.record.comment.list](./timeman-record-comment-list.md)
5. В REST 3.0 уточните поля записи методами [timeman.record.field.list](./timeman-record-field-list.md) и [timeman.record.field.get](./timeman-record-field-get.md), если нужно проверить, какие поля доступны в ответе, фильтре и сортировке

## Ограничения раздела

### Прошлая версия

- Методы [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) и [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) не возвращают ошибку доступа: без права на чтение записей список приходит пустым массивом `[]`, а запись недоступного сотрудника — пустым массивом вместо объекта. Права описаны в разделе [Права доступа](../index.md#access)
- Поля дат в фильтре [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) принимаются только в формате даты из настроек Битрикс24, подробнее — в описании параметра `filter`

### REST 3.0

- В одном запросе к [timeman.record.list](./timeman-record-list.md) можно передать только один идентификатор сотрудника
- Доступ к записям рабочего времени зависит от прав чтения и настроек субординации, подробнее — в разделе [Права доступа](../index.md#access)
- Методы [timeman.record.list](./timeman-record-list.md) и [timeman.record.comment.list](./timeman-record-comment-list.md) доступны только сотрудникам компании. Экстранет-пользователь получает ошибку `allowed_only_intranet_user`
- В [timeman.record.comment.list](./timeman-record-comment-list.md) можно передать до 1000 записей. Если хотя бы одна запись не существует или недоступна, метод вернет ошибку доступа для всего запроса

## Связь с другими объектами

**Пользователь.** В [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) идентификатор сотрудника передается в `filter.USER_ID`, в [timeman.record.list](./timeman-record-list.md) v 3.0 — в `filter.userId`. Получить его можно методом [user.get](../../user/user-get.md).

**Рабочие отчеты.** Кроме записей о рабочем дне сотрудник отправляет руководителю рабочие отчеты за день, неделю или месяц. Отчет не ссылается на запись по идентификатору: сопоставляйте их по сотруднику и периоду. Получить отчеты можно методами раздела [Рабочие отчеты](../fullreport/index.md).

**Текущий рабочий день.** Метод [timeman.status](../base/timeman-status.md) возвращает в поле `ID` идентификатор записи текущего рабочего дня. По нему можно получить запись методом [timeman.worktimerecord.get](./timeman-worktimerecord-get.md).

**Рабочий график.** В записи прошлой версии поле `scheduleId` содержит идентификатор рабочего графика. Получить график можно методом [timeman.schedule.get](../schedule/timeman-schedule-get.md).

## Методы прошлой версии {#all-methods}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять методы: зависит от метода, подробнее — в разделе [Права доступа](../index.md#access)

#|
|| **Метод** | **Описание** ||
|| [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) | Возвращает запись о рабочем времени по идентификатору ||
|| [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) | Возвращает список записей о рабочем времени сотрудников ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять методы: зависит от метода, подробнее — в разделе [Права доступа](../index.md#access)

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [timeman.record.list](./timeman-record-list.md) | Возвращает список записей о рабочем времени сотрудника ||
|| [timeman.record.comment.list](./timeman-record-comment-list.md) | Возвращает комментарии к рабочим дням ||
|| [timeman.record.field.list](./timeman-record-field-list.md) | Возвращает список полей записи о рабочем времени ||
|| [timeman.record.field.get](./timeman-record-field-get.md) | Возвращает описание поля записи о рабочем времени ||
|| [timeman.record.comment.field.list](./timeman-record-comment-field-list.md) | Возвращает список полей комментария к рабочему дню ||
|| [timeman.record.comment.field.get](./timeman-record-comment-field-get.md) | Возвращает описание поля комментария к рабочему дню ||
|#

## Продолжите изучение

- [{#T}](./timeman-worktimerecord-list.md)
- [{#T}](./timeman-worktimerecord-get.md)
- [{#T}](./timeman-record-list.md)
- [{#T}](./timeman-record-comment-list.md)
- [{#T}](../index.md)
- [{#T}](../../rest-v3.md)
