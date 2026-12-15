# Онлайн-запись: обзор методов и событий

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Онлайн-запись — это инструмент для автоматизации бронирования ресурсов: помещений, оборудования, услуг специалистов и так далее. Вы можете переносить клиентов между листом ожидания и бронированием, управлять загруженностью, синхронизировать ресурсы с внешними системами.

> Быстрый переход: [все методы и события](#all-methods)
> 
> Пользовательская документация: [Битрикс24 Онлайн-запись: начало работы](https://helpdesk.bitrix24.ru/open/23712054/)

У онлайн-записи есть три группы методов: ресурсы, лист ожидания, бронирование. Методы связаны между собой:

- ресурсы определяют, что можно забронировать
- лист ожидания обрабатывает перегрузку
- методы бронирования фиксируют занятость

{% note info "" %}

Для новой интеграции используйте методы [REST 3.0](./rest-v3/index.md): они работают с теми же ресурсами, бронированиями и листом ожидания. Методы `booking.v1.*` продолжают работать.

{% endnote %}

{% note info "" %}

В коробочных Битрикс24 методы можно использовать с [версии модуля](../../settings/cloud-and-on-premise/on-premise/versions.md) `booking 25.300.0`.

{% endnote %}

## Как начать работу

1. Создайте тип ресурса — [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md). Без типа ресурс создать нельзя: в методе создания ресурса параметр `typeId` обязательный.
2. Создайте ресурс — [booking.v1.resource.add](./resource/booking-v1-resource-add.md).
3. Настройте часы работы ресурса — недельный шаблон слотов — [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md), если они отличаются от расписания компании: новый ресурс уже работает по нему. Сокращенные дни и выходные задайте расписанием на даты — [booking.v1.resource.dateslots.set](./resource/slots/booking-v1-resource-dateslots-set.md).
4. Найдите свободное время — [booking.v1.availability.slots](./booking-v1-availability-slots.md), и создайте бронирование — [booking.v1.booking.add](./booking/booking-v1-booking-add.md). Если подходящего времени нет, добавьте запись в лист ожидания — [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md), а позже перенесите ее в бронь — [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md).
5. Привяжите к брони клиента — [booking.v1.booking.client.set](./booking/client/booking-v1-booking-client-set.md). Чтобы вести продажу в CRM, создайте сделку по брони — [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md), или привяжите существующую — [booking.v1.booking.externalData.set](./booking/external-data/booking-v1-booking-externaldata-set.md).
6. Подпишитесь на [события раздела](#all-methods), чтобы приложение узнавало о создании, изменении и удалении объектов.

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

## Ошибки и ограничения

Методы `booking.*` могут вернуть системные ошибки REST и ошибки логики онлайн-записи. Перед обработкой ответа учитывайте типовые ситуации:

- ошибки авторизации и доступа возникают, если токен недействителен, у приложения или вебхука нет скоупа `booking` либо пользователю закрыт доступ к приложению
- ошибка `Booking tool is disabled. Please contact your administrator.` означает, что администратор отключил инструмент «Онлайн-запись»
- код `1018` при создании брони означает, что передан пустой массив ресурсов или ресурсов с такими ID не существует. При изменении брони в этих случаях приходят ошибки `Empty resource collection` и `1019`
- код `1060` означает, что в метод передан пустой недельный шаблон ресурса: ресурс без шаблона закрыт для записи, шаблон можно только заменить
- код `1026` означает, что время новой или измененной брони пересекается с существующими бронированиями и правила ресурса не разрешают такое пересечение

Системные ошибки авторизации, доступа и лимитов описаны в статье [Коды ошибок](../../error-codes.md). Остальные коды и причины приведены на страницах конкретных методов.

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
