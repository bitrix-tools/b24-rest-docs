# Ресурсы: обзор методов и событий

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Ресурсы — это объекты, которые можно забронировать: помещения, техника или услуги. Методы раздела создают, изменяют, находят и удаляют ресурсы, а доступное время и типы настраиваются в дочерних подразделах.

Ресурс — то, на что записывают клиента: специалист, кабинет, оборудование. У каждого ресурса есть тип, например «Специалист» или «Помещение». В ресурсе хранятся услуги, которые он оказывает, длительность записи, настройки уведомлений клиенту и создания сделок.

Тип можно удалить, только когда у него нет ресурсов. Ресурс можно удалить, только когда на него нет будущих бронирований.

{% note info "" %}

Методы работают, только когда в настройках Битрикс24 включен инструмент «Бронирование». Иначе любой метод раздела вернет ошибку `Booking tool is disabled. Please contact your administrator.`

{% endnote %}

> Быстрый переход: [все методы и события](#all-methods), [методы REST 3.0](#rest-v3)
>
> Пользовательская документация: [Онлайн-запись: как создать новый ресурс](https://helpdesk.bitrix24.ru/open/23661822/)

## Как начать работу

1. Создайте или получите тип ресурса методами [booking.v1.resourceType.*](./resource-type/index.md) или [booking.resourcetype.*](./resource-type/index.md#rest-v3) v 3.0
2. Создайте ресурс методом [booking.v1.resource.add](./booking-v1-resource-add.md) или [booking.resource.add](./booking-resource-add-rest-v3.md) v 3.0
3. Настройте доступное время методами [booking.v1.resource.slots.*](./slots/index.md) или [booking.resource.slots.*](./slots/index.md#rest-v3) v 3.0
4. Передайте `id` ресурса в параметре `resourceIds` методов [booking.v1.booking.*](../booking/index.md) или [booking.booking.*](../booking/index.md#rest-v3) v 3.0, чтобы ресурс участвовал в бронировании

## Связь ресурсов с другими объектами

**Бронь.** Передавайте `id` ресурсов в параметре `resourceIds` методов [booking.v1.booking.*](../booking/index.md). Одно бронирование может включать несколько ресурсов.

**Тип ресурса.** У типа есть собственные настройки уведомлений, но ресурс их не наследует: при создании ресурс получает свои значения по умолчанию. Настройки уведомлений задавайте прямо в [booking.v1.resource.add](./booking-v1-resource-add.md).

**Слоты.** Слоты задают время, когда ресурс доступен для бронирования: например, только по вторникам и четвергам с 11:00 до 15:00. Новый ресурс сразу получает слоты по расписанию компании. Длительность записи задает поле ресурса `slotSize`. Слоты хранятся в самом ресурсе, поэтому их изменение вызывает событие [onBookingResourceUpdate](./events/on-booking-resource-update.md), как и обновление ресурса.

**Услуги каталога.** Услуги, которые оказывает ресурс, привязывают полем `skuIds` в методах [booking.v1.resource.add](./booking-v1-resource-add.md) и [booking.v1.resource.update](./booking-v1-resource-update.md). По услугам метод [booking.v1.resource.list](./booking-v1-resource-list.md) находит ресурсы фильтром `skuId`, а метод [booking.v1.availability.slots](../booking-v1-availability-slots.md) — свободное время.

**Сделка CRM.** Ресурс задает, создавать ли сделку по его бронированиям и в какой воронке. Для этого используйте поля `isDealCreationEnabled` и `dealCategoryId` в методах [booking.v1.resource.add](./booking-v1-resource-add.md) и [booking.v1.resource.update](./booking-v1-resource-update.md).

## Обзор методов и событий {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

### Ресурс

#|
|| **Метод** | **Описание** ||
|| [booking.v1.resource.add](./booking-v1-resource-add.md) | Добавляет новый ресурс ||
|| [booking.v1.resource.update](./booking-v1-resource-update.md) | Обновляет ресурс ||
|| [booking.v1.resource.get](./booking-v1-resource-get.md) | Получает ресурс ||
|| [booking.v1.resource.list](./booking-v1-resource-list.md) | Получает список ресурсов ||
|| [booking.v1.resource.delete](./booking-v1-resource-delete.md) | Удаляет ресурс ||
|#

### Тип ресурса

Подробнее — в разделе [Типы ресурсов](./resource-type/index.md).

#|
|| **Метод** | **Описание** ||
|| [booking.v1.resourceType.add](./resource-type/booking-v1-resourcetype-add.md) | Добавляет новый тип ресурса ||
|| [booking.v1.resourceType.update](./resource-type/booking-v1-resourcetype-update.md) | Обновляет тип ресурса ||
|| [booking.v1.resourceType.get](./resource-type/booking-v1-resourcetype-get.md) | Получает тип ресурса ||
|| [booking.v1.resourceType.list](./resource-type/booking-v1-resourcetype-list.md) | Получает список типов ресурсов ||
|| [booking.v1.resourceType.delete](./resource-type/booking-v1-resourcetype-delete.md) | Удаляет тип ресурса ||
|#

### Слоты

Подробнее — в разделе [Слоты](./slots/index.md).

#|
|| **Метод** | **Описание** ||
|| [booking.v1.resource.slots.set](./slots/booking-v1-resource-slots-set.md) | Устанавливает слоты для ресурса ||
|| [booking.v1.resource.slots.list](./slots/booking-v1-resource-slots-list.md) | Получает настройку слотов для ресурса ||
|| [booking.v1.resource.slots.unset](./slots/booking-v1-resource-slots-unset.md) | Не удаляет слоты: для существующего ресурса возвращает ошибку `1060` ||
|| [booking.v1.resource.dateslots.set](./slots/booking-v1-resource-dateslots-set.md) | Устанавливает расписание ресурса на даты ||
|| [booking.v1.resource.dateslots.list](./slots/booking-v1-resource-dateslots-list.md) | Получает расписание ресурса на даты ||
|| [booking.v1.resource.dateslots.unset](./slots/booking-v1-resource-dateslots-unset.md) | Удаляет расписание ресурса на даты ||
|#

### События

Как подписаться на события — в разделах [События ресурсов](./events/index.md) и [События типов ресурсов](./resource-type/events/index.md).

#|
|| **Событие** | **Вызывается** ||
|| [onBookingResourceAdd](./events/on-booking-resource-add.md) | При создании ресурса вручную или методом [booking.v1.resource.add](./booking-v1-resource-add.md) ||
|| [onBookingResourceUpdate](./events/on-booking-resource-update.md) | При обновлении ресурса вручную или методами [booking.v1.resource.update](./booking-v1-resource-update.md) и [booking.v1.resource.slots.set](./slots/booking-v1-resource-slots-set.md) ||
|| [onBookingResourceDelete](./events/on-booking-resource-delete.md) | При удалении ресурса вручную или методом [booking.v1.resource.delete](./booking-v1-resource-delete.md) ||
|| [onBookingResourceTypeAdd](./resource-type/events/on-booking-resource-type-add.md) | При создании типа ресурса вручную или методом [booking.v1.resourceType.add](./resource-type/booking-v1-resourcetype-add.md) ||
|| [onBookingResourceTypeUpdate](./resource-type/events/on-booking-resource-type-update.md) | При обновлении типа ресурса вручную или методом [booking.v1.resourceType.update](./resource-type/booking-v1-resourcetype-update.md) ||
|| [onBookingResourceTypeDelete](./resource-type/events/on-booking-resource-type-delete.md) | При удалении типа ресурса методом [booking.v1.resourceType.delete](./resource-type/booking-v1-resourcetype-delete.md) ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [booking.resource.add](./booking-resource-add-rest-v3.md) | Создает ресурс ||
|| [booking.resource.update](./booking-resource-update-rest-v3.md) | Изменяет ресурс ||
|| [booking.resource.get](./booking-resource-get-rest-v3.md) | Возвращает ресурс по идентификатору ||
|| [booking.resource.list](./booking-resource-list-rest-v3.md) | Возвращает список ресурсов с фильтром и поиском ||
|| [booking.resource.delete](./booking-resource-delete-rest-v3.md) | Удаляет ресурс ||
|| [booking.resource.field.list](./booking-resource-field-list-rest-v3.md) | Возвращает список полей ресурса ||
|| [booking.resource.field.get](./booking-resource-field-get-rest-v3.md) | Возвращает описание поля ресурса по имени ||
|#
