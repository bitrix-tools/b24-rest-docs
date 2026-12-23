# Событие при удалении бронирования onBookingDelete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь, для офлайн-событий нужны права администратора

Событие `ONBOOKINGDELETE` сработает при удалении бронирования вручную, методом [booking.v1.booking.delete](../booking-v1-booking-delete.md) или методом REST 3.0 [booking.booking.delete](../booking-booking-delete-rest-v3.md).

Событие приходит и при переносе бронирования в лист ожидания методом [booking.v1.waitlist.createfrombooking](../../waitlist/booking-v1-waitlist-createfrombooking.md) или методом REST 3.0 [booking.waitlist.createfrombooking](../../waitlist/booking-waitlist-createfrombooking-rest-v3.md). Сначала приходит [onBookingWaitListItemAdd](../../waitlist/events/on-booking-waitlistitem-add.md), затем `onBookingDelete`.

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONBOOKINGDELETE",
    "event_handler_id": "9",
    "data": {
        "ID": "66"
    },
    "ts": "1751285712",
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

В данном случае — `ONBOOKINGDELETE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Идентификатор обработчика события ||
|| **data**
[`object`](../../../data-types.md) | Объект, содержащий информацию об удаленном бронировании.

Содержит единственный ключ `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Идентификатор удаленного бронирования. В примере POST-запроса представлен строкой ||
|| **ts**
[`timestamp`](../../../data-types.md) | Дата и время отправки события из [очереди событий](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Объект, содержащий параметры авторизации и данные о Битрикс24, в котором произошло событие [(подробное описание)](#auth) ||
|#

Событие передает только `ID` бронирования. К моменту обработки события бронирование уже удалено: метод [booking.v1.booking.get](../booking-v1-booking-get.md) вернет ошибку `1021`. Нужные данные бронирования сохраняйте заранее, например при обработке [onBookingAdd](./on-booking-add.md) и [onBookingUpdate](./on-booking-update.md).

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-add.md)
- [{#T}](./on-booking-update.md)
- [{#T}](../booking-v1-booking-get.md)
