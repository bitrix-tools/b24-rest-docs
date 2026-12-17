# Бронирование: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Бронирование связывает ресурс, время и клиента в одну запись. Ресурсом может быть услуга, сотрудник, помещение или другой доступный для записи объект. Бронь можно создать на выбранный временной интервал, связать с контактом или компанией и дополнить связью со сделкой CRM.

Бронирование записывает клиента на один или несколько ресурсов на выбранное время. Если ресурс запрещает пересечения или передан `allowOverbooking: false`, методы [booking.booking.add](./booking-booking-add-rest-v3.md) и [booking.booking.update](./booking-booking-update-rest-v3.md) не создадут бронирование на занятое время и ответят ошибкой `BOOKING_1026`.

Клиенты бронирования — контакты и компании CRM. Связанные объекты, например сделка, хранятся отдельно от клиентов.

У бронирований и записей в листе ожидания методы `*.client.set` и `*.externaldata.set` заменяют список целиком, а методы `*.client.unset` и `*.externaldata.unset` очищают его.

> Быстрый переход: [все методы](#all-methods), [методы REST 3.0](#rest-v3) 
> 
> Пользовательская документация: [Как записать клиента на услугу](https://helpdesk.bitrix24.ru/open/23661964/)

## Как начать работу

1. Получите или создайте ресурс методами группы [booking.v1.resource.*](../resource/index.md) или [booking.resource.*](../resource/index.md#rest-v3) v 3.0. Его идентификатор понадобится в параметре `resourceIds`
2. Создайте бронь методом [booking.v1.booking.add](./booking-v1-booking-add.md) или [booking.booking.add](./booking-booking-add-rest-v3.md) v 3.0 и передайте идентификаторы ресурсов и временной интервал. Если запись уже находится в листе ожидания, используйте метод [booking.v1.booking.createfromwaitlist](./booking-v1-booking-createfromwaitlist.md) или [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md) v 3.0
3. Привяжите к брони контакт или компанию методами [booking.v1.booking.client.*](./client/index.md) или [booking.booking.client.*](./client/index.md#rest-v3) v 3.0
4. При необходимости создайте по брони сделку CRM методом [booking.v1.booking.createDeal](./booking-v1-booking-createdeal.md) или [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) v 3.0, либо привяжите существующую сделку методами [booking.v1.booking.externalData.*](./external-data/index.md) или [booking.booking.externaldata.*](./external-data/index.md#rest-v3) v 3.0
5. Получайте и изменяйте бронь методами [booking.v1.booking.get](./booking-v1-booking-get.md), [booking.v1.booking.list](./booking-v1-booking-list.md) и [booking.v1.booking.update](./booking-v1-booking-update.md) или [booking.booking.get](./booking-booking-get-rest-v3.md), [booking.booking.list](./booking-booking-list-rest-v3.md) и [booking.booking.update](./booking-booking-update-rest-v3.md) v 3.0

## Постраничная навигация

Метод [booking.v1.booking.list](./booking-v1-booking-list.md) возвращает до 50 бронирований за один вызов. Для перехода к следующей странице передавайте в параметре `start` значения `50`, `100`, `150` и далее.

## Связь бронирования с другими объектами

**Лист ожидания.** Передавайте `id` записи из листа ожидания в параметр `waitListId` метода [booking.v1.booking.createfromwaitlist](./booking-v1-booking-createfromwaitlist.md), чтобы перенести запись клиента в бронирование на конкретное время.

**Ресурс.** Передавайте `id` [ресурсов](../resource/index.md), которые хотите забронировать, в параметре `resourceIds` методов [booking.v1.booking.*](#all-methods). В одной брони может  быть несколько ресурсов с совпадающим временем. Например, можно забронировать одновременно услугу водителя и автомобиль.

**Клиент.** К брони можно прикрепить [контакт](../../crm/contacts/index.md) или [компанию](../../crm/companies/index.md) из CRM. Передавайте `id` контакта или компании в методах [booking.v1.booking.client.*](./client/index.md).

**Сделка.** К брони можно прикрепить [сделку](../../crm/deals/index.md) CRM. Новую сделку по брони создает метод [booking.v1.booking.createDeal](./booking-v1-booking-createdeal.md), существующую привязывают методы [booking.v1.booking.externalData.*](./external-data/index.md).

## События

События позволяют приложению реагировать на создание, обновление и удаление брони. Узнайте, как подписаться на них, в разделе [События бронирования](./events/index.md).

## Обзор методов {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

#|
|| **Метод** | **Описание** ||
|| [booking.v1.booking.add](./booking-v1-booking-add.md) | Добавляет бронирование ||
|| [booking.v1.booking.createDeal](./booking-v1-booking-createdeal.md) | Создает сделку по бронированию ||
|| [booking.v1.booking.createfromwaitlist](./booking-v1-booking-createfromwaitlist.md) | Создает бронирование из листа ожидания ||
|| [booking.v1.booking.delete](./booking-v1-booking-delete.md) | Удаляет бронирование ||
|| [booking.v1.booking.get](./booking-v1-booking-get.md) | Получает информацию о бронировании ||
|| [booking.v1.booking.list](./booking-v1-booking-list.md) | Получает список бронирований ||
|| [booking.v1.booking.update](./booking-v1-booking-update.md) | Обновляет бронирование ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [booking.booking.add](./booking-booking-add-rest-v3.md) | Создает бронирование, в том числе с клиентами и сделкой ||
|| [booking.booking.update](./booking-booking-update-rest-v3.md) | Изменяет бронирование ||
|| [booking.booking.get](./booking-booking-get-rest-v3.md) | Возвращает бронирование по идентификатору ||
|| [booking.booking.list](./booking-booking-list-rest-v3.md) | Возвращает список бронирований с фильтром ||
|| [booking.booking.delete](./booking-booking-delete-rest-v3.md) | Удаляет бронирование ||
|| [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) | Создает сделку CRM по бронированию ||
|| [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md) | Переносит запись из листа ожидания в бронирование ||
|| [booking.booking.field.list](./booking-booking-field-list-rest-v3.md) | Возвращает список полей бронирования ||
|| [booking.booking.field.get](./booking-booking-field-get-rest-v3.md) | Возвращает описание поля бронирования по имени ||
|#
