# Типы данных и структура объектов в REST API Интернет-магазина

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% if build == 'dev' %}

{% note alert "TO-DO _не выгружается на prod_" %}

- таблица sale_order, в описании **clients** нужна ссылка для метода crm.ordercontactcompany.list (сам метод еще не описан, только поставлена задача разработчикам на получение информации)

{% endnote %}

{% endif %}

Типы данных Интернет-магазина описывают идентификаторы и структуры объектов в параметрах и ответах [методов `sale.*`](./index.md#all-methods). По справочнику можно понять, из каких объектов состоит заказ, как они ссылаются друг на друга и в каком формате приходит каждое поле. Базовые типы `integer`, `string`, `datetime` и другие перечислены в статье [Типы данных в REST API](../data-types.md).

## Как устроен заказ

Заказ [`sale_order`](#sale_order) — главный объект Интернет-магазина. Он хранит покупателя, статус, валюту и общую сумму. Товары, доставка, оплата и данные покупателя лежат в отдельных объектах, и каждый из них ссылается на заказ через поле `orderId`:

#|
|| **Объект** | **Что это** | **Методы** ||
|| [`sale_basket_item`](#sale_basket_item) | Элемент корзины, или позиция корзины, — товар или услуга в заказе с ценой и количеством | [sale.basketitem.*](./basket-item/index.md) ||
|| [`sale_order_shipment`](#sale_order_shipment) | Отгрузка — доставка товаров заказа: служба доставки, стоимость и статус | [sale.shipment.*](./shipment/index.md) ||
|| [`sale_order_payment`](#sale_order_payment) | Оплата — платеж по заказу: платежная система, сумма и отметка об оплате | [sale.payment.*](./payment/index.md) ||
|| [`sale_order_property_value`](#sale_order_property_value) | Значение свойства заказа, например имя или телефон покупателя | [sale.propertyvalue.*](./property-value/index.md) ||
|#

Какие товары входят в отгрузку, задают элементы ее табличной части [`sale_order_shipment_item`](#sale_order_shipment_item): каждый ссылается на элемент корзины через `basketId` и указывает, сколько единиц отгрузить. Значение свойства ссылается на само свойство [`sale_order_property`](#sale_order_property) через `orderPropsId`. Набор свойств зависит от типа плательщика [`sale_person_type`](#sale_person_type), например физического или юридического лица.

Оплату связывают с отгрузками и товарами отдельные объекты-привязки. Привязка оплаты к отгрузке [`sale_payment_item_shipment`](#sale_payment_item_shipment) хранит пару `paymentId` и `shipmentId`. Привязка элемента корзины к оплате [`sale_payment_item_basket`](#sale_payment_item_basket) хранит `paymentId`, `basketId` и количество `quantity`, которое входит в эту оплату. Покупатель заказа — контакт или компания CRM — приходит в поле `clients` заказа как [`sale_order_crm_client`](#sale_order_crm_client), а источник, из которого пришел заказ, — в поле `tradeBindings` как [`sale_order_trade_binding`](#sale_order_trade_binding).

Другие поля ведут в справочники магазина: `statusId` — в статусы [`sale_status`](#sale_status), `deliveryId` отгрузки — в службы доставки [`sale_delivery_service`](#sale_delivery_service), `paySystemId` оплаты — в платежные системы [`sale_paysystem`](#sale_paysystem).

Метод [sale.order.get](./order/sale-order-get.md) возвращает заказ вместе с вложенными объектами. Пример ответа, сокращенный до полей связи:

```json
{
  "order": {
    "id": 943,
    "personTypeId": 5,
    "statusId": "N",
    "price": 3500,
    "currency": "RUB",
    "payed": "N",
    "basketItems": [
      {
        "id": 1253,
        "orderId": 943,
        "name": "Футболка, размер M",
        "price": 1500,
        "quantity": 2
      }
    ],
    "shipments": [
      {
        "id": 1091,
        "orderId": 943,
        "deliveryId": 1,
        "deliveryName": "Доставка курьером",
        "priceDelivery": 500,
        "shipmentItems": [
          {
            "id": 1185,
            "orderDeliveryId": 1091,
            "basketId": 1253,
            "quantity": 2
          }
        ]
      }
    ],
    "payments": [
      {
        "id": 537,
        "orderId": 943,
        "paySystemId": 11,
        "sum": 3500,
        "paid": "N"
      }
    ],
    "propertyValues": [
      {
        "id": 10607,
        "orderPropsId": 39,
        "code": "FIO",
        "value": "Иван Петров"
      }
    ]
  }
}
```

В примере элемент корзины `1253` входит в отгрузку `1091`: на него ссылается `basketId` в `shipmentItems`. Сумма заказа `price` — 3500: 3000 за две футболки и 500 за доставку из `priceDelivery`.

## Типы данных

В таблицах полей тип записан одним из трех способов:

- `sale_order` — объект целиком, его поля описаны ниже в таблице с тем же названием
- `sale_order.id` — идентификатор объекта, то есть значение его поля `id`. У объектов с полями в верхнем регистре, например [`sale_paysystem`](#sale_paysystem), это поле `ID`
- `sale_order_payment[]` — массив объектов

Таблицы описывают поля объектов в облачном Битрикс24. В коробочной версии состав полей может отличаться: например, у элемента корзины есть служебные поля `fuserId`, `lid` и `module`. Какие поля придут в ответе, зависит также от метода и от параметра `select`, если метод его принимает.

Если у поля нет значения, метод вернет `null` или пустую строку. Пустой объект, например `settings` свойства или `requisiteLink` заказа, приходит как массив `[]`. Пустые списки методы возвращают по-разному:

- `clients` заказа, `properties` и `reservations` элемента корзины приходят как `[]`
- `basketItems`, `payments`, `shipments`, `propertyValues` и `tradeBindings` заказа не попадают в ответ

Какие поля можно передать при создании и изменении объекта, показывают методы `getFields` разделов, например [sale.order.getFields](./order/sale-order-get-fields.md). Для свойств есть метод [sale.property.getFieldsByType](./property/sale-property-get-fields-by-type.md), для элемента корзины с товаром из каталога — [sale.basketitem.getFieldsCatalogProduct](./basket-item/sale-basket-item-get-catalog-product-fields.md). Формат их ответа описан в структуре [`rest_field_description`](#rest_field_description).

Этот справочник объясняет смысл полей, их значения и связи между объектами. Методы `getFields` вызывайте, когда нужно программно узнать актуальный набор полей на конкретном Битрикс24: обязательность, доступность только для чтения и поля, которых нет в справочнике.

### Идентификаторы объектов

Идентификаторы ниже приходят в ответах целыми числами, например `1`, кроме `sale_status.id` и `sale_lang.lid`: это строки. Передавайте их в том же виде. В колонке «Где взять» — метод, который возвращает идентификаторы.

#|
|| **Тип** | **Описание** | **Где взять** ||
|| [`sale_order.id`](#sale_order) | Идентификатор заказа | [sale.order.list](./order/sale-order-list.md) ||
|| [`sale_basket_item.id`](#sale_basket_item) | Идентификатор элемента корзины | [sale.basketitem.list](./basket-item/sale-basket-item-list.md) ||
|| [`sale_order_shipment.id`](#sale_order_shipment) | Идентификатор отгрузки | [sale.shipment.list](./shipment/sale-shipment-list.md) ||
|| [`sale_order_shipment_item.id`](#sale_order_shipment_item) | Идентификатор элемента табличной части отгрузки | [sale.shipmentitem.list](./shipment-item/sale-shipment-item-list.md) ||
|| [`sale_order_payment.id`](#sale_order_payment) | Идентификатор оплаты | [sale.payment.list](./payment/sale-payment-list.md) ||
|| [`sale_payment_item_shipment.id`](#sale_payment_item_shipment) | Идентификатор привязки оплаты к отгрузке | [sale.paymentitemshipment.list](./payment-item-shipment/sale-payment-item-shipment-list.md) ||
|| [`sale_payment_item_basket.id`](#sale_payment_item_basket) | Идентификатор привязки элемента корзины к оплате | [sale.paymentitembasket.list](./payment-item-basket/sale-payment-item-basket-list.md) ||
|| [`sale_order_property.id`](#sale_order_property) | Идентификатор свойства заказа | [sale.property.list](./property/sale-property-list.md) ||
|| [`sale_order_property_value.id`](#sale_order_property_value) | Идентификатор значения свойства заказа | [sale.propertyvalue.list](./property-value/sale-property-value-list.md) ||
|| [`sale_order_property_variant.id`](#sale_order_property_variant) | Идентификатор варианта значения свойства | [sale.propertyvariant.list](./property-variant/sale-property-variant-list.md) ||
|| [`sale_order_property_group.id`](#sale_order_property_group) | Идентификатор группы свойств | [sale.propertygroup.list](./property-group/sale-property-group-list.md) ||
|| [`sale_shipment_property.id`](#sale_shipment_property) | Идентификатор свойства отгрузки | [sale.shipmentproperty.list](./shipment-property/sale-shipment-property-list.md) ||
|| [`sale_shipment_property_value.id`](#sale_shipment_property_value) | Идентификатор значения свойства отгрузки | [sale.shipmentpropertyvalue.list](./shipment-property-value/sale-shipment-property-value-list.md) ||
|| [`sale_order_trade_platform.id`](#sale_order_trade_platform) | Идентификатор источника заказов | [sale.tradePlatform.list](./trade-platform/sale-trade-platform-list.md) ||
|| [`sale_order_trade_binding.id`](#sale_order_trade_binding) | Идентификатор привязки заказа к источнику | [sale.tradeBinding.list](./trade-binding/sale-trade-binding-list.md) ||
|| [`sale_person_type.id`](#sale_person_type) | Идентификатор типа плательщика | [sale.persontype.list](./person-type/sale-person-type-list.md) ||
|| [`sale_status.id`](#sale_status) | Строковый идентификатор статуса, например `DN` | [sale.status.list](./status/sale-status-list.md) ||
|| [`sale_lang.lid`](#sale_lang) | Строковый идентификатор языка, например `ru` | [sale.statusLang.getListLangs](./status-lang/sale-status-lang-get-list-langs.md) ||
|#

### Объекты без собственного идентификатора и объекты справочников

Эти типы описывают объект целиком. Для служб доставки, платежных систем и касс идентификатор — поле `ID` объекта. У служб доставки, их обработчиков и платежных систем `ID` приходит целым числом. У касс, обработчиков касс и обработчиков платежных систем `ID` и `SORT` приходят строкой, например `"1"` и `"100"`.

#|
|| **Тип** | **Описание** | **Где взять** ||
|| [`sale_status_lang`](#sale_status_lang) | Локализация статуса | [sale.statusLang.list](./status-lang/sale-status-lang-list.md) ||
|| [`sale_order_property_relation`](#sale_order_property_relation) | Привязка свойства к условию показа | [sale.propertyRelation.list](./property-relation/sale-property-relation-list.md) ||
|| [`sale_business_value_person_domain`](#sale_business_value_person_domain) | Соответствие типа плательщика физическому или юридическому лицу | [sale.businessValuePersonDomain.list](./business-value-person-domain/sale-business-value-person-domain-list.md) ||
|| [`sale_delivery_handler`](#sale_delivery_handler) | Обработчик службы доставки — шаблон, по которому создаются службы доставки | [sale.delivery.handler.list](./delivery/handler/sale-delivery-handler-list.md) ||
|| [`sale_delivery_service`](#sale_delivery_service) | Служба доставки | [sale.delivery.getlist](./delivery/delivery/sale-delivery-get-list.md) ||
|| [`sale_delivery_extra_service`](#sale_delivery_extra_service) | Дополнительная услуга службы доставки | [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md) возвращает все услуги службы доставки, переданной в `DELIVERY_ID` ||
|| [`sale_paysystem_handler`](#sale_paysystem_handler) | Обработчик платежной системы | [sale.paysystem.handler.list](../pay-system/sale-pay-system-handler-list.md) ||
|| [`sale_paysystem`](#sale_paysystem) | Платежная система | [sale.paysystem.list](../pay-system/sale-pay-system-list.md) ||
|| [`sale_cashbox_handler`](#sale_cashbox_handler) | Обработчик кассы | [sale.cashbox.handler.list](./cashbox/sale-cashbox-handler-list.md) ||
|| [`sale_cashbox`](#sale_cashbox) | Касса | [sale.cashbox.list](./cashbox/sale-cashbox-list.md) ||
|#

## Структура объектов

Объекты идут в порядке схемы заказа:

- заказ и его связи: [sale_order](#sale_order), [sale_order_crm_client](#sale_order_crm_client), [sale_order_trade_platform](#sale_order_trade_platform), [sale_order_trade_binding](#sale_order_trade_binding)
- корзина: [sale_basket_item](#sale_basket_item), [sale_basket_item_property](#sale_basket_item_property), [sale_basket_item_reservation](#sale_basket_item_reservation)
- отгрузки: [sale_order_shipment](#sale_order_shipment), [sale_order_shipment_item](#sale_order_shipment_item)
- оплаты и привязки: [sale_order_payment](#sale_order_payment), [sale_payment_item_shipment](#sale_payment_item_shipment), [sale_payment_item_basket](#sale_payment_item_basket)
- свойства и значения: [sale_order_property](#sale_order_property), [sale_order_property_group](#sale_order_property_group), [sale_order_property_variant](#sale_order_property_variant), [sale_order_property_relation](#sale_order_property_relation), [sale_order_property_value](#sale_order_property_value), [sale_order_property_value_file_value](#sale_order_property_value_file_value), [sale_shipment_property](#sale_shipment_property), [sale_shipment_property_value](#sale_shipment_property_value)
- справочники: [sale_person_type](#sale_person_type), [sale_business_value_person_domain](#sale_business_value_person_domain), [sale_status](#sale_status), [sale_status_lang](#sale_status_lang), [sale_lang](#sale_lang)
- доставка: [sale_delivery_handler](#sale_delivery_handler), [sale_delivery_handler_settings](#sale_delivery_handler_settings), [sale_delivery_handler_settings_config_item](#sale_delivery_handler_settings_config_item), [sale_delivery_handler_profile](#sale_delivery_handler_profile), [sale_delivery_service](#sale_delivery_service), [sale_delivery_config_value_item](#sale_delivery_config_value_item), [sale_delivery_extra_service](#sale_delivery_extra_service), [sale_delivery_extra_service_enum_item](#sale_delivery_extra_service_enum_item)
- платежные системы и кассы: [sale_paysystem_handler](#sale_paysystem_handler), [sale_paysystem](#sale_paysystem), [sale_cashbox_handler](#sale_cashbox_handler), [sale_cashbox](#sale_cashbox)

### sale_order

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор заказа ||
|| **lid**
[`string`](../data-types.md) | Идентификатор сайта, к которому относится заказ. В облачном Битрикс24 используйте `s1` ||
|| **dateInsert**
[`datetime`](../data-types.md) | Дата создания заказа ||
|| **dateUpdate**
[`datetime`](../data-types.md) | Дата обновления заказа ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Идентификатор типа плательщика ||
|| **personTypeXmlId**
[`string`](../data-types.md) | Внешний идентификатор типа плательщика ||
|| **statusId**
[`sale_status.id`](#sale_status) | Идентификатор статуса ||
|| **empStatusId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, изменившего статус заказа ||
|| **dateStatus**
[`datetime`](../data-types.md) | Дата изменения статуса ||
|| **marked**
[`string`](../data-types.md) | Признак того, что заказ отмечен как проблемный. Битрикс24 ставит значение `Y` автоматически, если при сохранении заказа возникло предупреждение, например не удалось сформировать чек. Причину записывает в поле `reasonMarked`. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **dateMarked**
[`datetime`](../data-types.md) | Дата маркировки заказа ||
|| **empMarkedId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, поставившего маркировку ||
|| **reasonMarked**
[`string`](../data-types.md) | Причина, по которой заказ был промаркирован ||
|| **price**
[`double`](../data-types.md) | Сумма заказа с учетом доставки ||
|| **discountValue**
[`double`](../data-types.md) | Значение скидки ||
|| **taxValue**
[`double`](../data-types.md) | Сумма налога по заказу ||
|| **userDescription**
[`string`](../data-types.md) | Комментарий покупателя к заказу ||
|| **additionalInfo**
[`string`](../data-types.md) | Дополнительная информация. Устаревшее поле, не используется ||
|| **comments**
[`string`](../data-types.md) | Комментарий менеджера к заказу ||
|| **companyId**
[`integer`](../data-types.md) | Идентификатор компании из модуля «Интернет-магазин» ||
|| **responsibleId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, ответственного за заказ ||
|| **recurringId**
[`string`](../data-types.md) | Идентификатор продления подписки ||
|| **lockedBy**
[`string`](../data-types.md) | Актуально только для коробочной версии.

Идентификатор пользователя, заблокировавшего заказ. Заказ блокируется в административной панели, когда пользователь открывает детальную карточку заказа ||
|| **dateLock**
[`datetime`](../data-types.md) | Дата блокировки ||
|| **recountFlag**
[`string`](../data-types.md) | Признак пересчета. Устаревшее поле, не используется. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **affiliateId**
[`integer`](../data-types.md) | Актуально только для коробочной версии. Идентификатор аффилиата ||
|| **updated1c**
[`string`](../data-types.md) | Обновлен ли заказ через 1С:
- `Y` — да
- `N` — нет ||
|| **orderTopic**
[`string`](../data-types.md) | Тема заказа. Устаревшее поле, не используется ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор ||
|| **statusXmlId**
[`string`](../data-types.md) | Внешний идентификатор статуса ||
|| **id1c**
[`string`](../data-types.md) | Идентификатор в 1С ||
|| **version**
[`integer`](../data-types.md) | Версия документа ||
|| **version1c**
[`string`](../data-types.md) | Версия в 1С ||
|| **externalOrder**
[`string`](../data-types.md) | Заказ из внешней системы или нет. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **canceled**
[`string`](../data-types.md) | Был ли отменен заказ:
- `Y` — да
- `N` — нет ||
|| **dateCanceled**
[`datetime`](../data-types.md) | Дата отмены ||
|| **empCanceledId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, отменившего заказ ||
|| **reasonCanceled**
[`string`](../data-types.md) | Причина отмены ||
|| **userId**
[`user`](../data-types.md#standart-objects) | Идентификатор клиента ||
|| **currency**
[`string`](../data-types.md) | Валюта. Список валют можно получить через метод [crm.currency.list](../crm/currency/crm-currency-list.md) ||
|| **accountNumber**
[`string`](../data-types.md) | Номер заказа ||
|| **payed**
[`string`](../data-types.md) | Заказ оплачен. Поле заказа называется `payed`, у оплаты аналогичное поле — `paid`. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **deducted**
[`string`](../data-types.md) | Отгружен ли заказ. Устаревшее поле: Битрикс24 вычисляет его сам при сохранении заказа — `Y`, если проведены все непустые отгрузки заказа. Состояние отдельных отгрузок смотрите в поле `deducted` объекта [sale_order_shipment](#sale_order_shipment). Возможные значения:
- `Y` — да
- `N` — нет ||
|| **basketItems**
[`sale_basket_item[]`](#sale_basket_item) | Элементы корзины заказа ||
|| **clients**
[`sale_order_crm_client[]`](#sale_order_crm_client) | Контакты и компании CRM, привязанные к заказу ||
|| **payments**
[`sale_order_payment[]`](#sale_order_payment) | Оплаты заказа ||
|| **shipments**
[`sale_order_shipment[]`](#sale_order_shipment) | Отгрузки заказа ||
|| **propertyValues**
[`sale_order_property_value[]`](#sale_order_property_value) | Значения свойств заказа. В ответе заказа они приходят без поля `orderId` ||
|| **requisiteLink**
[`object`](../data-types.md) | Реквизиты, выбранные для заказа:
- `requisiteId` и `bankDetailId` — реквизит и банковский реквизит клиента
- `mcRequisiteId` и `mcBankDetailId` — реквизит и банковский реквизит вашей компании

Связи реквизитов с объектами CRM возвращает метод [crm.requisite.link.list](../crm/requisites/links/crm-requisite-link-list.md), для заказа [entity_type_id = 14](../crm/data-types.md#object_type) ||
|| **tradeBindings**
[`sale_order_trade_binding[]`](#sale_order_trade_binding) | Источники заказа ||
|#

### sale_order_crm_client

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор привязки ||
|| **entityId**
[`integer`](../data-types.md) | Идентификатор объекта CRM ||
|| **entityTypeId**
[`integer`](../data-types.md) | Идентификатор [типа объекта CRM](../crm/data-types.md#object_type) ||
|| **isPrimary**
[`string`](../data-types.md) | Признак главного клиента.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **orderId**
[`sale_order.id`](#sale_order) | Идентификатор заказа ||
|| **roleId**
[`integer`](../data-types.md) | Роль клиента в заказе. Устаревшее поле, не используется ||
|| **sort**
[`integer`](../data-types.md) | Сортировка ||
|#

### sale_order_trade_platform

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор источника заказа ||
|| **code**
[`string`](../data-types.md) | Код источника заказа ||
|| **active**
[`string`](../data-types.md) | Активен ли источник заказа. Возможные значения:

- `Y` — да
- `N` — нет ||
|| **name**
[`string`](../data-types.md) | Название источника заказа ||
|| **description**
[`string`](../data-types.md) | Описание источника заказа ||
|| **settings**
[`string`](../data-types.md) | Настройки источника заказа в сериализованном виде ||
|| **catalogSectionTabClassName**
[`string`](../data-types.md) | Класс для обработки закладки в настройках раздела каталога ||
|| **class**
[`string`](../data-types.md) | Класс источника заказа ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор ||
|#

### sale_order_trade_binding

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор привязки ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор привязки ||
|| **externalOrderId**
[`string`](../data-types.md) | Номер заказа во внешней системе ||
|| **orderId**
[`sale_order.id`](#sale_order) | Идентификатор заказа ||
|| **tradingPlatformId**
[`string`](../data-types.md) | Идентификатор источника заказа [`sale_order_trade_platform`](#sale_order_trade_platform). В привязке приходит строкой, например `"7"`, хотя `id` источника в [sale.tradePlatform.list](./trade-platform/sale-trade-platform-list.md) — число ||
|| **tradingPlatformXmlId**
[`string`](../data-types.md) | Внешний идентификатор источника заказа ||
|| **params**
[`string`](../data-types.md) | Параметры в сериализованном виде ||
|#

### sale_basket_item

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор элемента корзины ||
|| **orderId**
[`sale_order.id`](#sale_order) | Идентификатор заказа ||
|| **sort**
[`integer`](../data-types.md) | Положение в списке позиций заказа ||
|| **productId**
[`integer`](../data-types.md) | Идентификатор товара. Равен `0` у произвольной позиции без товара из каталога, например если элемент добавлен методом [sale.basketitem.add](./basket-item/sale-basket-item-add.md) с `productId` = `0` ||
|| **price**
[`double`](../data-types.md) | Цена товара с учетом скидок и наценок ||
|| **customPrice**
[`string`](../data-types.md) | Указана ли цена вручную:
- `Y` — да
- `N` — нет ||
|| **currency**
[`string`](../data-types.md) | Валюта цены. Должна совпадать с валютой заказа. Список валют можно получить методом [crm.currency.list](../crm/currency/crm-currency-list.md), подробную информацию о валюте — методом [crm.currency.get](../crm/currency/crm-currency-get.md) ||
|| **quantity**
[`double`](../data-types.md) | Количество ||
|| **xmlId**
[`string`](../data-types.md) | Внешний код элемента корзины для синхронизации с внешними системами, например с 1С.

Если не передан, Битрикс24 генерирует его автоматически ||
|| **dateInsert**
[`datetime`](../data-types.md) | Дата добавления элемента корзины ||
|| **dateUpdate**
[`datetime`](../data-types.md) | Дата обновления элемента корзины ||
|| **properties**
[`sale_basket_item_property[]`](#sale_basket_item_property) | Свойства элемента корзины ||
|| **name**
[`string`](../data-types.md) | Название товара ||
|| **basePrice**
[`double`](../data-types.md) | Цена товара без учета скидок и наценок.

Всегда выполняется равенство `basePrice = price + discountPrice` ||
|| **discountPrice**
[`double`](../data-types.md) | Величина итоговой скидки/наценки. Для наценки значение отрицательное ||
|| **weight**
[`double`](../data-types.md) | Вес в граммах.

Для коробочных версий единица измерения веса указывается в настройках модуля Интернет-магазин (sale) ||
|| **dimensions**
[`string`](../data-types.md) | Размеры товара в миллиметрах.

Поле либо пустое, либо содержит сериализованный массив с ключами:
- `WIDTH` — ширина
- `HEIGHT` — высота
- `LENGTH` — длина ||
|| **measureCode**
[`string`](../data-types.md) | Код единицы измерения ||
|| **measureName**
[`string`](../data-types.md) | Название единицы измерения ||
|| **canBuy**
[`string`](../data-types.md) | Доступен ли товар к покупке:
- `Y` — да
- `N` — нет ||
|| **vatRate**
[`double`](../data-types.md) | Ставка налога долей от единицы: `0.1` — это 10 %. Может быть равна `null` («Без НДС» — в случае, когда используются ставки НДС) ||
|| **vatIncluded**
[`string`](../data-types.md) | Включен ли налог в цену:
- `Y` — да
- `N` — нет ||
|| **barcodeMulti**
[`string`](../data-types.md) | Поле доступно только при включенном складском учете. Признак уникальности штрихкода. Возможные значения:
- `Y` — да
- `N` — нет

Для товаров из каталога не рекомендуется заполнять это поле вручную ||
|| **type**
[`integer`](../data-types.md) | Тип позиции. Не соответствует типу товара в каталоге. Возможные значения:
- `1` — комплект
- `2` — услуга
- `null` — любой другой

Не рекомендуется задавать самостоятельно ||
|| **catalogXmlId**
[`string`](../data-types.md) | Внешний идентификатор каталога для синхронизации с внешними системами, например с 1С ||
|| **productXmlId**
[`string`](../data-types.md) | Внешний идентификатор товара для синхронизации с внешними системами, например с 1С ||
|| **reservations**
[`sale_basket_item_reservation[]`](#sale_basket_item_reservation) | Резервы элемента корзины ||
|#

### sale_basket_item_property

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор свойства позиции корзины ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Идентификатор позиции корзины, к которой относится свойство ||
|| **name**
[`string`](../data-types.md) | Название свойства, до 255 символов ||
|| **value**
[`string`](../data-types.md) | Значение свойства, до 255 символов ||
|| **code**
[`string`](../data-types.md) | Символьный код свойства, до 255 символов. Битрикс24 не проверяет уникальность кода. У позиций из каталога Битрикс24 сам добавляет служебные свойства с кодами `CATALOG.XML_ID` и `PRODUCT.XML_ID` ||
|| **sort**
[`integer`](../data-types.md) | Порядок сортировки свойства у позиции. По умолчанию `100` ||
|| **xmlId**
[`string`](../data-types.md) | Внешний код свойства, до 255 символов. Если не передать при создании, Битрикс24 создаст код вида `bx_6b1a627972130` ||
|#

### sale_basket_item_reservation

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор резерва ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Идентификатор элемента корзины резерва ||
|| **storeId**
[`integer`](../data-types.md) | Идентификатор склада ||
|| **quantity**
[`double`](../data-types.md) | Количество ||
|| **dateReserve**
[`datetime`](../data-types.md) | Дата резервирования ||
|| **dateReserveEnd**
[`datetime`](../data-types.md) | Дата окончания резервирования ||
|| **reservedBy**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, добавившего резерв ||
|#

### sale_order_shipment

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор отгрузки ||
|| **dateInsert**
[`datetime`](../data-types.md) | Дата создания отгрузки ||
|| **orderId**
[`sale_order.id`](#sale_order) | Идентификатор заказа ||
|| **accountNumber**
[`string`](../data-types.md) | Номер отгрузки в формате `<номер заказа>/<порядковый номер>`, например `2069/2` ||
|| **allowDelivery**
[`string`](../data-types.md) | Признак разрешения доставки.

Возможные значения:
- `Y` — да (доставка разрешена)
- `N` — нет (доставка не разрешена) ||
|| **dateAllowDelivery**
[`datetime`](../data-types.md) | Дата последней смены значения `allowDelivery` — и на `Y`, и на `N`. Новая отгрузка создается со значением `N`, поэтому при создании с `Y` поле тоже заполняется. Если отгрузку создали с `N` и значение не меняли, `null` ||
|| **empAllowDeliveryId**
[`user`](../data-types.md#standart-objects) | Пользователь, который последним сменил значение `allowDelivery`. Заполняется в тех же случаях, что `dateAllowDelivery`, иначе `null` ||
|| **deducted**
[`string`](../data-types.md) | Признак отгруженности отгрузки.

Возможные значения:
- `Y` — да (отгружена)
- `N` — нет (не отгружена) ||
|| **dateDeducted**
[`datetime`](../data-types.md) | Дата последней смены значения `deducted` — и на `Y`, и на `N`, то есть и при отмене отгрузки. Новая отгрузка создается со значением `N`, поэтому при создании с `Y` поле тоже заполняется. Если отгрузку создали с `N` и значение не меняли, `null` ||
|| **empDeductedId**
[`user`](../data-types.md#standart-objects) | Пользователь, который последним сменил значение `deducted`. Заполняется в тех же случаях, что `dateDeducted`, иначе `null` ||
|| **reasonUndoDeducted**
[`string`](../data-types.md) | Причина отмены проведения отгрузки. Устаревшее поле, не используется ||
|| **system**
[`string`](../data-types.md) | Признак системной отгрузки.

Методы REST не возвращают системные отгрузки, поэтому значение всегда `N` ||
|| **deliveryId**
[`sale_delivery_service.id`](#sale_delivery_service) | Идентификатор службы доставки ||
|| **deliveryName**
[`string`](../data-types.md) | Название службы доставки ||
|| **deliveryXmlId**
[`string`](../data-types.md) | Внешний идентификатор службы доставки. Если значения нет, пустая строка ||
|| **statusId**
[`sale_status.id`](#sale_status) | Идентификатор статуса доставки, например `DN` ||
|| **statusXmlId**
[`string`](../data-types.md) | Внешний идентификатор статуса доставки. Если значения нет, пустая строка ||
|| **canceled**
[`string`](../data-types.md) | Признак отмененной отгрузки. Устаревшее поле, не используется: доступно только для чтения, новая отгрузка получает значение `N`, и методы REST его не меняют.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **dateCanceled**
[`datetime`](../data-types.md) | Дата и время отмены отгрузки. Устаревшее поле, не используется ||
|| **empCanceledId**
[`user`](../data-types.md#standart-objects) | Пользователь, который изменил значение флага отмененности отгрузки `canceled`. Устаревшее поле, не используется ||
|| **marked**
[`string`](../data-types.md) | Признак проблемной отгрузки.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **dateMarked**
[`datetime`](../data-types.md) | Дата, когда отгрузка была отмечена как проблемная — флаг `marked` получил значение `Y`. При снятии флага значение сохраняется. Если отгрузку не отмечали, `null` ||
|| **reasonMarked**
[`string`](../data-types.md) | Причина, по которой отгрузка была отмечена флагом маркировки. Если причины нет, пустая строка ||
|| **empMarkedId**
[`user`](../data-types.md#standart-objects) | Пользователь, который выставил флаг маркировки в значение `Y`. Если отгрузку не отмечали, `null` ||
|| **deliveryDocDate**
[`datetime`](../data-types.md) | Дата документа отгрузки. Если дату не задавали, `null` ||
|| **deliveryDocNum**
[`string`](../data-types.md) | Номер документа отгрузки ||
|| **trackingNumber**
[`string`](../data-types.md) | Идентификатор отправления ||
|| **trackingDescription**
[`string`](../data-types.md) | Описание статуса отправления ||
|| **trackingLastCheck**
[`string`](../data-types.md) | Время последней проверки статуса отправления. Метод отдает поле строкой. Если статус не проверялся, пустая строка ||
|| **trackingStatus**
[`string`](../data-types.md) | Статус отправления ||
|| **currency**
[`string`](../data-types.md) | Валюта отгрузки, совпадает с валютой заказа ||
|| **customPriceDelivery**
[`string`](../data-types.md) | Признак стоимости доставки, заданной вручную, а не рассчитанной службой доставки. Как поле влияет на `priceDelivery` и `basePriceDelivery`, описано на страницах методов [sale.shipment.add](./shipment/sale-shipment-add.md) и [sale.shipment.update](./shipment/sale-shipment-update.md).

Возможные значения:
- `Y` — стоимость задана вручную
- `N` — стоимость не задана вручную: берется из `basePriceDelivery` или рассчитывается службой доставки ||
|| **basePriceDelivery**
[`double`](../data-types.md) | Базовая стоимость доставки (без скидок/наценок) ||
|| **priceDelivery**
[`double`](../data-types.md) | Стоимость доставки ||
|| **discountPrice**
[`double`](../data-types.md) | Скидка на доставку. Если скидки нет, `0`. В ответе [sale.shipment.add](./shipment/sale-shipment-add.md) поле не приходит ||
|| **comments**
[`string`](../data-types.md) | Комментарий менеджера ||
|| **companyId**
[`integer`](../data-types.md) | Идентификатор компании из модуля Интернет-магазин. Значение сохраняется без проверки существования компании.

По умолчанию — компания заказа, если у заказа нет компании — `null` ||
|| **responsibleId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, ответственного за отгрузку ||
|| **dateResponsibleId**
[`datetime`](../data-types.md) | Дата последнего изменения `responsibleId`. Заполняется уже при создании отгрузки, в том числе когда ответственный подставлен из заказа ||
|| **empResponsibleId**
[`user`](../data-types.md#standart-objects) | Пользователь, который назначил ответственного. У отгрузки, созданной через REST, — пользователь, от имени которого вызван метод создания ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор отгрузки.

Можно использовать для синхронизации отгрузки с внешней системой ||
|| **externalDelivery**
[`string`](../data-types.md) | Признак отгрузки, загруженной из внешней системы, например из 1С.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **id1c**
[`string`](../data-types.md) | Идентификатор отгрузки в 1С ||
|| **updated1c**
[`string`](../data-types.md) | Признак того, что отгрузка синхронизирована с 1С. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **version1c**
[`string`](../data-types.md) | Версия документа отгрузки в 1С, если отгрузка была обновлена из 1С ||
|| **shipmentItems**
[`sale_order_shipment_item[]`](#sale_order_shipment_item) | Массив товаров табличной части отгрузки. Если товаров нет, пустой массив `[]` ||
|#

### sale_order_shipment_item

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор элемента табличной части отгрузки ||
|| **orderDeliveryId**
[`sale_order_shipment.id`](#sale_order_shipment) | Идентификатор отгрузки ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Идентификатор позиции корзины ||
|| **quantity**
[`double`](../data-types.md) | Количество товара в отгрузке ||
|| **reservedQuantity**
[`double`](../data-types.md) | Зарезервированное количество товара ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор.

Можно использовать для синхронизации текущей товарной позиции доставки с аналогичной позицией во внешней системе ||
|| **dateInsert**
[`datetime`](../data-types.md) | Дата добавления товара в отгрузку ||
|#

### sale_order_payment

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор оплаты ||
|| **orderId**
[`sale_order.id`](#sale_order) | Идентификатор заказа ||
|| **paySystemXmlId**
[`string`](../data-types.md) | Внешний идентификатор платежной системы ||
|| **paySystemIsCash**
[`string`](../data-types.md) | Тип оплаты платежной системы, как в поле `IS_CASH` объекта [`sale_paysystem`](#sale_paysystem):
- `N` — безналичный
- `Y` — наличный
- `A` — эквайринговая операция ||
|| **accountNumber**
[`string`](../data-types.md) | Системный номер оплаты ||
|| **paid**
[`string`](../data-types.md) | Внесена ли оплата. Поле оплаты называется `paid`, у заказа аналогичное поле — `payed`. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **datePaid**
[`datetime`](../data-types.md) | Дата оплаты ||
|| **empPaidId**
[`user`](../data-types.md#standart-objects) | Пользователь, который внес оплату ||
|| **paySystemId**
[`sale_paysystem.id`](#sale_paysystem) | Идентификатор платежной системы ||
|| **psStatus**
[`string`](../data-types.md) | Статус транзакции платежной системы — успешно ли оплачен заказ (для платежных систем, которые позволяют автоматически получать данные по проведенным через них заказам):
- `Y` — да
- `N` — нет ||
|| **psStatusCode**
[`string`](../data-types.md) | Код статуса транзакции платежной системы ||
|| **psStatusDescription**
[`string`](../data-types.md) | Описание статуса транзакции платежной системы ||
|| **psStatusMessage**
[`string`](../data-types.md) | Сообщение статуса транзакции платежной системы ||
|| **psSum**
[`double`](../data-types.md) | Сумма транзакции платежной системы ||
|| **psCurrency**
[`string`](../data-types.md) | Валюта платежной системы ||
|| **psResponseDate**
[`datetime`](../data-types.md) | Дата ответа платежной системы ||
|| **payVoucherNum**
[`string`](../data-types.md) | Номер платежного документа ||
|| **payVoucherDate**
[`datetime`](../data-types.md) | Дата платежного документа ||
|| **datePayBefore**
[`datetime`](../data-types.md) | Дата, до которой нужно оплатить счет. Сохраняется только дата, время обнуляется, например `2026-12-20T00:00:00+03:00` ||
|| **dateBill**
[`datetime`](../data-types.md) | Дата выставления счета ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор ||
|| **sum**
[`double`](../data-types.md) | Сумма оплаты ||
|| **currency**
[`string`](../data-types.md) | Валюта оплаты ||
|| **paySystemName**
[`string`](../data-types.md) | Наименование платежной системы ||
|| **companyId**
[`integer`](../data-types.md) | Идентификатор компании, которая будет принимать оплату ||
|| **payReturnNum**
[`string`](../data-types.md) | Номер документа возврата ||
|| **priceCod**
[`double`](../data-types.md) | Стоимость оплаты при доставке (используется, например, для наложенного платежа) ||
|| **payReturnDate**
[`date`](../data-types.md) | Дата документа возврата ||
|| **empReturnId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, который выполнил возврат ||
|| **payReturnComment**
[`string`](../data-types.md) | Комментарий к возврату ||
|| **responsibleId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, ответственного за оплату ||
|| **empResponsibleId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, назначившего ответственного ||
|| **dateResponsibleId**
[`datetime`](../data-types.md) | Дата назначения ответственного ||
|| **isReturn**
[`string`](../data-types.md) | Выполнялся ли возврат:
- `N` — нет
- `Y` — да, на внутренний счет покупателя
- `P` — да, через платежную систему оплаты ||
|| **comments**
[`string`](../data-types.md) | Комментарии к оплате ||
|| **updated1c**
[`string`](../data-types.md) | Была ли оплата обновлена через 1С:
- `Y` — да
- `N` — нет ||
|| **id1c**
[`string`](../data-types.md) | Идентификатор в 1С ||
|| **version1c**
[`string`](../data-types.md) | Версия документа оплаты от 1С ||
|| **externalPayment**
[`string`](../data-types.md) | Признак внешней оплаты. Возможные значения:
- `Y` — да
- `F` — да, оплата загружена из 1С вместе с заказом
- `N` — нет ||
|| **psInvoiceId**
[`string`](../data-types.md) | Идентификатор оплаты в платежной системе ||
|| **marked**
[`string`](../data-types.md) | Признак проблемной оплаты. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **reasonMarked**
[`string`](../data-types.md) | Причина маркировки ||
|| **dateMarked**
[`datetime`](../data-types.md) | Дата маркировки оплаты ||
|| **empMarkedId**
[`user`](../data-types.md#standart-objects) | Идентификатор пользователя, промаркировавшего оплату ||
|#

### sale_payment_item_shipment

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор привязки оплаты к отгрузке ||
|| **shipmentId**
[`sale_order_shipment.id`](#sale_order_shipment) | Идентификатор отгрузки. После удаления отгрузки привязка остается, и в поле сохраняется идентификатор удаленной отгрузки ||
|| **paymentId**
[`sale_order_payment.id`](#sale_order_payment) | Идентификатор оплаты того же заказа, что и отгрузка ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор привязки. Если при создании не передан, Битрикс24 генерирует значение вида `bx_6b1a62a4c0417`. Если значение очищено пустой строкой в [sale.paymentitemshipment.update](./payment-item-shipment/sale-payment-item-shipment-update.md) — `null` ||
|| **dateInsert**
[`datetime`](../data-types.md) | Дата добавления привязки оплаты к отгрузке ||
|#

### sale_payment_item_basket

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор привязки элемента корзины к оплате ||
|| **paymentId**
[`sale_order_payment.id`](#sale_order_payment) | Идентификатор оплаты ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Идентификатор элемента корзины ||
|| **quantity**
[`double`](../data-types.md) | Количество товара ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор записи ||
|| **dateInsert**
[`datetime`](../data-types.md) | Дата добавления привязки элемента корзины к оплате ||
|#

### sale_order_property

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор свойства заказа ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Идентификатор типа плательщика ||
|| **propsGroupId**
[`sale_order_property_group.id`](#sale_order_property_group) | Идентификатор группы свойств ||
|| **name**
[`string`](../data-types.md) | Название свойства заказа ||
|| **type**
[`string`](../data-types.md) | Тип свойства заказа.

Возможные значения:
- `STRING`
- `Y/N`
- `NUMBER`
- `ENUM`
- `FILE`
- `DATE`
- `LOCATION`
- `ADDRESS` ||
|| **code**
[`string`](../data-types.md) | Символьный код свойства заказа ||
|| **active**
[`string`](../data-types.md) | Признак активности свойства заказа.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **util**
[`string`](../data-types.md) | Признак служебного свойства заказа. Служебные свойства заказа не отображаются в публичной части.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **userProps**
[`string`](../data-types.md) | Признак того, входит ли свойство заказа в профиль покупателя.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **isFiltered**
[`string`](../data-types.md) | Признак того, доступно ли свойство заказа в фильтре на странице списка заказов.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **sort**
[`integer`](../data-types.md) | Сортировка ||
|| **description**
[`string`](../data-types.md) | Описание свойства заказа ||
|| **required**
[`string`](../data-types.md) | Признак обязательности заполнения значения свойства заказа.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **multiple**
[`string`](../data-types.md) | Признак множественного свойства заказа. Для множественных свойств возможно указать несколько значений.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор свойства заказа ||
|| **defaultValue**
[`any`](../data-types.md) | Значение свойства заказа по умолчанию: строка или число.

Для множественных свойств заказа (`multiple`) поддерживается передача массива значений ||
|| **settings**
[`object`](../data-types.md) | Настройки свойства. Их состав описан в параметре `settings` метода [sale.property.add](./property/sale-property-add.md) ||
|| **isProfileName**
[`string`](../data-types.md) | Значение свойства используется как название профиля пользователя.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `STRING` ||
|| **isPayer**
[`string`](../data-types.md) | Значение свойства используется как имя плательщика.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `STRING` ||
|| **isEmail**
[`string`](../data-types.md) | Значение свойства используется как e-mail, например при регистрации нового пользователя во время оформления заказа.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `STRING` ||
|| **isPhone**
[`string`](../data-types.md) | Значение свойства используется как номер телефона.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `STRING` ||
|| **isZip**
[`string`](../data-types.md) | Значение свойства используется как почтовый индекс.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `STRING` ||
|| **isAddress**
[`string`](../data-types.md) | Значение свойства используется как адрес.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `STRING` ||
|| **isLocation**
[`string`](../data-types.md) | Значение свойства используется как местоположение покупателя для расчета стоимости доставки.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `LOCATION` ||
|| **isLocation4tax**
[`string`](../data-types.md) | Значение свойства используется как местоположение покупателя для определения ставок налогов.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `LOCATION` ||
|| **inputFieldLocation**
[`string`](../data-types.md) | Актуально только для свойств заказа типа `LOCATION`. Устаревшее поле, не используется ||
|| **isAddressFrom**
[`string`](../data-types.md) | Значение свойства используется как адрес, откуда нужно забрать заказ, для расчета стоимости доставки.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `ADDRESS` ||
|| **isAddressTo**
[`string`](../data-types.md) | Значение свойства используется как адрес, куда нужно доставить заказ, для расчета стоимости доставки.

Возможные значения:
- `Y` — да
- `N` — нет

Актуально только для свойств заказа типа `ADDRESS` ||
|#

### sale_order_property_group

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор группы свойств ||
|| **name**
[`string`](../data-types.md) | Название группы свойств, которое видит покупатель при оформлении заказа ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Идентификатор типа плательщика, к которому относится группа. После создания группы изменить его нельзя ||
|| **sort**
[`integer`](../data-types.md) | Порядок вывода группы среди групп типа плательщика. По умолчанию `100`. Значение `0` и нечисловое значение сохраняются как `0`, а в ответах методов приходит `null` ||
|#

### sale_order_property_variant

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор варианта значения свойства ||
|| **name**
[`string`](../data-types.md) | Название варианта значения свойства ||
|| **value**
[`string`](../data-types.md) | Код варианта значения свойства ||
|| **orderPropsId**
[`sale_order_property.id`](#sale_order_property) | Идентификатор свойства ||
|| **description**
[`string`](../data-types.md) | Описание варианта значения свойства ||
|| **sort**
[`integer`](../data-types.md) | Сортировка ||
|#

### sale_order_property_relation

Привязка свойства заказа к условию показа. Объекты возвращает [sale.propertyRelation.list](./property-relation/sale-property-relation-list.md), создает [sale.propertyRelation.add](./property-relation/sale-property-relation-add.md).

#|
|| **Значение**
`тип` | **Описание** ||
|| **entityId**
[`integer`](../data-types.md) | Идентификатор объекта, к которому привязано свойство ||
|| **entityType**
[`string`](../data-types.md) | Тип объекта:

- `P` — платежная система
- `D` — доставка
- `L` — лендинг
- `T` — источник заказа ||
|| **propertyId**
[`sale_order_property.id`](#sale_order_property) | Идентификатор свойства ||
|#

### sale_order_property_value

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор значения свойства ||
|| **name**
[`string`](../data-types.md) | Название свойства ||
|| **orderId**
[`sale_order.id`](#sale_order) | Идентификатор заказа ||
|| **code**
[`string`](../data-types.md) | Символьный код свойства. Если код у свойства не задан — `null` ||
|| **value**
[`any`](../data-types.md) | Значение свойства. Формат зависит от типа свойства: строка, массив значений или объект файла [`sale_order_property_value_file_value`](#sale_order_property_value_file_value). Форматы для каждого типа описаны в параметре `propertyValues` метода [sale.propertyvalue.modify](./property-value/sale-property-value-modify.md).

Если значение не заполнено — `null` ||
|| **orderPropsId**
[`sale_order_property.id`](#sale_order_property) | Идентификатор свойства ||
|| **orderPropsXmlId**
[`string`](../data-types.md) | Внешний идентификатор свойства заказа ||
|#

### sale_order_property_value_file_value

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Идентификатор файла ||
|| **contentType**
[`string`](../data-types.md) | MIME тип файла ||
|| **description**
[`string`](../data-types.md) | Описание файла ||
|| **externalId**
[`string`](../data-types.md) | Внешний идентификатор файла ||
|| **fileName**
[`string`](../data-types.md) | Название файла ||
|| **fileSize**
[`string`](../data-types.md) | Размер файла в байтах, например `"18"` ||
|| **handlerId**
[`string`](../data-types.md) | Служебный идентификатор хранилища файла ||
|| **meta**
[`string`](../data-types.md) | Служебные метаданные файла ||
|| **moduleId**
[`string`](../data-types.md) | Принадлежность к модулю ||
|| **originalName**
[`string`](../data-types.md) | Оригинальное название файла ||
|| **src**
[`string`](../data-types.md) | Адрес файла. В облачном Битрикс24 — полная ссылка, например `https://cdn-ru.bitrix24.ru/...`. Адрес может прийти и путем от корня сайта, например `/upload/...` ||
|| **subdir**
[`string`](../data-types.md) | Подкаталог в котором находится файл на диске ||
|| **timestampX**
[`string`](../data-types.md) | Дата изменения записи файла ||
|| **versionOriginalId**
[`string`](../data-types.md) | Версия файла ||
|| **width**
[`string`](../data-types.md) | Ширина изображения в пикселях (актуально только для файлов изображений) ||
|| **height**
[`string`](../data-types.md) | Высота изображения в пикселях (актуально только для файлов изображений) ||
|#

### sale_shipment_property

Свойство отгрузки. Поля, их типы и допустимые типы свойств полностью совпадают с [sale_order_property](#sale_order_property): методы [sale.shipmentproperty.*](./shipment-property/index.md) возвращают и принимают тот же набор полей, что и [sale.property.*](./property/index.md), а [sale.shipmentproperty.getFieldsByType](./shipment-property/sale-shipment-property-get-fields-by-type.md) — те же поля, что и [sale.property.getFieldsByType](./property/sale-property-get-fields-by-type.md).

Отличается только назначение: свойство отгрузки заполняется для каждой отгрузки заказа, а не для заказа целиком. Его значения хранятся в объекте [sale_shipment_property_value](#sale_shipment_property_value) и меняются методами [sale.shipmentpropertyvalue.*](./shipment-property-value/index.md).

### sale_shipment_property_value

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор значения свойства ||
|| **name**
[`string`](../data-types.md) | Название свойства ||
|| **shipmentId**
[`sale_order_shipment.id`](#sale_order_shipment) | Идентификатор отгрузки ||
|| **code**
[`string`](../data-types.md) | Символьный код свойства. Если код у свойства не задан — `null` ||
|| **value**
[`any`](../data-types.md) | Значение свойства. Форматы для каждого типа свойства описаны в параметре `value` метода [sale.shipmentpropertyvalue.modify](./shipment-property-value/sale-shipment-property-value-modify.md#value):
- строка — для большинства типов свойств
- массив строк — для множественного свойства
- объект адреса с ключами `fieldcollection`, `id`, `languageid`, `latitude`, `longitude`, `links` — для свойства типа `ADDRESS`

Если значение не заполнено — `null` ||
|| **shipmentPropsId**
[`sale_shipment_property.id`](#sale_shipment_property) | Идентификатор свойства ||
|| **shipmentPropsXmlId**
[`string`](../data-types.md) | Внешний код свойства отгрузки ||
|#

### sale_person_type

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор типа плательщика. Только для чтения ||
|| **name**
[`string`](../data-types.md) | Название типа плательщика, например `Физическое лицо`. Обязательное поле при создании и изменении ||
|| **code**
[`string`](../data-types.md) | Символьный код типа плательщика, уникальный среди всех типов. Системные типы имеют коды `CRM_CONTACT` и `CRM_COMPANY`. Если код не задан — `null` ||
|| **sort**
[`string`](../data-types.md) | Сортировка. Приходит строкой, например `"100"`. По умолчанию `"150"` ||
|| **active**
[`string`](../data-types.md) | Признак активности типа плательщика:
- `Y` — активен
- `N` — неактивен

По умолчанию `Y` ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор для синхронизации типа плательщика с внешней системой. Если не задан — `null` ||
|#

### sale_business_value_person_domain

#|
|| **Значение**
`тип` | **Описание** ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Идентификатор типа плательщика ||
|| **domain**
[`string`](../data-types.md) | Значение, которому соответствует тип плательщика: физическое лицо или юридическое лицо. Возможные значения:

- `I` — физическое лицо
- `E` — юридическое лицо

Значение нужно для выгрузки заказов в 1С и для бизнес-смыслов — настроек, которые сопоставляют данные заказа с полями платежных систем и касс ||
|#

### sale_status

#|
|| **Значение**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Символьный идентификатор статуса ||
|| **type**
[`string`](../data-types.md) | Тип статуса:
- `O` — статус заказа
- `D` — статус доставки ||
|| **notify**
[`string`](../data-types.md) | Признак отправки письма пользователю при переходе заказа или отгрузки в этот статус:
- `Y` — оповещать
- `N` — не оповещать ||
|| **color**
[`string`](../data-types.md) | HEX код цвета статуса (например, `#FF0000`) ||
|| **sort**
[`integer`](../data-types.md) | Сортировка ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор статуса ||
|#

### sale_status_lang

#|
|| **Значение**
`тип` | **Описание** ||
|| **statusId**
[`sale_status.id`](#sale_status) | Символьный идентификатор статуса ||
|| **lid**
[`sale_lang.lid`](#sale_lang) | Идентификатор языка ||
|| **name**
[`string`](../data-types.md) | Название статуса ||
|| **description**
[`string`](../data-types.md) | Описание статуса ||
|#

### sale_lang

Язык, для которого можно задать локализацию статуса. Массив таких объектов возвращает [sale.statusLang.getListLangs](./status-lang/sale-status-lang-get-list-langs.md), идентификатор `lid` передают в методы [sale.statusLang.*](./status-lang/index.md).

#|
|| **Значение**
`тип` | **Описание** ||
|| **active**
[`string`](../data-types.md) | Признак активности языка. Возможные значения:
- `Y` — активен
- `N` — неактивен ||
|| **lid**
[`string`](../data-types.md) | Символьный идентификатор языка ||
|| **name**
[`string`](../data-types.md) | Название языка ||
|#

### sale_delivery_handler

#|
|| **Значение**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор обработчика службы доставки.

Получить идентификаторы обработчиков служб доставки можно с помощью метода [sale.delivery.handler.list](./delivery/handler/sale-delivery-handler-list.md) ||
|| **NAME**
[`string`](../data-types.md) | Название обработчика службы доставки ||
|| **CODE**
[`string`](../data-types.md) | Символьный код обработчика службы доставки ||
|| **SORT**
[`integer`](../data-types.md) | Сортировка ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание обработчика службы доставки ||
|| **SETTINGS**
[`sale_delivery_handler_settings`](#sale_delivery_handler_settings) | Объект, содержащий информацию о настройках службы доставки ||
|| **PROFILES**
[`sale_delivery_handler_profile[]`](#sale_delivery_handler_profile) | Массив, содержащий список объектов профилей доставки ||
|#

### sale_delivery_handler_settings

#|
|| **Значение**
`тип` | **Описание** ||
|| **CALCULATE_URL**
[`string`](../data-types.md) | URL для расчета стоимости доставки.

На этот адрес Битрикс24 отправляет данные о посылке: что, куда и как доставить. В ответе нужно вернуть стоимость доставки.

Формат запроса и ответа описан на странице вебхука [Расчет стоимости доставки](./delivery/webhooks/calculate.md) ||
|| **CREATE_DELIVERY_REQUEST_URL**
[`string`](../data-types.md) | URL для создания заказа на доставку.

На этот адрес Битрикс24 отправляет данные о посылке: что, куда и как доставить. По ним нужно оформить заказ в службе доставки.

Формат запроса и ответа описан на странице вебхука [Создание заказа на доставку](./delivery/webhooks/create-delivery-request.md) ||
|| **CANCEL_DELIVERY_REQUEST_URL**
[`string`](../data-types.md) | URL для отмены заказа на доставку.

На этот адрес Битрикс24 отправляет идентификаторы службы доставки `DELIVERY_ID` и транспортной заявки `REQUEST_ID`, которую нужно отменить.

Формат запроса и ответа описан на странице вебхука [Отмена заказа на доставку](./delivery/webhooks/cancel-delivery-request.md) ||
|| **HAS_CALLBACK_TRACKING_SUPPORT**
[`string`](../data-types.md) | Признак того, будет ли служба доставки присылать оповещения о статусе заказа на доставку (см. метод [sale.delivery.request.sendmessage](./delivery/delivery-request/sale-delivery-request-send-message.md)).

Если поддержка включена, при заказе доставки у менеджера создается дело на доставку. В него приходят изменения статуса доставки.

Возможные значения:

- `Y` — есть поддержка
- `N` — нет поддержки ||
|| **CONFIG**
[`sale_delivery_handler_settings_config_item[]`](#sale_delivery_handler_settings_config_item) | Массив объектов с доступными настройками для службы доставки, создаваемой с использованием данного обработчика ||
|#

### sale_delivery_handler_settings_config_item

#|
|| **Значение**
`тип` | **Описание** ||
|| **TYPE**
[`string`](../data-types.md) | Тип поля настройки.

Возможные значения:

- `STRING` — строка
- `Y/N` — чекбокс (да / нет)
- `NUMBER` — число
- `ENUM` — список
- `DATE` — дата
- `LOCATION` — местоположение ||
|| **CODE**
[`string`](../data-types.md) | Символьный код настройки ||
|| **NAME**
[`string`](../data-types.md) | Название настройки ||
|| **OPTIONS**
[`object`](../data-types.md) | Опции для выбора в настройке типа `ENUM`. Объект, в котором ключ — код опции, а значение — ее название, например:

```json
{
    "Option1Code": "Option1Value",
    "Option2Code": "Option2Value",
    "Option3Code": "Option3Value"
}
```

Для настроек других типов поле не используется ||
|#

### sale_delivery_handler_profile

Профиль обработчика службы доставки. Приходит в поле `PROFILES` объекта [sale_delivery_handler](#sale_delivery_handler) в ответе [sale.delivery.handler.list](./delivery/handler/sale-delivery-handler-list.md), передается в [sale.delivery.handler.add](./delivery/handler/sale-delivery-handler-add.md) и [sale.delivery.handler.update](./delivery/handler/sale-delivery-handler-update.md).

#|
|| **Значение**
`тип` | **Описание** ||
|| **NAME**
[`string`](../data-types.md) | Название профиля обработчика службы доставки ||
|| **CODE**
[`string`](../data-types.md) | Символьный код профиля обработчика службы доставки ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание профиля обработчика службы доставки ||
|#

### sale_delivery_service

#|
|| **Значение**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор службы доставки.

Получить идентификаторы служб доставки можно с помощью метода [sale.delivery.getlist](./delivery/delivery/sale-delivery-get-list.md) ||
|| **PARENT_ID**
[`integer`](../data-types.md) | Идентификатор родительской службы доставки.

Получить идентификаторы служб доставки можно с помощью метода [sale.delivery.getlist](./delivery/delivery/sale-delivery-get-list.md) ||
|| **NAME**
[`string`](../data-types.md) | Название службы доставки ||
|| **CURRENCY**
[`string`](../data-types.md) | Символьный код валюты службы доставки ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание службы доставки ||
|| **SORT**
[`integer`](../data-types.md) | Сортировка ||
|| **ACTIVE**
[`string`](../data-types.md) | Признак активности службы доставки.

Возможные значения:

- `Y` — активна
- `N` — неактивна ||
|| **LOGOTYPE**
[`integer`](../data-types.md) | Идентификатор файла логотипа или `null` ||
|#

### sale_delivery_config_value_item

Значение настройки службы доставки. Массив таких объектов возвращает [sale.delivery.config.get](./delivery/delivery/sale-delivery-config-get.md) и принимает [sale.delivery.config.update](./delivery/delivery/sale-delivery-config-update.md) в параметре `CONFIG`.

#|
|| **Значение**
`тип` | **Описание** ||
|| **CODE**
[`string`](../data-types.md) | Символьный код настройки ||
|| **VALUE**
[`any`](../data-types.md) | Значение настройки ||
|#

### sale_delivery_extra_service

#|
|| **Значение**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор дополнительной услуги службы доставки. В ответе [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md) приходит строкой, например `"128"`.

Получить идентификаторы услуг службы доставки можно с помощью метода [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md) ||
|| **TYPE**
[`string`](../data-types.md) | Тип услуги.

Возможные значения:

- `enum` — список (выбор опции из заранее сформированного списка)
- `checkbox` — единичная услуга (например, доставка до двери)
- `quantity` — количественная услуга (например, требуемое количество грузчиков) ||
|| **NAME**
[`string`](../data-types.md) | Название услуги ||
|| **ACTIVE**
[`string`](../data-types.md) | Признак активности услуги.

Возможные значения:
- `Y` — активна
- `N` — неактивна ||
|| **CODE**
[`string`](../data-types.md) | Символьный код услуги ||
|| **SORT**
[`integer`](../data-types.md) | Сортировка. В ответе приходит строкой, например `"100"` ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание услуги ||
|| **PRICE**
[`double`](../data-types.md) | Стоимость услуги в валюте службы доставки или `null`. Приходит только у услуг типа **единичная услуга** (`checkbox`) и **количественная услуга** (`quantity`) ||
|| **ITEMS**
[`sale_delivery_extra_service_enum_item[]`](#sale_delivery_extra_service_enum_item) | Список доступных для выбора опций.

Поле актуально только для услуг типа **список** (`enum`) ||
|#

### sale_delivery_extra_service_enum_item

Вариант выбора дополнительной услуги типа **список** (`enum`). Приходит в поле `ITEMS` объекта [sale_delivery_extra_service](#sale_delivery_extra_service) в ответе [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md), передается в [sale.delivery.extra.service.add](./delivery/extra-service/sale-delivery-extra-service-add.md) и [sale.delivery.extra.service.update](./delivery/extra-service/sale-delivery-extra-service-update.md).

#|
|| **Значение**
`тип` | **Описание** ||
|| **TITLE**
[`string`](../data-types.md) | Название опции списка ||
|| **CODE**
[`string`](../data-types.md) | Символьный код опции списка ||
|| **PRICE**
[`double`](../data-types.md) | Стоимость услуги при выборе этой опции в валюте службы доставки или `null`, если стоимость не задана ||
|#

### sale_paysystem_handler

#|
|| **Значение**
`тип` | **Описание** ||
|| **ID**
[`string`](../data-types.md) | Идентификатор обработчика платежной системы. Приходит строкой, например `"1"` ||
|| **NAME**
[`string`](../data-types.md) | Название обработчика ||
|| **CODE**
[`string`](../data-types.md) | Код обработчика ||
|| **SORT**
[`string`](../data-types.md) | Сортировка. Приходит строкой, например `"100"` ||
|| **SETTINGS**
[`object`](../data-types.md) | Настройки обработчика. Структура соответствует указанной при добавлении обработчика через [sale.paysystem.handler.add](../pay-system/sale-pay-system-handler-add.md) в параметре `SETTINGS` ||
|#

### sale_paysystem

#|
|| **Значение**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор платежной системы. Это значение передают в `paySystemId` оплаты ||
|| **NAME**
[`string`](../data-types.md) | Название платежной системы ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание платежной системы ||
|| **XML_ID**
[`string`](../data-types.md) | Внешний идентификатор платежной системы ||
|| **PERSON_TYPE_ID**
[`sale_person_type.id`](#sale_person_type) | Идентификатор типа плательщика ||
|| **ACTION_FILE**
[`string`](../data-types.md) | Для платежных систем REST это код REST-обработчика, указанный при добавлении обработчика методом [sale.paysystem.handler.add](../pay-system/sale-pay-system-handler-add.md).

Для системных платежных систем это код системного обработчика платежной системы ||
|| **RESULT_FILE**
[`string`](../data-types.md) | Служебное поле старых обработчиков. Для платежных систем REST приходит `null` ||
|| **HAVE_PAYMENT**
[`string`](../data-types.md) | Служебный признак: у обработчика есть сценарий оплаты. Возможные значения: `Y`, `N`. Для платежных систем REST — `N` ||
|| **HAVE_ACTION**
[`string`](../data-types.md) | Служебный признак старых обработчиков: есть файл действия `action.php`. Возможные значения: `Y`, `N`. Для платежных систем REST — `N` ||
|| **HAVE_RESULT**
[`string`](../data-types.md) | Служебный признак: обработчик умеет проверять статус оплаты. Возможные значения: `Y`, `N`. Для платежных систем REST — `N` ||
|| **HAVE_PREPAY**
[`string`](../data-types.md) | Служебный признак: обработчик поддерживает предоплату. Возможные значения: `Y`, `N`. Для платежных систем REST — `N` ||
|| **HAVE_PRICE**
[`string`](../data-types.md) | Служебный признак: обработчик рассчитывает стоимость оплаты. Возможные значения: `Y`, `N`. Для платежных систем REST — `N` ||
|| **HAVE_RESULT_RECEIVE**
[`string`](../data-types.md) | Служебный признак: обработчик принимает уведомления платежного сервиса о результате оплаты. Возможные значения: `Y`, `N`. Для платежных систем REST — `Y` ||
|| **ACTIVE**
[`string`](../data-types.md) | Признак активности платежной системы. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **ENTITY_REGISTRY_TYPE**
[`string`](../data-types.md) | Привязка платежной системы:
- `ORDER` — значение для заказов магазина, сделок, смарт-процессов
- `CRM_INVOICE` — значение для счетов CRM
- `CRM_QUOTE` — значение для коммерческих предложений CRM ||
|| **NEW_WINDOW**
[`string`](../data-types.md) | Признак настройки «Открывать в новом окне». Возможные значения:
- `Y` — да
- `N` — нет ||
|| **ALLOW_EDIT_PAYMENT**
[`string`](../data-types.md) | Признак настройки «Разрешить автопересчет оплаты». Возможные значения:
- `Y` — да
- `N` — нет ||
|| **AUTO_CHANGE_1C**
[`string`](../data-types.md) | Признак настройки «Разрешить автоматическое изменение оплаты при импорте из 1С». Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CAN_PRINT_CHECK**
[`string`](../data-types.md) | Признак настройки «Разрешить печать чеков». Возможные значения:
- `Y` — да
- `N` — нет ||
|| **ENCODING**
[`string`](../data-types.md) | Настройка «Кодировка». Возможные значения: `windows-1251`, `utf-8`, `iso-8859-1`.

Для REST-обработчиков не используется ||
|| **IS_CASH**
[`string`](../data-types.md) | Тип оплаты. Возможные значения:
- `N` — безналичный
- `Y` — наличный
- `A` — эквайринговая операция ||
|| **PSA_NAME**
[`string`](../data-types.md) | Заголовок платежной системы ||
|| **PS_MODE**
[`string`](../data-types.md) | Режим работы платежной системы для обработчиков, поддерживающих несколько режимов работы ||
|| **SORT**
[`integer`](../data-types.md) | Сортировка ||
|| **TARIFF**
[`string`](../data-types.md) | Не используется ||
|#

### sale_cashbox_handler

#|
|| **Значение**
`тип` | **Описание** ||
|| **ID**
[`string`](../data-types.md) | Идентификатор обработчика кассы. Приходит строкой, например `"1"` ||
|| **NAME**
[`string`](../data-types.md) | Название обработчика ||
|| **CODE**
[`string`](../data-types.md) | Код обработчика ||
|| **SORT**
[`string`](../data-types.md) | Сортировка. Приходит строкой, например `"100"` ||
|| **SETTINGS**
[`object`](../data-types.md) | Настройки обработчика. Структура соответствует указанной при добавлении обработчика через [sale.cashbox.handler.add](./cashbox/sale-cashbox-handler-add.md) в параметре `SETTINGS` ||
|#

### sale_cashbox

#|
|| **Значение**
`тип` | **Описание** ||
|| **ID**
[`string`](../data-types.md) | Идентификатор кассы. Приходит строкой, например `"3"` ||
|| **NAME**
[`string`](../data-types.md) | Название кассы ||
|| **ENABLED**
[`string`](../data-types.md) | Доступность кассы. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **ACTIVE**
[`string`](../data-types.md) | Активность кассы. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **OFD**
[`string`](../data-types.md) | Код обработчика ОФД. Доступные обработчики ОФД:
- `bx_firstofd` — Первый ОФД
- `bx_platformaofd` — Платформа ОФД
- `bx_yarusofd` — ОФД ЯРУС
- `bx_taxcomofd` — Такском ОФД
- `bx_ofdruofd` — OFD.RU
- `bx_tenzorofd` — Тензор ОФД
- `bx_conturofd` — Контур ОФД ||
|| **EMAIL**
[`string`](../data-types.md) | Адрес электронной почты, на который будут отправляться уведомления в случае возникновения ошибок при печати чеков ||
|| **NUMBER_KKM**
[`string`](../data-types.md) | Внешний идентификатор кассы ||
|| **KKM_ID**
[`string`](../data-types.md) | Код модели ККМ, например `atol` ||
|| **DATE_CREATE**
[`datetime`](../data-types.md) | Дата создания кассы ||
|| **DATE_LAST_CHECK**
[`datetime`](../data-types.md) | Дата последнего чека или `null` ||
|| **SORT**
[`string`](../data-types.md) | Сортировка. Приходит строкой, например `"100"` ||
|| **USE_OFFLINE**
[`string`](../data-types.md) | Используется ли касса офлайн. Возможные значения:
- `Y` — да
- `N` — нет ||
|#

## Объекты, используемые в ответах

### rest_field_description

#|
|| **Значение**
`тип` | **Описание** ||
|| **isImmutable**
[`boolean`](../data-types.md) | Признак поля, которое нельзя изменить после создания.

Значение такого поля можно передать при создании объекта, но нельзя изменить при обновлении ||
|| **isReadOnly**
[`boolean`](../data-types.md) | Признак поля только для чтения.

Значение такого поля формирует Битрикс24, передавать его при добавлении и обновлении объекта не нужно ||
|| **isRequired**
[`boolean`](../data-types.md) | Признак обязательности поля для операций добавления или обновления ||
|| **type**
[`string`](../data-types.md) | Тип данных значений поля. Возможные значения:
- `integer`
- `double`
- `string`
- `char`
- `list`
- `text`
- `file`
- `date`
- `datetime`
- `datatype`
- `productproperty`
- `any` — формат значения зависит от других настроек, например от типа свойства ||
|| **fields**
[`object`](../data-types.md) | Описания вложенных полей в том же формате `rest_field_description`. Приходит у полей составного типа `datatype`, например у `settings` в ответе [sale.property.getFieldsByType](./property/sale-property-get-fields-by-type.md) ||
|#