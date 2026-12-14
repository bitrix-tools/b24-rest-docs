# Свойства корзины в Интернет-магазине: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Свойства корзины, или свойства позиции корзины, — это характеристики конкретной [позиции](../basket-item/index.md) в заказе: размер, цвет, артикул. Например, покупатель заказал футболку, и приложение сохраняет у этой позиции свойство «Размер: M». Та же футболка в другом заказе может быть размера L.

Свойство позиции — отдельный объект, а не свойство товара в каталоге: оно относится только к одной позиции заказа. Его название и значение Битрикс24 хранит текстом, даже если скопировал их из характеристик вариации товара.

> Быстрый переход: [все методы](#all-methods)

## Связь свойств корзины с другими объектами

**Позиция корзины и заказ.** Каждое свойство принадлежит одной позиции, ее идентификатор передают в `basketId`. Позиция должна входить в заказ: у нее в ответе [sale.basketitem.list](../basket-item/sale-basket-item-list.md) заполнено поле `orderId`.

**Товары каталога.** Свойства товаров и вариаций в каталоге создают и настраивают методы [catalog.productProperty.*](../../catalog/product-property/index.md).

{% note tip "" %}

Работа со свойствами товаров в интерфейсе описана в статье [Как создать и настроить свойства товаров в CRM](https://helpdesk.bitrix24.ru/open/27632310/).

{% endnote %}

## Как устроено свойство

#|
|| **Поле** | **Что хранит** | **Пример** ||
|| `id` | Идентификатор свойства. Его возвращает метод [sale.basketproperties.add](./sale-basket-properties-add.md) | `17` ||
|| `basketId` | Идентификатор позиции корзины, к которой относится свойство | `6806` ||
|| `name` | Название свойства | `Размер` ||
|| `value` | Значение свойства | `M` ||
|| `code` | Символьный код. По нему свойства ищут методом [sale.basketproperties.list](./sale-basket-properties-list.md) | `MYAPP_SIZE` ||
|| `sort` | Число для сортировки свойств позиции. По умолчанию `100` | `10` ||
|| `xmlId` | Внешний код свойства. Если его не передать, Битрикс24 создаст код сам | `bx_6b1a627972130` ||
|#

Методы [sale.basketproperties.add](./sale-basket-properties-add.md), [sale.basketproperties.get](./sale-basket-properties-get.md) и [sale.basketproperties.update](./sale-basket-properties-update.md) возвращают объект `result.basketProperty` с этими полями. Типы полей описаны в объекте [sale_basket_item_property](../data-types.md#sale_basket_item_property). Тот же объект приходит в поле `properties` позиции корзины [sale_basket_item](../data-types.md#sale_basket_item).

## Как начать работу

1. Получите позиции заказа методом [sale.basketitem.list](../basket-item/sale-basket-item-list.md) с фильтром по `orderId` и сохраните `id` нужной позиции
2. Добавьте свойство методом [sale.basketproperties.add](./sale-basket-properties-add.md): передайте `basketId`, `name`, `value` и `code`
3. Проверьте свойства позиции методом [sale.basketproperties.list](./sale-basket-properties-list.md) с фильтром по `basketId`. Одно свойство по идентификатору возвращает метод [sale.basketproperties.get](./sale-basket-properties-get.md)
4. Измените свойство методом [sale.basketproperties.update](./sale-basket-properties-update.md)
5. Удалите ненужное свойство методом [sale.basketproperties.delete](./sale-basket-properties-delete.md)

## Что важно учитывать

- В ответе [sale.basketproperties.list](./sale-basket-properties-list.md) могут быть свойства, которые приложение не создавало: служебные `CATALOG.XML_ID` и `PRODUCT.XML_ID` у позиций из каталога или характеристики вариации товара. Чтобы отличать свои свойства, начинайте `code` с префикса приложения, например `MYAPP_SIZE`
- Свойство нельзя перенести на другую позицию: `basketId` при изменении методом [sale.basketproperties.update](./sale-basket-properties-update.md) игнорируется
- Добавление, изменение и удаление свойства сохраняют весь заказ. Если заказ сохранить не удалось, например сохранение отменил обработчик события, метод вернет ошибку и свойство не изменится
- Метод [sale.basketproperties.list](./sale-basket-properties-list.md) возвращает по 50 записей, следующую страницу задает параметр `start`. Без фильтра по `basketId` метод вернет свойства всех позиций корзины

## Обзор методов {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять методы: получать свойства — пользователь с доступом к Интернет-магазину, описание полей — любой пользователь, добавлять, изменять и удалять свойства — пользователь с правом изменять данные Интернет-магазина

#|
|| **Метод** | **Описание** ||
|| [sale.basketproperties.add](./sale-basket-properties-add.md) | Добавляет свойство позиции корзины ||
|| [sale.basketproperties.update](./sale-basket-properties-update.md) | Обновляет свойство позиции корзины ||
|| [sale.basketproperties.get](./sale-basket-properties-get.md) | Возвращает свойство позиции корзины по идентификатору ||
|| [sale.basketproperties.list](./sale-basket-properties-list.md) | Возвращает список свойств позиции корзины ||
|| [sale.basketproperties.delete](./sale-basket-properties-delete.md) | Удаляет свойство позиции корзины ||
|| [sale.basketproperties.getFields](./sale-basket-properties-get-fields.md) | Возвращает описание полей свойства позиции корзины ||
|#
