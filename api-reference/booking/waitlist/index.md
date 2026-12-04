# Лист ожидания: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Лист ожидания хранит клиентов, которых не удалось записать: все подходящие слоты заняты. Когда время освободится, клиента можно записать из листа ожидания, не собирая данные заново. Запись в листе ожидания состоит из заметки, клиентов CRM и привязанной сделки.

> Быстрый переход: [все методы и события](#all-methods)
>
> Пользовательская документация: [Онлайн-запись: как внести клиента в лист ожидания](https://helpdesk.bitrix24.ru/open/24846212/)

## Как начать работу

1. Создайте запись методом [booking.v1.waitlist.add](./booking-v1-waitlist-add.md) или перенесите в лист ожидания существующую бронь методом [booking.v1.waitlist.createfrombooking](./booking-v1-waitlist-createfrombooking.md). Оба метода возвращают идентификатор записи
2. Привяжите клиентов методом [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md) и сделку методом [booking.v1.waitlist.externalData.set](./external-data/booking-v1-waitlist-externaldata-set.md). При переносе брони клиенты и сделка переходят в запись сами
3. Проверьте записи методами [booking.v1.waitlist.list](./booking-v1-waitlist-list.md) и [booking.v1.waitlist.get](./booking-v1-waitlist-get.md)
4. Когда освободится время, создайте бронь из записи методом [booking.v1.booking.createfromwaitlist](../booking/booking-v1-booking-createfromwaitlist.md). Запись при этом удаляется из листа ожидания
5. Чтобы узнавать об изменениях в листе ожидания без опроса, подпишитесь на [события листа ожидания](./events/index.md)

## Связь с другими объектами

Запись в листе ожидания связана с бронями, клиентами CRM и сделками.

**Бронь.** Метод [booking.v1.waitlist.createfrombooking](./booking-v1-waitlist-createfrombooking.md) переносит бронь в лист ожидания: передайте ее `id` в параметре `bookingId`, получить его можно методом [booking.v1.booking.list](../booking/booking-v1-booking-list.md). Бронь после переноса удаляется. Обратный перенос выполняет метод [booking.v1.booking.createfromwaitlist](../booking/booking-v1-booking-createfromwaitlist.md).

**Клиент.** К записи можно привязать [контакты](../../crm/contacts/index.md) и [компании](../../crm/companies/index.md) CRM. Идентификатор записи передается в параметре `waitListId` методов [booking.v1.waitlist.client.*](./client/index.md).

**Сделка.** К записи можно привязать [сделку](../../crm/deals/index.md) CRM. Идентификатор записи передается в параметре `waitListId` методов [booking.v1.waitlist.externalData.*](./external-data/index.md). Если у записи нет клиентов, контакт и компанию можно подтянуть из привязанной сделки — подробнее в описании [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md#empty-clients).

## Ограничения и особенности

- Методы `get` и `list` возвращают только поля `id` и `note`. Клиентов записи возвращает [booking.v1.waitlist.client.list](./client/booking-v1-waitlist-client-list.md), сделку — [booking.v1.waitlist.externalData.list](./external-data/booking-v1-waitlist-externaldata-list.md)
- Методы `add` и `update` меняют только заметку `note`, остальные поля в `fields` пропускаются без ошибки
- Метод `list` возвращает до 50 записей за вызов, поле `total` в ответе всегда равно `0`. Фильтр по дате создания `createdWithin` сейчас не работает
- Если инструмент «Онлайн-запись» отключен, методы возвращают ошибку `Booking tool is disabled. Please contact your administrator.`

## Обзор методов и событий {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

### Записи листа ожидания

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.add](./booking-v1-waitlist-add.md) | Добавляет запись в лист ожидания ||
|| [booking.v1.waitlist.update](./booking-v1-waitlist-update.md) | Изменяет заметку записи ||
|| [booking.v1.waitlist.get](./booking-v1-waitlist-get.md) | Возвращает запись по идентификатору ||
|| [booking.v1.waitlist.list](./booking-v1-waitlist-list.md) | Возвращает список записей ||
|| [booking.v1.waitlist.delete](./booking-v1-waitlist-delete.md) | Удаляет запись из листа ожидания ||
|| [booking.v1.waitlist.createfrombooking](./booking-v1-waitlist-createfrombooking.md) | Переносит бронь в лист ожидания ||
|#

### Клиенты записи

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md) | Заменяет список клиентов записи ||
|| [booking.v1.waitlist.client.list](./client/booking-v1-waitlist-client-list.md) | Возвращает клиентов записи ||
|| [booking.v1.waitlist.client.unset](./client/booking-v1-waitlist-client-unset.md) | Удаляет все привязки клиентов к записи ||
|#

### Связи со сделками

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.externalData.set](./external-data/booking-v1-waitlist-externaldata-set.md) | Привязывает сделку к записи ||
|| [booking.v1.waitlist.externalData.list](./external-data/booking-v1-waitlist-externaldata-list.md) | Возвращает связи записи ||
|| [booking.v1.waitlist.externalData.unset](./external-data/booking-v1-waitlist-externaldata-unset.md) | Удаляет связи записи ||
|#

### События

#|
|| **Событие** | **Вызывается** ||
|| [onBookingWaitListItemAdd](./events/on-booking-waitlistitem-add.md) | При создании записи в листе ожидания ||
|| [onBookingWaitListItemUpdate](./events/on-booking-waitlistitem-update.md) | При изменении записи в листе ожидания ||
|| [onBookingWaitListItemDelete](./events/on-booking-waitlistitem-delete.md) | При удалении записи из листа ожидания ||
|#
