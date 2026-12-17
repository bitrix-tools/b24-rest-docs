# Онлайн-запись: обзор методов и событий

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Онлайн-запись — это инструмент для автоматизации бронирования ресурсов: помещений, оборудования, услуг специалистов и так далее. Вы можете переносить клиентов между листом ожидания и бронированием, управлять загруженностью, синхронизировать ресурсы с внешними системами.

Ресурсами, бронированиями и листом ожидания можно управлять и [методами REST 3.0](#rest-v3). Для новой интеграции используйте их: методы `booking.v1.*` продолжают работать. Методы REST 3.0 создают ресурсы и их графики, ищут свободное время, бронируют, ведут лист ожидания и связывают бронирования и записи в листе ожидания с клиентами и сделками CRM.

> Быстрый переход: [все методы и события](#all-methods), [методы REST 3.0](#rest-v3)
> 
> Пользовательская документация: [Битрикс24 Онлайн-запись: начало работы](https://helpdesk.bitrix24.ru/open/23712054/)

У онлайн-записи есть три группы методов: ресурсы, лист ожидания, бронирование. Методы связаны между собой:

- ресурсы определяют, что можно забронировать
- лист ожидания обрабатывает перегрузку
- методы бронирования фиксируют занятость

{% note info "" %}

В коробочных Битрикс24 методы можно использовать с [версии модуля](../../settings/cloud-and-on-premise/on-premise/versions.md) `booking 25.300.0`.

{% endnote %}

## Как начать работу

1. Создайте тип ресурса методом [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md) или [booking.resourcetype.add](./resource/resource-type/booking-resourcetype-add-rest-v3.md) v 3.0. Без типа ресурс создать нельзя: в методе создания ресурса параметр `typeId` обязательный. В REST 3.0 можно выбрать готовый тип методом [booking.resourcetype.list](./resource/resource-type/booking-resourcetype-list-rest-v3.md) v 3.0
2. Создайте ресурс методом [booking.v1.resource.add](./resource/booking-v1-resource-add.md) или [booking.resource.add](./resource/booking-resource-add-rest-v3.md) v 3.0. Новый ресурс получает график работы компании
3. Настройте часы работы ресурса — недельный шаблон слотов — методом [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md) или [booking.resource.slots.set](./resource/slots/booking-resource-slots-set-rest-v3.md) v 3.0, если они отличаются от расписания компании: новый ресурс уже работает по нему. Сокращенные дни и выходные задайте расписанием на даты методом [booking.v1.resource.dateslots.set](./resource/slots/booking-v1-resource-dateslots-set.md) или [booking.resource.dateslots.set](./resource/slots/booking-resource-dateslots-set-rest-v3.md) v 3.0
4. Найдите свободное время методом [booking.v1.availability.slots](./booking-v1-availability-slots.md) или [booking.availability.slots](./booking-availability-slots-rest-v3.md) v 3.0 и создайте бронирование методом [booking.v1.booking.add](./booking/booking-v1-booking-add.md) или [booking.booking.add](./booking/booking-booking-add-rest-v3.md) v 3.0. В REST 3.0 в том же вызове можно передать клиентов и сделку CRM
5. Если подходящего времени нет, добавьте запись в лист ожидания методом [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md) или [booking.waitlist.add](./waitlist/booking-waitlist-add-rest-v3.md) v 3.0, а позже перенесите ее в бронь методом [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md) или [booking.booking.createfromwaitlist](./booking/booking-booking-createfromwaitlist-rest-v3.md) v 3.0
6. Привяжите к брони клиента методом [booking.v1.booking.client.set](./booking/client/booking-v1-booking-client-set.md) или [booking.booking.client.set](./booking/client/booking-booking-client-set-rest-v3.md) v 3.0. Чтобы вести продажу в CRM, создайте сделку по брони методом [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md) или [booking.booking.createdeal](./booking/booking-booking-createdeal-rest-v3.md) v 3.0, либо привяжите существующую методом [booking.v1.booking.externalData.set](./booking/external-data/booking-v1-booking-externaldata-set.md) или [booking.booking.externaldata.set](./booking/external-data/booking-booking-externaldata-set-rest-v3.md) v 3.0
7. Подпишитесь на [события раздела](#all-methods), чтобы приложение узнавало о создании, изменении и удалении объектов

## Настройка ресурсов

Ресурсы – это объекты, которые можно забронировать: помещения, техника, услуги. Методы этой группы позволяют:

- создавать, изменять и удалять ресурсы — [booking.v1.resource.*](./resource/index.md)
- настраивать типы ресурсов, например, «комната», «автомобиль», «специалист» — [booking.v1.resourceType.*](./resource/resource-type/index.md)
- настраивать недельный шаблон и расписание ресурса на даты — [booking.v1.resource.slots.*](./resource/slots/index.md)
- искать свободное время по ресурсам и услугам каталога — [booking.v1.availability.*](#all-methods)

## Работа с листом ожидания

Используйте лист ожидания, когда нужный ресурс временно недоступен. Методы этой группы позволяют:

- добавлять, изменять и удалять записи  в листе ожидания — [booking.v1.waitlist.*](./waitlist/index.md)
- переносить запись из брони в лист ожидания — [booking.v1.waitlist.createfrombooking](./waitlist/booking-v1-waitlist-createfrombooking.md)
- управлять связями записей в листе ожидания с клиентами CRM — [booking.v1.waitlist.client.*](./waitlist/client/index.md) и другими объектами — [booking.v1.waitlist.externalData.*](./waitlist/external-data/index.md)

## Бронирование ресурсов

Бронирование — это подтвержденная запись на ресурс. Методы этой группы позволяют:

- создавать, изменять и отменять бронирования — [booking.v1.booking.*](./booking/index.md)
- создавать бронь из записи в лист ожидания — [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md)
- создавать сделку CRM по брони — [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md)
- управлять связями брони с клиентами CRM — [booking.v1.booking.client.*](./booking/client/index.md) и другими объектами — [booking.v1.booking.externalData.*](./booking/external-data/index.md)

## Связь с другими объектами

Онлайн-запись связана с CRM и каталогом: клиенты и сделки — объекты CRM, услуги — товары каталога.

**Клиенты CRM.** Клиентов передают в параметре `clients` — контакты и компании CRM. Идентификаторы возвращают методы [crm.contact.list](../crm/contacts/crm-contact-list.md) и [crm.company.list](../crm/companies/crm-company-list.md), типы клиентов — метод [booking.clienttype.list](./booking-clienttype-list-rest-v3.md).

**Сделки CRM.** Если у ресурса включено создание сделок, Битрикс24 создает сделку для нового бронирования. Сделку можно передать в [booking.booking.add](./booking/booking-booking-add-rest-v3.md), создать методом [booking.booking.createdeal](./booking/booking-booking-createdeal-rest-v3.md) или привязать методом [booking.booking.externaldata.set](./booking/external-data/booking-booking-externaldata-set-rest-v3.md). Сделки описаны в разделе [CRM](../crm/index.md).

**Услуги каталога.** Ресурсу и бронированию можно указать услуги в поле `skuIds`. Список услуг возвращает метод [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md). Чтобы передать услуги, нужно право на чтение каталога.

## Описание полей

Список полей каждого объекта с признаками — можно ли передать поле при создании и изменении, фильтровать и сортировать по нему — возвращают методы `booking.<объект>.field.list` и `booking.<объект>.field.get`. Имя метода зависит от объекта — выберите его по таблице.

#|
|| **Объект** | **Методы** ||
|| Бронирование | [booking.booking.field.list](./booking/booking-booking-field-list-rest-v3.md), [booking.booking.field.get](./booking/booking-booking-field-get-rest-v3.md) ||
|| Клиент бронирования | [booking.booking.client.field.list](./booking/client/booking-booking-client-field-list-rest-v3.md), [booking.booking.client.field.get](./booking/client/booking-booking-client-field-get-rest-v3.md) ||
|| Связанный объект бронирования | [booking.booking.externaldata.field.list](./booking/external-data/booking-booking-externaldata-field-list-rest-v3.md), [booking.booking.externaldata.field.get](./booking/external-data/booking-booking-externaldata-field-get-rest-v3.md) ||
|| Ресурс | [booking.resource.field.list](./resource/booking-resource-field-list-rest-v3.md), [booking.resource.field.get](./resource/booking-resource-field-get-rest-v3.md) ||
|| Интервал графика ресурса | [booking.resource.slots.field.list](./resource/slots/booking-resource-slots-field-list-rest-v3.md), [booking.resource.slots.field.get](./resource/slots/booking-resource-slots-field-get-rest-v3.md) ||
|| Исключение в графике ресурса | [booking.resource.dateslots.field.list](./resource/slots/booking-resource-dateslots-field-list-rest-v3.md), [booking.resource.dateslots.field.get](./resource/slots/booking-resource-dateslots-field-get-rest-v3.md) ||
|| Тип ресурса | [booking.resourcetype.field.list](./resource/resource-type/booking-resourcetype-field-list-rest-v3.md), [booking.resourcetype.field.get](./resource/resource-type/booking-resourcetype-field-get-rest-v3.md) ||
|| Запись в листе ожидания | [booking.waitlist.field.list](./waitlist/booking-waitlist-field-list-rest-v3.md), [booking.waitlist.field.get](./waitlist/booking-waitlist-field-get-rest-v3.md) ||
|| Клиент записи в листе ожидания | [booking.waitlist.client.field.list](./waitlist/client/booking-waitlist-client-field-list-rest-v3.md), [booking.waitlist.client.field.get](./waitlist/client/booking-waitlist-client-field-get-rest-v3.md) ||
|| Связанный объект записи в листе ожидания | [booking.waitlist.externaldata.field.list](./waitlist/external-data/booking-waitlist-externaldata-field-list-rest-v3.md), [booking.waitlist.externaldata.field.get](./waitlist/external-data/booking-waitlist-externaldata-field-get-rest-v3.md) ||
|| Тип клиента | [booking.clienttype.field.list](./booking-clienttype-field-list-rest-v3.md), [booking.clienttype.field.get](./booking-clienttype-field-get-rest-v3.md) ||
|| Свободный интервал | [booking.availability.field.list](./booking-availability-field-list-rest-v3.md), [booking.availability.field.get](./booking-availability-field-get-rest-v3.md) ||
|#

## Особенности методов

### Прошлая версия

Методы `booking.v1.*` продолжают работать. Для новой интеграции используйте методы REST 3.0.

### REST 3.0

- Имя метода пишется в нижнем регистре: `booking.resourcetype.add`, а не `booking.resourceType.add`. На имя в другом регистре метод отвечает ошибкой «Метод не найден»
- Логические поля принимают `true` и `false`, а не `Y` и `N`. На строку метод отвечает ошибкой валидации
- Время бронирования передается в формате ISO 8601 со смещением и часовым поясом IANA, например `2027-01-13T10:00:00+03:00` и `Europe/Moscow`. Время без смещения метод не принимает
- Методы создания и изменения возвращают объект целиком или поля из `select`
- Новое в REST 3.0: поиск свободного времени [booking.availability.*](#rest-v3), исключения в графике [booking.resource.dateslots.*](./resource/slots/index.md#rest-v3), создание сделки [booking.booking.createdeal](./booking/booking-booking-createdeal-rest-v3.md). В [booking.booking.add](./booking/booking-booking-add-rest-v3.md) клиентов и сделку можно передать в том же вызове

## Ограничения раздела

### Прошлая версия

Методы `booking.*` могут вернуть системные ошибки REST и ошибки логики онлайн-записи. Перед обработкой ответа учитывайте типовые ситуации:

- ошибки авторизации и доступа возникают, если токен недействителен, у приложения или вебхука нет скоупа `booking` либо пользователю закрыт доступ к приложению
- ошибка `Booking tool is disabled. Please contact your administrator.` означает, что администратор отключил инструмент «Онлайн-запись»
- код `1018` при создании брони означает, что передан пустой массив ресурсов или ресурсов с такими ID не существует. При изменении брони в этих случаях приходят ошибки `Empty resource collection` и `1019`
- код `1060` означает, что в метод передан пустой недельный шаблон ресурса: ресурс без шаблона закрыт для записи, шаблон можно только заменить
- код `1026` означает, что время новой или измененной брони пересекается с существующими бронированиями и правила ресурса не разрешают такое пересечение

Системные ошибки авторизации, доступа и лимитов описаны в статье [Коды ошибок](../../error-codes.md). Остальные коды и причины приведены на страницах конкретных методов.

### REST 3.0

- Методы списков [booking.booking.list](./booking/booking-booking-list-rest-v3.md), [booking.resource.list](./resource/booking-resource-list-rest-v3.md), [booking.resourcetype.list](./resource/resource-type/booking-resourcetype-list-rest-v3.md) и [booking.waitlist.list](./waitlist/booking-waitlist-list-rest-v3.md) по умолчанию возвращают 50 записей и общее количество `total`. Чтобы не считать `total`, передайте `count: false`
- Методы списков клиентов, связанных объектов, графика и исключений возвращают список целиком и принимают только `select`
- Оператора `like` в фильтре нет. Ресурсы и типы ресурсов ищут по названию параметром `searchQuery`
- Методы изменения и удаления работают с одним объектом по `id`, параметр `filter` они не принимают

## Обзор методов и событий {#all-methods}

> Scope: [`booking`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

### Ресурс

#|
|| **Метод** | **Описание** ||
|| [booking.v1.resource.add](./resource/booking-v1-resource-add.md) | Добавляет новый ресурс ||
|| [booking.v1.resource.delete](./resource/booking-v1-resource-delete.md) | Удаляет ресурс ||
|| [booking.v1.resource.get](./resource/booking-v1-resource-get.md) | Получает ресурс ||
|| [booking.v1.resource.list](./resource/booking-v1-resource-list.md) | Получает список ресурсов ||
|| [booking.v1.resource.update](./resource/booking-v1-resource-update.md) | Обновляет ресурс ||
|#

#### Тип ресурса

#|
|| **Метод** | **Описание** ||
|| [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md) | Добавляет новый тип ресурса ||
|| [booking.v1.resourceType.delete](./resource/resource-type/booking-v1-resourcetype-delete.md) | Удаляет тип ресурса ||
|| [booking.v1.resourceType.get](./resource/resource-type/booking-v1-resourcetype-get.md) | Получает тип ресурса ||
|| [booking.v1.resourceType.list](./resource/resource-type/booking-v1-resourcetype-list.md) | Получает список типов ресурсов ||
|| [booking.v1.resourceType.update](./resource/resource-type/booking-v1-resourcetype-update.md) | Обновляет тип ресурса ||
|#

#### Временные слоты для ресурсов

#|
|| **Метод** | **Описание** ||
|| [booking.v1.resource.slots.list](./resource/slots/booking-v1-resource-slots-list.md) | Получает настройку слотов для ресурса ||
|| [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md) | Устанавливает слоты для ресурса ||
|| [booking.v1.resource.slots.unset](./resource/slots/booking-v1-resource-slots-unset.md) | Не удаляет слоты: для существующего ресурса возвращает ошибку `1060` ||
|| [booking.v1.resource.dateslots.list](./resource/slots/booking-v1-resource-dateslots-list.md) | Получает расписание ресурса на даты ||
|| [booking.v1.resource.dateslots.set](./resource/slots/booking-v1-resource-dateslots-set.md) | Устанавливает расписание ресурса на даты ||
|| [booking.v1.resource.dateslots.unset](./resource/slots/booking-v1-resource-dateslots-unset.md) | Удаляет расписание ресурса на даты ||
|#

### Лист ожидания

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md) | Добавляет в лист ожидания ||
|| [booking.v1.waitlist.createfrombooking](./waitlist/booking-v1-waitlist-createfrombooking.md) | Создает запись в листе ожидания из бронирования ||
|| [booking.v1.waitlist.delete](./waitlist/booking-v1-waitlist-delete.md) | Удаляет запись из листа ожидания ||
|| [booking.v1.waitlist.get](./waitlist/booking-v1-waitlist-get.md) | Получает запись из листа ожидания ||
|| [booking.v1.waitlist.list](./waitlist/booking-v1-waitlist-list.md) | Получает список записей из листа ожидания ||
|| [booking.v1.waitlist.update](./waitlist/booking-v1-waitlist-update.md) | Обновляет запись в листе ожидания ||
|#

#### Клиент в листе ожидания

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.client.list](./waitlist/client/booking-v1-waitlist-client-list.md) | Получает список клиентов записи в лист ожидания ||
|| [booking.v1.waitlist.client.set](./waitlist/client/booking-v1-waitlist-client-set.md) | Добавляет клиентов к записи в лист ожидания ||
|| [booking.v1.waitlist.client.unset](./waitlist/client/booking-v1-waitlist-client-unset.md) | Удаляет клиентов из записи в лист ожидания ||
|#

#### Связи листа ожидания с дополнительными объектами

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.externalData.list](./waitlist/external-data/booking-v1-waitlist-externaldata-list.md) | Получает связи записи в лист ожидания ||
|| [booking.v1.waitlist.externalData.set](./waitlist/external-data/booking-v1-waitlist-externaldata-set.md) | Устанавливает связи для записи в лист ожидания ||
|| [booking.v1.waitlist.externalData.unset](./waitlist/external-data/booking-v1-waitlist-externaldata-unset.md) | Удаляет связи для записи в лист ожидания ||
|#

### Бронирование

#|
|| **Метод** | **Описание** ||
|| [booking.v1.booking.add](./booking/booking-v1-booking-add.md) | Добавляет бронирование ||
|| [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md) | Создает сделку по бронированию ||
|| [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md) | Создает бронирование из листа ожидания ||
|| [booking.v1.booking.delete](./booking/booking-v1-booking-delete.md) | Удаляет бронирование ||
|| [booking.v1.booking.get](./booking/booking-v1-booking-get.md) | Получает информацию о бронировании ||
|| [booking.v1.booking.list](./booking/booking-v1-booking-list.md) | Получает список бронирований ||
|| [booking.v1.booking.update](./booking/booking-v1-booking-update.md) | Обновляет бронирование ||
|#

#### Клиент в бронировании

#|
|| **Метод** | **Описание** ||
|| [booking.v1.booking.client.list](./booking/client/booking-v1-booking-client-list.md) | Получает список клиентов бронирования ||
|| [booking.v1.booking.client.set](./booking/client/booking-v1-booking-client-set.md) | Добавляет клиентов к бронированию ||
|| [booking.v1.booking.client.unset](./booking/client/booking-v1-booking-client-unset.md) | Удаляет клиентов из бронирования ||
|#

#### Связи бронирования с дополнительными объектами

#|
|| **Метод** | **Описание** ||
|| [booking.v1.booking.externalData.list](./booking/external-data/booking-v1-booking-externaldata-list.md) | Получает связи бронирования ||
|| [booking.v1.booking.externalData.set](./booking/external-data/booking-v1-booking-externaldata-set.md) | Устанавливает связи для бронирования ||
|| [booking.v1.booking.externalData.unset](./booking/external-data/booking-v1-booking-externaldata-unset.md) | Удаляет связи для бронирования ||
|#

#### Свободное время

#|
|| **Метод** | **Описание** ||
|| [booking.v1.availability.slots](./booking-v1-availability-slots.md) | Находит свободное время для записи ||
|| [booking.v1.availability.dates](./booking-v1-availability-dates.md) | Находит даты со свободным временем ||
|#

#### Вспомогательные методы

#|
|| **Метод** | **Описание** ||
|| [booking.v1.clienttype.list](./booking-v1-clienttype-list.md) | Получает список типов клиентов ||
|#

### События

#|
|| **Событие** | **Вызывается** ||
|| [onBookingResourceTypeAdd](./resource/resource-type/events/on-booking-resource-type-add.md) | При создании типа ресурса вручную или методом [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md) ||
|| [onBookingResourceTypeUpdate](./resource/resource-type/events/on-booking-resource-type-update.md) | При обновлении типа ресурса вручную или методом [booking.v1.resourceType.update](./resource/resource-type/booking-v1-resourcetype-update.md) ||
|| [onBookingResourceTypeDelete](./resource/resource-type/events/on-booking-resource-type-delete.md) | При удалении типа ресурса методом [booking.v1.resourceType.delete](./resource/resource-type/booking-v1-resourcetype-delete.md) ||
|| [onBookingResourceAdd](./resource/events/on-booking-resource-add.md) | При создании ресурса вручную или методом [booking.v1.resource.add](./resource/booking-v1-resource-add.md) ||
|| [onBookingResourceUpdate](./resource/events/on-booking-resource-update.md) | При обновлении ресурса вручную или методами [booking.v1.resource.update](./resource/booking-v1-resource-update.md) и [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md) ||
|| [onBookingResourceDelete](./resource/events/on-booking-resource-delete.md) | При удалении ресурса вручную или методом [booking.v1.resource.delete](./resource/booking-v1-resource-delete.md) ||
|| [onBookingWaitListItemAdd](./waitlist/events/on-booking-waitlistitem-add.md) | При создании записи в листе ожидания вручную или методом [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md) ||
|| [onBookingWaitListItemUpdate](./waitlist/events/on-booking-waitlistitem-update.md) | При обновлении записи в листе ожидания вручную или методом [booking.v1.waitlist.update](./waitlist/booking-v1-waitlist-update.md) ||
|| [onBookingWaitListItemDelete](./waitlist/events/on-booking-waitlistitem-delete.md) | При удалении записи из листа ожидания вручную или методом [booking.v1.waitlist.delete](./waitlist/booking-v1-waitlist-delete.md) ||
|| [onBookingAdd](./booking/events/on-booking-add.md) | При создании бронирования вручную или методами [booking.v1.booking.add](./booking/booking-v1-booking-add.md), [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md) ||
|| [onBookingUpdate](./booking/events/on-booking-update.md) | При обновлении бронирования вручную или методом [booking.v1.booking.update](./booking/booking-v1-booking-update.md) ||
|| [onBookingDelete](./booking/events/on-booking-delete.md) | При удалении бронирования вручную или методом [booking.v1.booking.delete](./booking/booking-v1-booking-delete.md) ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../rest-v3.md). Методы ресурсов, бронирований и листа ожидания перечислены в разделах «Методы REST 3.0» обзоров:

- [Ресурсы](./resource/index.md#rest-v3)
- [Типы ресурсов](./resource/resource-type/index.md#rest-v3)
- [Слоты](./resource/slots/index.md#rest-v3)
- [Бронирование](./booking/index.md#rest-v3)
- [Клиент в бронировании](./booking/client/index.md#rest-v3)
- [Привязка объектов к бронированию](./booking/external-data/index.md#rest-v3)
- [Лист ожидания](./waitlist/index.md#rest-v3)
- [Клиент в листе ожидания](./waitlist/client/index.md#rest-v3)
- [Привязка объектов к записи в лист ожидания](./waitlist/external-data/index.md#rest-v3)

### Свободное время

#|
|| **Метод** | **Описание** ||
|| [booking.availability.slots](./booking-availability-slots-rest-v3.md) | Ищет свободное время за период до 7 дней ||
|| [booking.availability.dates](./booking-availability-dates-rest-v3.md) | Ищет даты со свободным временем за период до 62 дней ||
|| [booking.availability.field.list](./booking-availability-field-list-rest-v3.md) | Возвращает список полей свободного интервала ||
|| [booking.availability.field.get](./booking-availability-field-get-rest-v3.md) | Возвращает описание поля свободного интервала по имени ||
|#

### Вспомогательные методы

#|
|| **Метод** | **Описание** ||
|| [booking.clienttype.list](./booking-clienttype-list-rest-v3.md) | Возвращает справочник типов клиентов ||
|| [booking.clienttype.field.list](./booking-clienttype-field-list-rest-v3.md) | Возвращает список полей типа клиента ||
|| [booking.clienttype.field.get](./booking-clienttype-field-get-rest-v3.md) | Возвращает описание поля типа клиента по имени ||
|#
