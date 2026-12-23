# Событие при обновлении бронирования onBookingUpdate

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь, для офлайн-событий нужны права администратора

Событие `ONBOOKINGUPDATE` сработает при обновлении бронирования вручную, методом [booking.v1.booking.update](../booking-v1-booking-update.md) или методом REST 3.0 [booking.booking.update](../booking-booking-update-rest-v3.md). Один вызов метода отправляет одно событие, даже если меняет сразу подтверждение и другие поля.

Событие приходит и при изменении подтверждения бронирования:

- клиент подтвердил бронирование по ссылке
- менеджер подтвердил бронирование или снял подтверждение в интерфейсе
- бизнес-процесс или AI-агент изменил подтверждение
- Битрикс24 снял подтверждение, потому что клиент опаздывает

Событие приходит также при изменении клиентов бронирования или его связей, например со сделкой:

- связи меняют методы [booking.v1.booking.externalData.set](../external-data/booking-v1-booking-externaldata-set.md) и [booking.v1.booking.externalData.unset](../external-data/booking-v1-booking-externaldata-unset.md), в REST 3.0 — [booking.booking.externaldata.set](../external-data/booking-booking-externaldata-set-rest-v3.md) и [booking.booking.externaldata.unset](../external-data/booking-booking-externaldata-unset-rest-v3.md)
- клиентов меняют методы [booking.v1.booking.client.set](../client/booking-v1-booking-client-set.md) и [booking.v1.booking.client.unset](../client/booking-v1-booking-client-unset.md), в REST 3.0 — [booking.booking.client.set](../client/booking-booking-client-set-rest-v3.md) и [booking.booking.client.unset](../client/booking-booking-client-unset-rest-v3.md)
- сделку создает и привязывает метод [booking.v1.booking.createDeal](../booking-v1-booking-createdeal.md), в REST 3.0 — [booking.booking.createdeal](../booking-booking-createdeal-rest-v3.md)

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONBOOKINGUPDATE",
    "event_handler_id": "8",
    "data": {
        "ID": "66"
    },
    "ts": "1751285644",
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

В данном случае — `ONBOOKINGUPDATE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Идентификатор обработчика события ||
|| **data**
[`object`](../../../data-types.md) | Объект, содержащий информацию об обновленном бронировании.

Содержит единственный ключ `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Идентификатор обновленного бронирования. В примере POST-запроса представлен строкой ||
|| **ts**
[`timestamp`](../../../data-types.md) | Дата и время отправки события из [очереди событий](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Объект, содержащий параметры авторизации и данные о Битрикс24, в котором произошло событие [(подробное описание)](#auth) ||
|#

Событие передает только `ID` бронирования, значений полей и списка изменений в нем нет. Чтобы узнать, что изменилось, получите текущие данные и сравните их со своей копией:

- бронирование, например новое значение `isConfirmed`, — методом [booking.v1.booking.get](../booking-v1-booking-get.md), `ID` передайте в параметре `id`
- его связи — методом [booking.v1.booking.externalData.list](../external-data/booking-v1-booking-externaldata-list.md), `ID` передайте в параметре `bookingId`
- клиентов — методом [booking.v1.booking.client.list](../client/booking-v1-booking-client-list.md), `ID` передайте в параметре `bookingId`

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-add.md)
- [{#T}](./on-booking-delete.md)
- [{#T}](../booking-v1-booking-get.md)
