# Лист ожидания: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Лист ожидания хранит клиентов, которых не удалось записать: все подходящие слоты заняты. Когда время освободится, клиента можно записать из листа ожидания, не собирая данные заново. Запись в листе ожидания состоит из заметки, клиентов CRM и привязанной сделки.

В лист ожидания добавляют клиентов, для которых пока нет подходящего времени. У записи есть комментарий, клиенты и связанные объекты. Запись можно перенести в бронирование, а бронирование — обратно в лист ожидания. При переносе сохраняются комментарий, клиенты и связанные объекты.

> Быстрый переход: [все методы и события](#all-methods), [методы REST 3.0](#rest-v3)
>
> Пользовательская документация: [Онлайн-запись: как внести клиента в лист ожидания](https://helpdesk.bitrix24.ru/open/24846212/)

## Как начать работу

1. Создайте запись методом [booking.v1.waitlist.add](./booking-v1-waitlist-add.md) или [booking.waitlist.add](./booking-waitlist-add-rest-v3.md) v 3.0, либо перенесите в лист ожидания существующую бронь методом [booking.v1.waitlist.createfrombooking](./booking-v1-waitlist-createfrombooking.md) или [booking.waitlist.createfrombooking](./booking-waitlist-createfrombooking-rest-v3.md) v 3.0. Оба метода возвращают идентификатор записи
2. Привяжите клиентов методом [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md) или [booking.waitlist.client.set](./client/booking-waitlist-client-set-rest-v3.md) v 3.0 и сделку методом [booking.v1.waitlist.externalData.set](./external-data/booking-v1-waitlist-externaldata-set.md) или [booking.waitlist.externaldata.set](./external-data/booking-waitlist-externaldata-set-rest-v3.md) v 3.0. При переносе брони клиенты и сделка переходят в запись сами
3. Проверьте записи методами [booking.v1.waitlist.list](./booking-v1-waitlist-list.md) и [booking.v1.waitlist.get](./booking-v1-waitlist-get.md) или [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) и [booking.waitlist.get](./booking-waitlist-get-rest-v3.md) v 3.0
4. Когда освободится время, создайте бронь из записи методом [booking.v1.booking.createfromwaitlist](../booking/booking-v1-booking-createfromwaitlist.md) или [booking.booking.createfromwaitlist](../booking/booking-booking-createfromwaitlist-rest-v3.md) v 3.0. Запись при этом удаляется из листа ожидания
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

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [booking.waitlist.add](./booking-waitlist-add-rest-v3.md) | Добавляет запись в лист ожидания ||
|| [booking.waitlist.update](./booking-waitlist-update-rest-v3.md) | Изменяет комментарий записи ||
|| [booking.waitlist.get](./booking-waitlist-get-rest-v3.md) | Возвращает запись по идентификатору ||
|| [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) | Возвращает список записей ||
|| [booking.waitlist.delete](./booking-waitlist-delete-rest-v3.md) | Удаляет запись ||
|| [booking.waitlist.createfrombooking](./booking-waitlist-createfrombooking-rest-v3.md) | Переносит бронирование в лист ожидания ||
|| [booking.waitlist.field.list](./booking-waitlist-field-list-rest-v3.md) | Возвращает список полей записи в листе ожидания ||
|| [booking.waitlist.field.get](./booking-waitlist-field-get-rest-v3.md) | Возвращает описание поля записи в листе ожидания по имени ||
|#
