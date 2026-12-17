# Значения свойств отгрузки в Интернет-магазине: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Значение свойства отгрузки — это данные конкретной отгрузки по одному [свойству отгрузки](../shipment-property/index.md): например, комментарий для курьера или этаж доставки. Свойство задает поле для всех отгрузок, а значение хранит то, что заполнено в одной отгрузке. Методы `sale.shipmentpropertyvalue.*` читают, задают, очищают и удаляют такие значения. Создать или перезаписать значение можно только методом [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md): отдельных методов `add` и `update` нет.

> Быстрый переход: [все методы](#all-methods)

## Связь с другими объектами

Значение связывает отгрузку и свойство отгрузки. Поля значения описаны в справочнике [sale_shipment_property_value](../data-types.md#sale_shipment_property_value).

**Отгрузка.** Значение принадлежит одной отгрузке — поле `shipmentId`. В метод [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md) идентификатор отгрузки передается в `fields.shipment.id`. Получить его можно методом [sale.shipment.list](../shipment/sale-shipment-list.md) с фильтром по `orderId`.

**Свойство отгрузки.** Значение относится к одному свойству — поле `shipmentPropsId`. Свойства создают и настраивают методы [sale.shipmentproperty.*](../shipment-property/index.md), список с идентификаторами возвращает [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md).

**Заказ.** Отгрузка входит в заказ. Значения свойств самого заказа — это другой объект, с ним работают методы [sale.propertyvalue.*](../property-value/index.md).

## Как начать работу

1. Получите идентификатор отгрузки методом [sale.shipment.list](../shipment/sale-shipment-list.md)
2. Получите текущие значения свойств отгрузки методом [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) с фильтром `{"@shipmentId": [4120]}`, где `4120` — идентификатор отгрузки. В ответе есть `shipmentPropsId` каждого свойства
3. Задайте новые значения методом [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md): передайте идентификатор отгрузки и пары `shipmentPropsId` + `value`
4. Проверьте одно значение по его `id` методом [sale.shipmentpropertyvalue.get](./sale-shipment-property-value-get.md)

## Формат значения

Формат `value` зависит от типа свойства отгрузки — поля `type` и `multiple` в ответе [sale.shipmentproperty.get](../shipment-property/sale-shipment-property-get.md). Что передавать для каждого типа, описано в таблице [Формат value](./sale-shipment-property-value-modify.md#value).

## Ограничения и особенности

Значения создаются автоматически при создании отгрузки — по одному на каждое свойство, подходящее отгрузке. Особенности изменения, удаления и постраничного обхода описаны на страницах [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md), [sale.shipmentpropertyvalue.delete](./sale-shipment-propertyvalue-delete.md) и [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md).

## Обзор методов {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять методы: получать значения и описание полей — пользователь с доступом к Интернет-магазину, изменять и удалять значения — пользователь с правом изменять данные Интернет-магазина

#|
|| **Метод** | **Описание** ||
|| [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md) | Обновляет значения свойств отгрузки ||
|| [sale.shipmentpropertyvalue.get](./sale-shipment-property-value-get.md) | Возвращает значение свойства отгрузки по идентификатору ||
|| [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) | Возвращает список значений свойств отгрузки ||
|| [sale.shipmentpropertyvalue.delete](./sale-shipment-propertyvalue-delete.md) | Удаляет значение свойства отгрузки ||
|| [sale.shipmentpropertyvalue.getFields](./sale-shipment-property-value-get-fields.md) | Возвращает описание полей значения свойства отгрузки ||
|#
