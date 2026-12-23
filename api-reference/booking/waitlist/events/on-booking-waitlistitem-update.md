# Событие при обновлении записи в листе ожидания onBookingWaitListItemUpdate

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь, для офлайн-событий нужны права администратора

Событие `ONBOOKINGWAITLISTITEMUPDATE` сработает при обновлении записи в листе ожидания вручную, методом [booking.v1.waitlist.update](../booking-v1-waitlist-update.md) или методом REST 3.0 [booking.waitlist.update](../booking-waitlist-update-rest-v3.md).

Событие приходит и при изменении клиентов записи или ее связей, например со сделкой:

- связи меняют методы [booking.v1.waitlist.externalData.set](../external-data/booking-v1-waitlist-externaldata-set.md) и [booking.v1.waitlist.externalData.unset](../external-data/booking-v1-waitlist-externaldata-unset.md), в REST 3.0 — [booking.waitlist.externaldata.set](../external-data/booking-waitlist-externaldata-set-rest-v3.md) и [booking.waitlist.externaldata.unset](../external-data/booking-waitlist-externaldata-unset-rest-v3.md)
- клиентов меняют методы [booking.v1.waitlist.client.set](../client/booking-v1-waitlist-client-set.md) и [booking.v1.waitlist.client.unset](../client/booking-v1-waitlist-client-unset.md), в REST 3.0 — [booking.waitlist.client.set](../client/booking-waitlist-client-set-rest-v3.md) и [booking.waitlist.client.unset](../client/booking-waitlist-client-unset-rest-v3.md)

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONBOOKINGWAITLISTITEMUPDATE",
    "event_handler_id": "11",
    "data": {
        "ID": "1"
    },
    "ts": "1751285442",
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

В данном случае — `ONBOOKINGWAITLISTITEMUPDATE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Идентификатор обработчика события ||
|| **data**
[`object`](../../../data-types.md) | Объект, содержащий информацию об обновленной записи в листе ожидания.

Содержит единственный ключ `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Идентификатор обновленной записи в листе ожидания. В примере POST-запроса представлен строкой ||
|| **ts**
[`timestamp`](../../../data-types.md) | Дата и время отправки события из [очереди событий](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Объект, содержащий параметры авторизации и данные о Битрикс24, в котором произошло событие [(подробное описание)](#auth) ||
|#

Событие передает только `ID` записи, значений полей и списка изменений в нем нет. Чтобы узнать, что изменилось, получите текущие данные и сравните их со своей копией:

- запись — методом [booking.v1.waitlist.get](../booking-v1-waitlist-get.md), `ID` передайте в параметре `id`
- ее связи — методом [booking.v1.waitlist.externalData.list](../external-data/booking-v1-waitlist-externaldata-list.md), `ID` передайте в параметре `waitListId`
- клиентов — методом [booking.v1.waitlist.client.list](../client/booking-v1-waitlist-client-list.md), `ID` передайте в параметре `waitListId`

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-waitlistitem-add.md)
- [{#T}](./on-booking-waitlistitem-delete.md)
- [{#T}](../booking-v1-waitlist-get.md)
