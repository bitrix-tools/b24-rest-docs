# Клиент в листе ожидания: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Клиенты записи в листе ожидания — контакты и компании CRM. По ним менеджер связывается с клиентом, когда освободится время, а при создании брони из записи клиенты переходят в бронь.

> Быстрый переход: [все методы](#all-methods), [методы REST 3.0](#rest-v3)
>
> Пользовательская документация: [Онлайн-запись: как внести клиента в лист ожидания](https://helpdesk.bitrix24.ru/open/24846212/)

## Как начать работу

1. Создайте запись в листе ожидания методом [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) или найдите существующую методом [booking.v1.waitlist.list](../booking-v1-waitlist-list.md), в REST 3.0 — [booking.waitlist.add](../booking-waitlist-add-rest-v3.md) v 3.0 или [booking.waitlist.list](../booking-waitlist-list-rest-v3.md) v 3.0
2. Найдите клиентов в CRM методом [crm.item.list](../../../crm/universal/crm-item-list.md). Если клиент новый, создайте его методом [crm.item.add](../../../crm/universal/crm-item-add.md)
3. Передайте `waitListId` и массив `clients` в метод [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md) или [booking.waitlist.client.set](./booking-waitlist-client-set-rest-v3.md) v 3.0
4. Проверьте привязки методом [booking.v1.waitlist.client.list](./booking-v1-waitlist-client-list.md) или [booking.waitlist.client.list](./booking-waitlist-client-list-rest-v3.md) v 3.0

## Связь с другими объектами

**Лист ожидания.** Идентификатор записи передается в параметре `waitListId` всех методов группы. Получить его можно методами [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) и [booking.v1.waitlist.list](../booking-v1-waitlist-list.md).

**Контакт и компания.** Каждый клиент в массиве `clients` — объект с `id` и типом `type`. Для контакта передайте `type: {"module": "crm", "code": "CONTACT"}`, для компании — `type: {"module": "crm", "code": "COMPANY"}`. Идентификаторы возвращает метод [crm.item.list](../../../crm/universal/crm-item-list.md) с `entityTypeId = 3` для контактов и `entityTypeId = 4` для компаний.

**Сделка.** Если к записи привязана [сделка](../external-data/index.md), а список клиентов пуст, методы [booking.v1.waitlist.client.unset](./booking-v1-waitlist-client-unset.md) и [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md#empty-clients) с `clients: []` привяжут к записи контакт и компанию этой сделки.

**Бронь.** При переносе брони в лист ожидания методом [booking.v1.waitlist.createfrombooking](../booking-v1-waitlist-createfrombooking.md) ее клиенты переходят в новую запись.

## Ограничения и особенности

- Метод [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md) заменяет весь список клиентов. Чтобы добавить клиента и сохранить текущих, получите список методом [booking.v1.waitlist.client.list](./booking-v1-waitlist-client-list.md) и передайте его вместе с новым клиентом
- Коды `CONTACT` и `COMPANY` передаются в верхнем регистре, на `contact` метод вернет ошибку `1025`
- Удаление привязок не удаляет контакты и компании из CRM

## Обзор методов {#all-methods}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md) | Заменяет список клиентов записи ||
|| [booking.v1.waitlist.client.list](./booking-v1-waitlist-client-list.md) | Возвращает клиентов записи ||
|| [booking.v1.waitlist.client.unset](./booking-v1-waitlist-client-unset.md) | Удаляет все привязки клиентов к записи ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [booking.waitlist.client.set](./booking-waitlist-client-set-rest-v3.md) | Заменяет клиентов записи ||
|| [booking.waitlist.client.list](./booking-waitlist-client-list-rest-v3.md) | Возвращает клиентов записи ||
|| [booking.waitlist.client.unset](./booking-waitlist-client-unset-rest-v3.md) | Отвязывает всех клиентов записи ||
|| [booking.waitlist.client.field.list](./booking-waitlist-client-field-list-rest-v3.md) | Возвращает список полей клиента записи в листе ожидания ||
|| [booking.waitlist.client.field.get](./booking-waitlist-client-field-get-rest-v3.md) | Возвращает описание поля клиента записи в листе ожидания по имени ||
|#
