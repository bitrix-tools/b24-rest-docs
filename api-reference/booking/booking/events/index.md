# Обзор событий при работе с бронированиями

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

События дают возможность приложениям реагировать на изменения практически в реальном времени: получать уведомления о создании, обновлении и удалении бронирований.

Подробно работа с событиями описана в статье [Концепция и преимущества обработки событий](../../../events/index.md).

События записей в листе ожидания описаны в статье [{#T}](../../waitlist/events/index.md).

> Быстрый переход: [все события](#all-events)

## Как получать события

Подписаться на события раздела можно через:

- [исходящий вебхук](../../../../local-integrations/local-webhooks.md)
- [приложение](../../../../settings/app-installation/index.md) и метод [event.bind](../../../events/event-bind.md)

Пример кода обработчика для события описан в статье [Как проверить свой обработчик для обработки событий Битрикс24](../../../events/test-handler.md).

В приложение события начинают приходить только после завершения установки. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md)

## Что приходит в обработчик

Все три события бронирования передают в объекте `data` только идентификатор бронирования. Идентификатор приходит строкой:

```json
{
    "event": "ONBOOKINGUPDATE",
    "event_handler_id": "8",
    "data": {
        "ID": "66"
    },
    "ts": "1751285644"
}
```

Значений полей и списка изменений в событии нет. Чтобы узнать, что изменилось, запросите бронирование методом [booking.v1.booking.get](../booking-v1-booking-get.md) и сравните данные со своей копией. После события `onBookingDelete` этот метод вернет ошибку `1021` с описанием `Booking not found`.

**Перенос между бронированием и листом ожидания.** Метод [booking.v1.booking.createfromwaitlist](../booking-v1-booking-createfromwaitlist.md) создает бронирование и удаляет исходную запись листа ожидания: сначала приходит `onBookingAdd`, затем `onBookingWaitListItemDelete`. Метод [booking.v1.waitlist.createfrombooking](../../waitlist/booking-v1-waitlist-createfrombooking.md) работает в обратную сторону: сначала приходит `onBookingWaitListItemAdd`, затем `onBookingDelete`.

Кроме того, в запросе приходит ключ `auth`. Он содержит параметры авторизации и данные портала, его структура описана на странице события, например [onBookingAdd](./on-booking-add.md#auth).

## Доступность серверов для отправки и получения событий

{% include notitle [Доступность серверов для отправки и получения событий](../../../../_includes/events-index.md) %}

## Обзор событий {#all-events}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

#|
|| **Событие** | **Вызывается** ||
|| [onBookingAdd](./on-booking-add.md) | При создании бронирования вручную или методами [booking.v1.booking.add](../booking-v1-booking-add.md), [booking.v1.booking.createfromwaitlist](../booking-v1-booking-createfromwaitlist.md) ||
|| [onBookingUpdate](./on-booking-update.md) | При обновлении бронирования вручную или методом [booking.v1.booking.update](../booking-v1-booking-update.md) ||
|| [onBookingDelete](./on-booking-delete.md) | При удалении бронирования вручную или методом [booking.v1.booking.delete](../booking-v1-booking-delete.md), а также при переносе бронирования в лист ожидания методом [booking.v1.waitlist.createfrombooking](../../waitlist/booking-v1-waitlist-createfrombooking.md) ||
|#
