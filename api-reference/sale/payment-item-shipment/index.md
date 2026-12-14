# Привязка оплат к отгрузкам в Интернет-магазине: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Заказ может включать несколько оплат и несколько отгрузок. Привязка показывает, к какой отгрузке относится оплата: она хранит идентификатор оплаты `paymentId`, идентификатор отгрузки `shipmentId` и внешний идентификатор `xmlId`. Суммы и количества в привязке нет — она фиксирует только связь.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как принять оплату по ссылке и оформить доставку в карточке сделки](https://helpdesk.bitrix24.ru/open/28102982/)

## Как начать работу

1. Получите идентификатор заказа методом [sale.order.list](../order/sale-order-list.md).
2. Получите оплаты заказа методом [sale.payment.list](../payment/sale-payment-list.md) и отгрузки методом [sale.shipment.list](../shipment/sale-shipment-list.md) — в обоих методах отфильтруйте по `orderId`.
3. Проверьте, какие привязки уже есть, методом [sale.paymentitemshipment.list](./sale-payment-item-shipment-list.md) с фильтром по `paymentId`.
4. Создайте недостающую привязку методом [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md): передайте `paymentId` и `shipmentId`. Чтобы связать оплату с несколькими отгрузками, вызовите метод для каждой отгрузки отдельно.
5. Идентификатор привязки `id` из ответа методов добавления или списка передавайте в методы [sale.paymentitemshipment.get](./sale-payment-item-shipment-get.md), [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md) и [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md).

## Связь с другими объектами

Привязка соединяет оплату и отгрузку одного заказа. Поля объекта привязки описаны в справочнике [sale_payment_item_shipment](../data-types.md#sale_payment_item_shipment).

**Заказ.** Оплата из `paymentId` и отгрузка из `shipmentId` должны принадлежать одному заказу. Если оплата относится к другому заказу, метод [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md) вернет ошибку. При удалении заказа методом [sale.order.delete](../order/sale-order-delete.md) его привязки удаляются автоматически.

**Оплата.** Одна оплата может относиться к нескольким отгрузкам, а одна отгрузка — к нескольким оплатам. Пара «оплата + отгрузка» уникальна: повторная привязка методом [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md) вернет ошибку. Если у новой оплаты нет своих привязок, метод [sale.payment.add](../payment/sale-payment-add.md) сам привязывает ее ко всем несистемным отгрузкам заказа, которые уже есть. При удалении оплаты методом [sale.payment.delete](../payment/sale-payment-delete.md) ее привязки удаляются.

**Отгрузка.** Отгрузку, добавленную методом [sale.shipment.add](../shipment/sale-shipment-add.md) после оплаты, привяжите методом [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md). При удалении отгрузки методом [sale.shipment.delete](../shipment/sale-shipment-delete.md) привязки к ней остаются, их нужно удалить методом [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md).

**Элементы корзины.** Какие товары входят в оплату, показывают привязки элементов корзины к оплатам — методы [sale.paymentitembasket.*](../payment-item-basket/index.md).

## Ограничения и особенности

- Оплату и отгрузку в привязке не изменить: удалите привязку методом [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md) и создайте новую методом [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md)

## Обзор методов {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять методы: получать привязки и описание полей — пользователь с доступом к Интернет-магазину, добавлять, изменять и удалять привязки — пользователь с правом изменять данные Интернет-магазина

#|
|| **Метод** | **Описание** ||
|| [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md) | Добавляет привязку оплаты к отгрузке ||
|| [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md) | Изменяет внешний идентификатор привязки оплаты к отгрузке ||
|| [sale.paymentitemshipment.get](./sale-payment-item-shipment-get.md) | Возвращает привязку оплаты к отгрузке по идентификатору ||
|| [sale.paymentitemshipment.list](./sale-payment-item-shipment-list.md) | Возвращает список привязок оплат к отгрузкам по фильтру ||
|| [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md) | Удаляет привязку оплаты к отгрузке ||
|| [sale.paymentitemshipment.getfields](./sale-payment-item-shipment-get-fields.md) | Возвращает описание полей привязки оплаты к отгрузке ||
|#
