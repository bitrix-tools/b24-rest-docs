# Оплаты в универсальных объектах CRM: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Методы `crm.item.payment.*` работают с оплатами, привязанными к универсальным объектам CRM. Например, можно создать оплату для сделки, отметить поступление средств или сформировать ссылку для оплаты клиентом.

Это нужно, чтобы синхронизировать статус и параметры оплаты в CRM с внешними платежными системами. Битрикс24 хранит данные об оплате отдельно от основных полей объекта, но связывает их через идентификаторы.

> Быстрый переход: [все методы](#all-methods)

## Связь оплат с другими объектами

**Объект CRM.** Для создания и получения списка оплат используйте пару параметров `entityTypeId` и `entityId`. Первый указывает на [тип объекта CRM](../../data-types.md#object_type), второй — на конкретный элемент этого типа.

Оплаты поддерживают не все объекты CRM.

#|
|| **Объект CRM** | **`entityTypeId`** ||
|| Сделка | `2` ||
|| Счет | `31` ||
|#

Для остальных объектов, например для лида или смарт-процесса, метод [crm.item.payment.add](./crm-item-payment-add.md) вернет ошибку с кодом `0` и текстом `Для данной сущности функционал создания оплат недоступен`, а [crm.item.payment.list](./crm-item-payment-list.md) — пустой массив.

**Платежные системы.** В данных оплаты возвращаются `paySystemId` и `paySystemName`. Получить доступные платежные системы можно методом [sale.paysystem.list](../../../pay-system/sale-pay-system-list.md).

**Товарные позиции оплаты.** Каждая оплата может содержать набор товарных позиций. Составом оплаты управляет группа методов [crm.item.payment.product.*](./products-in-payment/index.md).

**Позиции доставки.** Оплата может быть связана с позициями доставки. С ними работает группа методов [crm.item.payment.delivery.*](./delivery-in-payment/index.md).

## Как работать с оплатами в CRM

1. Определите тип объекта CRM `entityTypeId` и его идентификатор `entityId`.
2. Создайте оплату методом [crm.item.payment.add](./crm-item-payment-add.md).
3. При необходимости добавьте в оплату товары группой методов [crm.item.payment.product.*](./products-in-payment/index.md) или услуги доставки группой методов [crm.item.payment.delivery.*](./delivery-in-payment/index.md).
4. Получите список оплат объекта методом [crm.item.payment.list](./crm-item-payment-list.md) и выберите нужную оплату по `id`.
5. Получите детали конкретной оплаты методом [crm.item.payment.get](./crm-item-payment-get.md) и при необходимости обновите данные методом [crm.item.payment.update](./crm-item-payment-update.md).
6. Измените статус оплаты методами [crm.item.payment.pay](./crm-item-payment-pay.md) или [crm.item.payment.unpay](./crm-item-payment-unpay.md).
7. Если нужна ссылка для оплаты клиентом, используйте [salescenter.payment.getPublicUrl](./salescenter-payment-get-public-url.md).
8. Если оплата не нужна, удалите ее методом [crm.item.payment.delete](./crm-item-payment-delete.md).

## Ограничения и особенности

- Пару `entityTypeId` и `entityId` принимают только методы [crm.item.payment.add](./crm-item-payment-add.md) и [crm.item.payment.list](./crm-item-payment-list.md). Остальные методы работают с оплатой по ее `id`, а методы позиций — по `paymentId` или `id` позиции
- Новая оплата создается с суммой `0`. Сумма пересчитывается автоматически, когда в оплату добавляют или из нее удаляют товары и доставку
- В оплаченной оплате нельзя менять товары и доставку: методы [crm.item.payment.product.*](./products-in-payment/index.md) и [crm.item.payment.delivery.*](./delivery-in-payment/index.md) вернут ошибку `ACCESS_DENIED`. Удалить оплаченную оплату тоже нельзя. Сначала снимите отметку об оплате методом [crm.item.payment.unpay](./crm-item-payment-unpay.md)
- Метод [crm.item.payment.unpay](./crm-item-payment-unpay.md) не очищает поля `datePaid` и `empPaidId`: в них остаются данные последнего проведения
- Списочные методы возвращают все записи одним ответом и не поддерживают параметр `start`. Параметры `filter` и `order` принимают поля из ответа метода. Исключение — [crm.item.payment.delivery.list](./delivery-in-payment/crm-item-payment-delivery-list.md): документ доставки в фильтре задают полем `entityId`, а не `deliveryId`
- Многие ошибки методы возвращают с кодом `0`. Причину определяйте по тексту в `error_description`
- Метод [salescenter.payment.getPublicUrl](./salescenter-payment-get-public-url.md) требует scope `salescenter`

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md), [`salescenter`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: в зависимости от метода

### Основные методы оплаты

#|
|| **Метод** | **Описание** ||
|| [crm.item.payment.add](./crm-item-payment-add.md) | Создает оплату для объекта CRM ||
|| [crm.item.payment.update](./crm-item-payment-update.md) | Изменяет набор полей оплаты ||
|| [crm.item.payment.get](./crm-item-payment-get.md) | Возвращает краткую информацию об оплате ||
|| [crm.item.payment.list](./crm-item-payment-list.md) | Возвращает список оплат конкретного объекта CRM ||
|| [crm.item.payment.delete](./crm-item-payment-delete.md) | Удаляет оплату ||
|| [crm.item.payment.pay](./crm-item-payment-pay.md) | Изменяет статус оплаты на «Оплачено» ||
|| [crm.item.payment.unpay](./crm-item-payment-unpay.md) | Изменяет статус оплаты на «Не оплачено» ||
|#

### Публичная ссылка на оплату

#|
|| **Метод** | **Описание** ||
|| [salescenter.payment.getPublicUrl](./salescenter-payment-get-public-url.md) | Генерирует публичную ссылку на оплату ||
|#

### Товарные позиции в составе оплаты

#|
|| **Метод** | **Описание** ||
|| [crm.item.payment.product.add](./products-in-payment/crm-item-payment-product-add.md) | Добавляет товарную позицию в оплату ||
|| [crm.item.payment.product.list](./products-in-payment/crm-item-payment-product-list.md) | Возвращает список товарных позиций в оплате ||
|| [crm.item.payment.product.delete](./products-in-payment/crm-item-payment-product-delete.md) | Удаляет товарную позицию из оплаты ||
|| [crm.item.payment.product.setQuantity](./products-in-payment/crm-item-payment-product-set-quantity.md) | Изменяет количество товара в товарной позиции оплаты ||
|#

### Доставки в оплатах

#|
|| **Метод** | **Описание** ||
|| [crm.item.payment.delivery.add](./delivery-in-payment/crm-item-payment-delivery-add.md) | Добавляет позицию доставки в оплату ||
|| [crm.item.payment.delivery.list](./delivery-in-payment/crm-item-payment-delivery-list.md) | Возвращает список позиций доставки по конкретной оплате ||
|| [crm.item.payment.delivery.delete](./delivery-in-payment/crm-item-payment-delivery-delete.md) | Удаляет позицию доставки из оплаты ||
|| [crm.item.payment.delivery.setDelivery](./delivery-in-payment/crm-item-payment-delivery-set-delivery.md) | Перепривязывает позицию доставки к другому документу доставки ||
|#

## Продолжите изучение

- [{#T}](../invoice.md)
- [{#T}](../delivery/index.md)
- [{#T}](../product-rows/index.md)
