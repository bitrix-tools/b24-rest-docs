# Привязка объектов к записи в лист ожидания: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

К записи в листе ожидания можно привязать дополнительные объекты. Это помогает синхронизировать продажи и использовать автоматизацию, например роботов в сделке.

> Быстрый переход: [все методы](#all-methods), [методы REST 3.0](#rest-v3)

## Как начать работу

1. Создайте или найдите запись в листе ожидания методами [booking.v1.waitlist.*](../index.md) или [booking.waitlist.*](../index.md#rest-v3) v 3.0
2. Получите `ID` сделки CRM
3. Установите связь методом [booking.v1.waitlist.externalData.set](./booking-v1-waitlist-externaldata-set.md) или [booking.waitlist.externaldata.set](./booking-waitlist-externaldata-set-rest-v3.md) v 3.0
4. Проверьте связи методом [booking.v1.waitlist.externalData.list](./booking-v1-waitlist-externaldata-list.md) или [booking.waitlist.externaldata.list](./booking-waitlist-externaldata-list-rest-v3.md) v 3.0

## Связь с другими объектами

**Лист ожидания.** Чтобы создать новую связь для записи в листе ожидания, укажите `ID` записи в параметре `waitListId`. Получить `ID` можно методами [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) или [booking.v1.waitlist.list](../booking-v1-waitlist-list.md).

{% note info "" %}

Сейчас к записи в листе ожидания можно привязать только сделки CRM. Другие модули и типы объектов пока не поддерживаются.

{% endnote %}

**Сделка.** Чтобы создать связь со сделкой, передайте `ID` сделки в параметр `value`. Получить `ID` можно методами [создания](../../../crm/deals/crm-deal-add.md) или [фильтрации](../../../crm/deals/crm-deal-list.md). Используйте фиксированные значения для параметров `moduleId = crm` и `entityTypeId = DEAL`.

## Обзор методов {#all-methods}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

#|
|| **Метод** | **Описание** ||
|| [booking.v1.waitlist.externalData.set](./booking-v1-waitlist-externaldata-set.md) | Устанавливает связи для записи в листе ожидания ||
|| [booking.v1.waitlist.externalData.list](./booking-v1-waitlist-externaldata-list.md) | Получает связи для записи в листе ожидания ||
|| [booking.v1.waitlist.externalData.unset](./booking-v1-waitlist-externaldata-unset.md) | Удаляет связи для записи в листе ожидания ||
|#

## Методы REST 3.0 {#rest-v3}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: любой пользователь

Методы вызываются по адресу с `/rest/api/`. Особенности вызова и формат ответа описаны в [обзоре REST 3.0](../../../rest-v3.md).

#|
|| **Метод** | **Описание** ||
|| [booking.waitlist.externaldata.list](./booking-waitlist-externaldata-list-rest-v3.md) | Возвращает связанные объекты записи ||
|| [booking.waitlist.externaldata.set](./booking-waitlist-externaldata-set-rest-v3.md) | Заменяет связанные объекты записи ||
|| [booking.waitlist.externaldata.unset](./booking-waitlist-externaldata-unset-rest-v3.md) | Отвязывает все связанные объекты записи ||
|| [booking.waitlist.externaldata.field.list](./booking-waitlist-externaldata-field-list-rest-v3.md) | Возвращает список полей связанного объекта записи в листе ожидания ||
|| [booking.waitlist.externaldata.field.get](./booking-waitlist-externaldata-field-get-rest-v3.md) | Возвращает описание поля связанного объекта записи в листе ожидания по имени ||
|#
