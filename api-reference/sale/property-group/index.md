# Группы свойств в Интернет-магазине: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Группа свойств — блок полей в форме оформления заказа, например «Личные данные», «Данные для доставки», «Данные компании» или «Контактная информация». В группу входят свойства заказа и свойства отгрузки, которые покупатель заполняет при оформлении.

Каждая группа относится к одному типу плательщика, например физическому или юридическому лицу. Группа задается набором полей, их типы описаны в объекте [sale_order_property_group](../data-types.md#sale_order_property_group):

- `id` — идентификатор группы, назначается автоматически
- `personTypeId` — идентификатор типа плательщика, задается при создании
- `name` — название группы, которое видит покупатель
- `sort` — порядок вывода группы среди групп типа плательщика, по умолчанию `100`

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как покупателю оформить заказ в интернет-магазине](https://helpdesk.bitrix24.ru/open/28841930/)

## Как начать работу с группами свойств

1. Получите `id` типа плательщика методом [sale.persontype.list](../person-type/sale-person-type-list.md).
2. Проверьте, какие группы уже есть у этого типа плательщика, методом [sale.propertygroup.list](./sale-property-group-list.md) с фильтром по `personTypeId`.
3. Если нужной группы нет, создайте ее методом [sale.propertygroup.add](./sale-property-group-add.md) и сохраните `id` из ответа.
4. Создайте свойства заказа методом [sale.property.add](../property/sale-property-add.md) или свойства отгрузки методом [sale.shipmentproperty.add](../shipment-property/sale-shipment-property-add.md) и передайте `id` группы в поле `propsGroupId`.
5. Чтобы переименовать группу или изменить ее место в форме, вызовите [sale.propertygroup.update](./sale-property-group-update.md).

## Связь с другими объектами

Группы свойств связаны с типами плательщиков, свойствами заказа и свойствами отгрузки.

**Тип плательщика.** Группа принадлежит типу плательщика через поле `personTypeId`. Значение задается в [sale.propertygroup.add](./sale-property-group-add.md), получить его можно методом [sale.persontype.list](../person-type/sale-person-type-list.md). Тип плательщика группы изменить нельзя: для другого типа плательщика создайте новую группу.

**Свойства заказа.** Свойство попадает в группу через поле `propsGroupId` при создании методом [sale.property.add](../property/sale-property-add.md). Тип плательщика свойства и группы должен совпадать. Перепривязать свойство к другой группе методом [sale.property.update](../property/sale-property-update.md) нельзя. Найти свойства группы можно методом [sale.property.list](../property/sale-property-list.md) с фильтром по `propsGroupId`.

**Свойства отгрузки.** Свойства отгрузки используют те же группы через поле `propsGroupId` и создаются методом [sale.shipmentproperty.add](../shipment-property/sale-shipment-property-add.md). Найти свойства отгрузки группы можно методом [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md) с фильтром по `propsGroupId`. Например, в заказе три книги, которые нужно отправить по разным адресам: адрес для каждой отправки хранится в свойстве отгрузки.

## Ограничения и особенности

- Имена полей передавайте в camelCase: `personTypeId`, `name`, `sort`. Поля в верхнем регистре не распознаются
- Удаление группы затрагивает ее свойства: подробнее на странице [sale.propertygroup.delete](./sale-property-group-delete.md)
- Метод [sale.propertygroup.update](./sale-property-group-update.md) требует `personTypeId` и `name` в каждом вызове, даже если меняется только `sort`
- Метод [sale.propertygroup.list](./sale-property-group-list.md) возвращает по 50 записей, следующую страницу задает параметр `start`

## Обзор методов {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять методы: получать группы и описание полей — пользователь с доступом к Интернет-магазину, создавать, изменять и удалять группы — пользователь с правом изменять данные Интернет-магазина

#|
|| **Метод** | **Описание** ||
|| [sale.propertygroup.add](./sale-property-group-add.md) | Создает группу свойств ||
|| [sale.propertygroup.update](./sale-property-group-update.md) | Обновляет поля группы свойств ||
|| [sale.propertygroup.get](./sale-property-group-get.md) | Возвращает значения всех полей группы свойств ||
|| [sale.propertygroup.list](./sale-property-group-list.md) | Возвращает список групп свойств ||
|| [sale.propertygroup.delete](./sale-property-group-delete.md) | Удаляет группу свойств ||
|| [sale.propertygroup.getFields](./sale-property-group-get-fields.md) | Возвращает доступные поля групп свойств ||
|#
