# Физическое или юридическое лицо для типа плательщика в Интернет-магазине: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Название [типа плательщика](../person-type/index.md) может быть любым, поэтому по нему не понять, кто платит — человек или компания. Кто платит, задает соответствие типа плательщика физическому или юридическому лицу. В REST API это объект `businessValuePersonDomain`, его поля описаны в типе [sale_business_value_person_domain](../data-types.md#sale_business_value_person_domain). Каждому типу плательщика можно задать одно соответствие. Его значение называют доменом:

- `I` — физическое лицо
- `E` — юридическое лицо

Домен нужен для выгрузки заказов в 1С и для настроек бизнес-смыслов. Бизнес-смыслы сопоставляют данные заказа с полями, которые нужны платежным системам и кассам. Тип плательщика без соответствия в настройках бизнес-смыслов не участвует.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как покупателю оформить заказ в интернет-магазине](https://helpdesk.bitrix24.ru/open/8238203/)

## Связь с типами плательщиков

**Типы плательщиков.** Соответствие задают для типа плательщика: его идентификатор передают в поле `personTypeId`. Идентификаторы типов плательщиков вернет метод [sale.persontype.list](../person-type/sale-person-type-list.md). Например, типу плательщика с кодом `CRM_CONTACT` соответствует `I`, а типу с кодом `CRM_COMPANY` — `E`. Код типа приходит в поле `code` ответа `sale.persontype.list`.

**Записи без типа плательщика.** Метод [sale.businessValuePersonDomain.list](./sale-business-value-person-domain-list.md) может вернуть соответствия для `personTypeId`, которых нет в ответе `sale.persontype.list`. Сверяйте идентификаторы, прежде чем использовать соответствие.

## Как начать работу

1. Получите список типов плательщиков методом [sale.persontype.list](../person-type/sale-person-type-list.md)
2. Проверьте, какие поля нужны для соответствия, методом [sale.businessValuePersonDomain.getFields](./sale-business-value-person-domain-get-fields.md)
3. Проверьте, задано ли соответствие типу плательщика, методом [sale.businessValuePersonDomain.list](./sale-business-value-person-domain-list.md)
4. Создайте соответствие методом [sale.businessValuePersonDomain.add](./sale-business-value-person-domain-add.md): `I` для физического лица или `E` для юридического лица
5. Чтобы сменить домен, удалите соответствие методом [sale.businessValuePersonDomain.deleteByFilter](./sale-business-value-person-domain-delete-by-filter.md) и создайте заново: метода изменения нет

## Обзор методов {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять методы: `list` и `getFields` — пользователь с доступом к Интернет-магазину, `add` и `deleteByFilter` — администратор

#|
|| **Метод** | **Описание** ||
|| [sale.businessValuePersonDomain.add](./sale-business-value-person-domain-add.md) | Добавляет соответствие физическому или юридическому лицу ||
|| [sale.businessValuePersonDomain.list](./sale-business-value-person-domain-list.md) | Возвращает список соответствий физическому или юридическому лицу ||
|| [sale.businessValuePersonDomain.deleteByFilter](./sale-business-value-person-domain-delete-by-filter.md) | Удаляет соответствие физическому или юридическому лицу ||
|| [sale.businessValuePersonDomain.getFields](./sale-business-value-person-domain-get-fields.md) | Возвращает поля соответствия физическому или юридическому лицу ||
|#
