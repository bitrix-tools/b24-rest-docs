# Слоты: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Слоты — это промежутки времени, в которые можно забронировать ресурс.

У ресурса есть недельный график — рабочие интервалы по дням недели в минутах от начала суток. Сокращенные дни и выходные задают исключениями на даты: они действуют поверх недельного графика.

Свободное время ищут методы [booking.availability.*](../../index.md#rest-v3): они учитывают график, исключения и созданные бронирования. Метод [booking.availability.slots](../../booking-availability-slots-rest-v3.md) возвращает свободные интервалы за период до 7 дней, [booking.availability.dates](../../booking-availability-dates-rest-v3.md) — даты со свободным временем за период до 62 дней.

> Быстрый переход: [все методы](#all-methods), [методы REST 3.0](#rest-v3)
>
> Пользовательская документация: [Онлайн-запись: как создать новый ресурс](https://helpdesk.bitrix24.ru/open/23661822/)

## Как начать работу

1. Получите `id` ресурса методом [booking.v1.resource.list](../booking-v1-resource-list.md) или [booking.resource.list](../booking-resource-list-rest-v3.md) v 3.0
2. Установите слоты методом [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md) или [booking.resource.slots.set](./booking-resource-slots-set-rest-v3.md) v 3.0
3. Проверьте настройку методом [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md) или [booking.resource.slots.list](./booking-resource-slots-list-rest-v3.md) v 3.0
4. Задайте расписание на отдельные даты методом [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md) или [booking.resource.dateslots.set](./booking-resource-dateslots-set-rest-v3.md) v 3.0, если в отдельные дни ресурс работает по другим часам или закрыт

## Связь слотов с другими объектами

**Ресурс.** Чтобы задать промежутки времени для бронирования, укажите `id` ресурса в параметре `resourceId` метода [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md). Слоты хранятся в самом ресурсе, поэтому их изменение вызывает событие [onBookingResourceUpdate](../events/on-booking-resource-update.md).

**Бронирование.** Слоты задают доступное время в интерфейсе Битрикс24 и в CRM-форме записи. Метод [booking.v1.booking.add](../../booking/booking-v1-booking-add.md) время по слотам не проверяет — бронь можно создать и вне слота.

## Особенности слотов

У слота четыре обязательные настройки: период доступности `from` и `to`, часовой пояс `timezone` и дни недели `weekDays`. Поля `from` и `to` принимают и возвращают значение в минутах, отсчет идет в указанном часовом поясе. Длительность записи задает поле ресурса `slotSize`, его меняет метод [booking.v1.resource.update](../booking-v1-resource-update.md).

Отсчитывайте время от начала суток 0:00. Для перевода часов в минуты используйте формулу `часы × 60 = минуты`. Например, 14:00 = 14 × 60 = 840 минут.

- `from: 540` — время для бронирования доступно с 9:00
- `to: 1080` — время для бронирования доступно до 18:00

Слоты повторяются еженедельно в те дни недели, которые перечислены в поле `weekDays`, — это недельный шаблон ресурса. Новый ресурс получает шаблон по расписанию компании.

Метод [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md) заменяет весь шаблон целиком, а не добавляет новый слот к существующим. Оставить ресурс без шаблона нельзя: пустой массив `slots` и метод [booking.v1.resource.slots.unset](./booking-v1-resource-slots-unset.md) возвращают ошибку `1060`.

## Расписание на отдельные даты

Если в какой-то день ресурс работает по-другому — сокращенный день, выходной, праздник, — задайте расписание на эту дату методом [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md). Расписание на дату заменяет недельный шаблон. Пустой массив слотов закрывает день. Получить такие даты можно методом [booking.v1.resource.dateslots.list](./booking-v1-resource-dateslots-list.md), вернуть дате недельный шаблон — методом [booking.v1.resource.dateslots.unset](./booking-v1-resource-dateslots-unset.md).

Свободное время с учетом шаблона, расписания на даты и записей возвращает метод [booking.v1.availability.slots](../../booking-v1-availability-slots.md).

## Обзор методов {#all-methods}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

#|
|| **Метод** | **Описание** ||
|| [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md) | Устанавливает слоты для ресурса ||
|| [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md) | Получает настройку слотов для ресурса ||
|| [booking.v1.resource.slots.unset](./booking-v1-resource-slots-unset.md) | Не удаляет слоты: для существующего ресурса возвращает ошибку `1060` ||
|| [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md) | Устанавливает расписание ресурса на даты ||
|| [booking.v1.resource.dateslots.list](./booking-v1-resource-dateslots-list.md) | Получает расписание ресурса на даты ||
|| [booking.v1.resource.dateslots.unset](./booking-v1-resource-dateslots-unset.md) | Удаляет расписание ресурса на даты ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [booking.resource.slots.list](./booking-resource-slots-list-rest-v3.md) | Возвращает недельный график ресурса ||
|| [booking.resource.slots.set](./booking-resource-slots-set-rest-v3.md) | Заменяет недельный график ресурса ||
|| [booking.resource.slots.unset](./booking-resource-slots-unset-rest-v3.md) | Отвечает ошибкой `1060`: удалить недельный график нельзя ||
|| [booking.resource.dateslots.list](./booking-resource-dateslots-list-rest-v3.md) | Возвращает исключения в графике за период ||
|| [booking.resource.dateslots.set](./booking-resource-dateslots-set-rest-v3.md) | Задает график на отдельные даты ||
|| [booking.resource.dateslots.unset](./booking-resource-dateslots-unset-rest-v3.md) | Удаляет исключения на выбранные даты ||
|| [booking.resource.slots.field.list](./booking-resource-slots-field-list-rest-v3.md) | Возвращает список полей интервала графика ресурса ||
|| [booking.resource.slots.field.get](./booking-resource-slots-field-get-rest-v3.md) | Возвращает описание поля интервала графика ресурса по имени ||
|| [booking.resource.dateslots.field.list](./booking-resource-dateslots-field-list-rest-v3.md) | Возвращает список полей исключения в графике ресурса ||
|| [booking.resource.dateslots.field.get](./booking-resource-dateslots-field-get-rest-v3.md) | Возвращает описание поля исключения в графике ресурса по имени ||
|#
