# Онлайн-запись в REST 3.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note info "" %}

Методы относятся к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Онлайн-запись помогает записывать клиентов к специалистам, в помещения и на оборудование. Методы REST 3.0 создают ресурсы и их графики, ищут свободное время, бронируют, ведут лист ожидания и связывают бронирования и записи в листе ожидания с клиентами и сделками CRM.

Методы прошлой версии [booking.v1.*](../index.md#all-methods) продолжают работать, они описаны в разделе [Онлайн-запись](../index.md). Для новой интеграции используйте методы REST 3.0.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Битрикс24 Онлайн-запись: начало работы](https://helpdesk.bitrix24.ru/open/23712054/)

## Как начать работу

1. Создайте тип ресурса методом [booking.resourcetype.add](./booking-resourcetype-add-rest-v3.md) или выберите готовый методом [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md)
2. Создайте ресурс методом [booking.resource.add](./booking-resource-add-rest-v3.md). Новый ресурс получает график работы компании
3. Задайте график работы методом [booking.resource.slots.set](./booking-resource-slots-set-rest-v3.md), а сокращенные дни и выходные — методом [booking.resource.dateslots.set](./booking-resource-dateslots-set-rest-v3.md)
4. Найдите свободное время методом [booking.availability.slots](./booking-availability-slots-rest-v3.md)
5. Создайте бронирование методом [booking.booking.add](./booking-booking-add-rest-v3.md). В том же вызове можно передать клиентов и сделку CRM
6. Если подходящего времени нет, добавьте клиента в лист ожидания методом [booking.waitlist.add](./booking-waitlist-add-rest-v3.md)
7. Когда время найдется, перенесите запись в бронирование методом [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md)

## Чем методы REST 3.0 отличаются от booking.v1.*

- Имя метода пишется в нижнем регистре: `booking.resourcetype.add`, а не `booking.resourceType.add`. На имя в другом регистре метод отвечает ошибкой «Метод не найден»
- Логические поля принимают `true` и `false`, а не `Y` и `N`. На строку метод отвечает ошибкой валидации
- Время бронирования передается в формате ISO 8601 со смещением и часовым поясом IANA, например `2027-01-13T10:00:00+03:00` и `Europe/Moscow`. Время без смещения метод не принимает
- Методы создания и изменения возвращают объект целиком или поля из `select`
- Новое в REST 3.0: поиск свободного времени [booking.availability.*](#all-methods), исключения в графике [booking.resource.dateslots.*](#all-methods), создание сделки [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md). В [booking.booking.add](./booking-booking-add-rest-v3.md) клиентов и сделку можно передать в том же вызове

## Ресурсы и типы ресурсов

Ресурс — то, на что записывают клиента: специалист, кабинет, оборудование. У каждого ресурса есть тип, например «Специалист» или «Помещение». В ресурсе хранятся услуги, которые он оказывает, длительность записи, настройки уведомлений клиенту и создания сделок.

Тип можно удалить, только когда у него нет ресурсов. Ресурс можно удалить, только когда на него нет будущих бронирований.

## График работы и свободное время

У ресурса есть недельный график — рабочие интервалы по дням недели в минутах от начала суток. Сокращенные дни и выходные задают исключениями на даты: они действуют поверх недельного графика.

Свободное время ищут методы [booking.availability.*](#all-methods): они учитывают график, исключения и созданные бронирования. Метод [booking.availability.slots](./booking-availability-slots-rest-v3.md) возвращает свободные интервалы за период до 7 дней, [booking.availability.dates](./booking-availability-dates-rest-v3.md) — даты со свободным временем за период до 62 дней.

## Бронирования

Бронирование записывает клиента на один или несколько ресурсов на выбранное время. Если ресурс запрещает пересечения или передан `allowOverbooking: false`, методы [booking.booking.add](./booking-booking-add-rest-v3.md) и [booking.booking.update](./booking-booking-update-rest-v3.md) не создадут бронирование на занятое время и ответят ошибкой `BOOKING_1026`.

Клиенты бронирования — контакты и компании CRM. Связанные объекты, например сделка, хранятся отдельно от клиентов.

У бронирований и записей в листе ожидания методы `*.client.set` и `*.externaldata.set` заменяют список целиком, а методы `*.client.unset` и `*.externaldata.unset` очищают его.

## Лист ожидания

В лист ожидания добавляют клиентов, для которых пока нет подходящего времени. У записи есть комментарий, клиенты и связанные объекты. Запись можно перенести в бронирование, а бронирование — обратно в лист ожидания. При переносе сохраняются комментарий, клиенты и связанные объекты.

## Связь с другими объектами

Онлайн-запись связана с CRM и каталогом: клиенты и сделки — объекты CRM, услуги — товары каталога.

**Клиенты CRM.** Клиентов передают в параметре `clients` — контакты и компании CRM. Идентификаторы возвращают методы [crm.contact.list](../../crm/contacts/crm-contact-list.md) и [crm.company.list](../../crm/companies/crm-company-list.md), типы клиентов — метод [booking.clienttype.list](./booking-clienttype-list-rest-v3.md).

**Сделки CRM.** Если у ресурса включено создание сделок, Битрикс24 создает сделку для нового бронирования. Сделку можно передать в [booking.booking.add](./booking-booking-add-rest-v3.md), создать методом [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) или привязать методом [booking.booking.externaldata.set](./booking-booking-externaldata-set-rest-v3.md). Сделки описаны в разделе [CRM](../../crm/index.md).

**Услуги каталога.** Ресурсу и бронированию можно указать услуги в поле `skuIds`. Список услуг возвращает метод [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md). Чтобы передать услуги, нужно право на чтение каталога.

## Описание полей

Список полей каждого объекта с признаками — можно ли передать поле при создании и изменении, фильтровать и сортировать по нему — возвращают методы [booking.<объект>.field.list](./booking-entity-field-list-rest-v3.md) и [booking.<объект>.field.get](./booking-entity-field-get-rest-v3.md). Для каких объектов есть эти методы, показано в таблице [Имя метода для объекта](./booking-entity-field-list-rest-v3.md).

## Ограничения

- Методы списков [booking.booking.list](./booking-booking-list-rest-v3.md), [booking.resource.list](./booking-resource-list-rest-v3.md), [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) и [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) по умолчанию возвращают 50 записей и общее количество `total`. Чтобы не считать `total`, передайте `count: false`
- Методы списков клиентов, связанных объектов, графика и исключений возвращают список целиком и принимают только `select`
- Оператора `like` в фильтре нет. Ресурсы и типы ресурсов ищут по названию параметром `searchQuery`
- Методы изменения и удаления работают с одним объектом по `id`, параметр `filter` они не принимают

## Обзор методов {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

### Бронирования

#|
|| **Метод** | **Описание** ||
|| [booking.booking.add](./booking-booking-add-rest-v3.md) | Создает бронирование, в том числе с клиентами и сделкой ||
|| [booking.booking.update](./booking-booking-update-rest-v3.md) | Изменяет бронирование ||
|| [booking.booking.get](./booking-booking-get-rest-v3.md) | Возвращает бронирование по идентификатору ||
|| [booking.booking.list](./booking-booking-list-rest-v3.md) | Возвращает список бронирований с фильтром ||
|| [booking.booking.delete](./booking-booking-delete-rest-v3.md) | Удаляет бронирование ||
|| [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) | Создает сделку CRM по бронированию ||
|| [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md) | Переносит запись из листа ожидания в бронирование ||
|| [booking.booking.client.list](./booking-booking-client-list-rest-v3.md) | Возвращает клиентов бронирования ||
|| [booking.booking.client.set](./booking-booking-client-set-rest-v3.md) | Заменяет клиентов бронирования ||
|| [booking.booking.client.unset](./booking-booking-client-unset-rest-v3.md) | Отвязывает всех клиентов бронирования ||
|| [booking.booking.externaldata.list](./booking-booking-externaldata-list-rest-v3.md) | Возвращает связанные объекты бронирования ||
|| [booking.booking.externaldata.set](./booking-booking-externaldata-set-rest-v3.md) | Заменяет связанные объекты бронирования ||
|| [booking.booking.externaldata.unset](./booking-booking-externaldata-unset-rest-v3.md) | Отвязывает все связанные объекты бронирования ||
|| [booking.clienttype.list](./booking-clienttype-list-rest-v3.md) | Возвращает справочник типов клиентов ||
|#

### Ресурсы

#|
|| **Метод** | **Описание** ||
|| [booking.resource.add](./booking-resource-add-rest-v3.md) | Создает ресурс ||
|| [booking.resource.update](./booking-resource-update-rest-v3.md) | Изменяет ресурс ||
|| [booking.resource.get](./booking-resource-get-rest-v3.md) | Возвращает ресурс по идентификатору ||
|| [booking.resource.list](./booking-resource-list-rest-v3.md) | Возвращает список ресурсов с фильтром и поиском ||
|| [booking.resource.delete](./booking-resource-delete-rest-v3.md) | Удаляет ресурс ||
|#

### Типы ресурсов

#|
|| **Метод** | **Описание** ||
|| [booking.resourcetype.add](./booking-resourcetype-add-rest-v3.md) | Создает тип ресурса ||
|| [booking.resourcetype.update](./booking-resourcetype-update-rest-v3.md) | Изменяет тип ресурса ||
|| [booking.resourcetype.get](./booking-resourcetype-get-rest-v3.md) | Возвращает тип ресурса по идентификатору ||
|| [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) | Возвращает список типов ресурсов ||
|| [booking.resourcetype.delete](./booking-resourcetype-delete-rest-v3.md) | Удаляет тип ресурса ||
|#

### График работы и свободное время

#|
|| **Метод** | **Описание** ||
|| [booking.resource.slots.list](./booking-resource-slots-list-rest-v3.md) | Возвращает недельный график ресурса ||
|| [booking.resource.slots.set](./booking-resource-slots-set-rest-v3.md) | Заменяет недельный график ресурса ||
|| [booking.resource.slots.unset](./booking-resource-slots-unset-rest-v3.md) | Отвечает ошибкой `1060`: удалить недельный график нельзя ||
|| [booking.resource.dateslots.list](./booking-resource-dateslots-list-rest-v3.md) | Возвращает исключения в графике за период ||
|| [booking.resource.dateslots.set](./booking-resource-dateslots-set-rest-v3.md) | Задает график на отдельные даты ||
|| [booking.resource.dateslots.unset](./booking-resource-dateslots-unset-rest-v3.md) | Удаляет исключения на выбранные даты ||
|| [booking.availability.slots](./booking-availability-slots-rest-v3.md) | Ищет свободное время за период до 7 дней ||
|| [booking.availability.dates](./booking-availability-dates-rest-v3.md) | Ищет даты со свободным временем за период до 62 дней ||
|#

### Лист ожидания

#|
|| **Метод** | **Описание** ||
|| [booking.waitlist.add](./booking-waitlist-add-rest-v3.md) | Добавляет запись в лист ожидания ||
|| [booking.waitlist.update](./booking-waitlist-update-rest-v3.md) | Изменяет комментарий записи ||
|| [booking.waitlist.get](./booking-waitlist-get-rest-v3.md) | Возвращает запись по идентификатору ||
|| [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) | Возвращает список записей ||
|| [booking.waitlist.delete](./booking-waitlist-delete-rest-v3.md) | Удаляет запись ||
|| [booking.waitlist.createfrombooking](./booking-waitlist-createfrombooking-rest-v3.md) | Переносит бронирование в лист ожидания ||
|| [booking.waitlist.client.list](./booking-waitlist-client-list-rest-v3.md) | Возвращает клиентов записи ||
|| [booking.waitlist.client.set](./booking-waitlist-client-set-rest-v3.md) | Заменяет клиентов записи ||
|| [booking.waitlist.client.unset](./booking-waitlist-client-unset-rest-v3.md) | Отвязывает всех клиентов записи ||
|| [booking.waitlist.externaldata.list](./booking-waitlist-externaldata-list-rest-v3.md) | Возвращает связанные объекты записи ||
|| [booking.waitlist.externaldata.set](./booking-waitlist-externaldata-set-rest-v3.md) | Заменяет связанные объекты записи ||
|| [booking.waitlist.externaldata.unset](./booking-waitlist-externaldata-unset-rest-v3.md) | Отвязывает все связанные объекты записи ||
|#

### Описание полей

#|
|| **Метод** | **Описание** ||
|| [booking.<объект>.field.list](./booking-entity-field-list-rest-v3.md) | Возвращает список полей объекта онлайн-записи ||
|| [booking.<объект>.field.get](./booking-entity-field-get-rest-v3.md) | Возвращает описание поля объекта онлайн-записи по имени ||
|#
