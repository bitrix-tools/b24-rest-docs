# Событие при удалении записи из листа ожидания onBookingWaitListItemDelete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь, для офлайн-событий нужны права администратора

Событие `ONBOOKINGWAITLISTITEMDELETE` сработает при удалении записи из листа ожидания вручную, методом [booking.v1.waitlist.delete](../booking-v1-waitlist-delete.md) или методом REST 3.0 [booking.waitlist.delete](../booking-waitlist-delete-rest-v3.md).

Событие приходит и при создании бронирования из записи методом [booking.v1.booking.createfromwaitlist](../../booking/booking-v1-booking-createfromwaitlist.md) или методом REST 3.0 [booking.booking.createfromwaitlist](../../booking/booking-booking-createfromwaitlist-rest-v3.md). Сначала приходит [onBookingAdd](../../booking/events/on-booking-add.md), затем `onBookingWaitListItemDelete`.

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONBOOKINGWAITLISTITEMDELETE",
    "event_handler_id": "12",
    "data": {
        "ID": "1"
    },
    "ts": "1751285534",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "booking",
        "domain": "some-domain.bitrix24.ru",
        "server_endpoint": "https://oauth.bitrix24.tech/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.ru/rest/",
        "member_id": "60133c09d1f5d0fd6d7884a11fad4585",
        "application_token": "tyb8wpqf7lwi471nsiv9yr1eybkafqcq"
    }
}
```

#|
|| **Параметр**
`тип` | **Описание** ||
|| **event**
[`string`](../../../data-types.md) | Символьный код события.

В данном случае — `ONBOOKINGWAITLISTITEMDELETE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Идентификатор обработчика события ||
|| **data**
[`object`](../../../data-types.md) | Объект, содержащий информацию об удаленной записи в листе ожидания.

Содержит единственный ключ `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Идентификатор удаленной записи в листе ожидания. В примере POST-запроса представлен строкой ||
|| **ts**
[`timestamp`](../../../data-types.md) | Дата и время отправки события из [очереди событий](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Объект, содержащий параметры авторизации и данные о Битрикс24, в котором произошло событие [(подробное описание)](#auth) ||
|#

Событие передает только `ID` записи. К моменту обработки события запись уже удалена: метод [booking.v1.waitlist.get](../booking-v1-waitlist-get.md) вернет ошибку `1040`. Нужные данные записи сохраняйте заранее, например при обработке [onBookingWaitListItemAdd](./on-booking-waitlistitem-add.md) и [onBookingWaitListItemUpdate](./on-booking-waitlistitem-update.md).

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-waitlistitem-add.md)
- [{#T}](./on-booking-waitlistitem-update.md)
- [{#T}](../booking-v1-waitlist-get.md)
