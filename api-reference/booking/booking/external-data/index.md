# Привязка объектов к бронированию: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

К бронированию можно привязать дополнительные объекты. Это помогает синхронизировать продажи и использовать автоматизацию, например роботов в сделке.

> Быстрый переход: [все методы](#all-methods), [методы REST 3.0](#rest-v3)

## Как начать работу

1. Получите `ID` брони методом [booking.v1.booking.add](../booking-v1-booking-add.md) или [booking.v1.booking.list](../booking-v1-booking-list.md), в REST 3.0 — [booking.booking.add](../booking-booking-add-rest-v3.md) v 3.0 или [booking.booking.list](../booking-booking-list-rest-v3.md) v 3.0
2. Получите `ID` сделки методом [crm.deal.add](../../../crm/deals/crm-deal-add.md) или [crm.deal.list](../../../crm/deals/crm-deal-list.md)
3. Установите связь методом [booking.v1.booking.externalData.set](./booking-v1-booking-externaldata-set.md) или [booking.booking.externaldata.set](./booking-booking-externaldata-set-rest-v3.md) v 3.0. Передайте полный набор нужных связей: `ID` брони в `bookingId`, `ID` сделки в `value`, а также фиксированные значения `moduleId = crm` и `entityTypeId = DEAL`. В REST 3.0 связи передают в параметре `externalData`
4. Проверьте связь методом [booking.v1.booking.externalData.list](./booking-v1-booking-externaldata-list.md) или [booking.booking.externaldata.list](./booking-booking-externaldata-list-rest-v3.md) v 3.0
   
## Связь с другими объектами

**Бронирование.** Чтобы создать новую связь для бронирования, укажите `ID` брони в параметре `bookingId`. Получить `ID` можно методами [создания](../booking-v1-booking-add.md) или [фильтрации](../booking-v1-booking-list.md).

**Сделка.** Чтобы создать связь со сделкой, передайте `ID` сделки в параметр `value`. Получить `ID` можно методами [создания](../../../crm/deals/crm-deal-add.md) или [фильтрации](../../../crm/deals/crm-deal-list.md). Тип связанного объекта задают параметры `moduleId` и `entityTypeId`.

{% note warning "" %}

Метод `booking.v1.booking.externalData.set` заменяет весь текущий набор связей. Чтобы сохранить существующие связи, сначала получите их методом `booking.v1.booking.externalData.list` и передайте вместе с новыми.

{% endnote %}

## Обзор методов {#all-methods}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

#|
|| **Метод** | **Описание** ||
|| [booking.v1.booking.externalData.list](./booking-v1-booking-externaldata-list.md) | Получает все связи бронирования ||
|| [booking.v1.booking.externalData.set](./booking-v1-booking-externaldata-set.md) | Заменяет набор связей бронирования ||
|| [booking.v1.booking.externalData.unset](./booking-v1-booking-externaldata-unset.md) | Удаляет все связи бронирования ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [booking.booking.externaldata.set](./booking-booking-externaldata-set-rest-v3.md) | Заменяет связанные объекты бронирования ||
|| [booking.booking.externaldata.unset](./booking-booking-externaldata-unset-rest-v3.md) | Отвязывает все связанные объекты бронирования ||
|| [booking.booking.externaldata.list](./booking-booking-externaldata-list-rest-v3.md) | Возвращает связанные объекты бронирования ||
|| [booking.booking.externaldata.field.list](./booking-booking-externaldata-field-list-rest-v3.md) | Возвращает список полей связанного объекта бронирования ||
|| [booking.booking.externaldata.field.get](./booking-booking-externaldata-field-get-rest-v3.md) | Возвращает описание поля связанного объекта бронирования по имени ||
|#
