# Товары

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note warning "" %}

**DEPRECATED**

Развитие методов crm.product.* и crm.product.property.* остановлено.
Используйте раздел [Товары (`catalog.product.*`)](../../../catalog/product/index.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: зависит от метода

#|
|| **Метод** | **Описание** ||
|| [crm.product.add](./crm-product-add.md) | Создает новый товар ||
|| [crm.product.delete](./crm-product-delete.md) | Удаляет товар ||
|| [crm.product.fields](./crm-product-fields.md) | Возвращает описание полей товара ||
|| [crm.product.get](./crm-product-get.md) | Возвращает товар по идентификатору ||
|| [crm.product.list](./crm-product-list.md) | Возвращает список товаров по фильтру ||
|| [crm.product.update](./crm-product-update.md) | Обновляет существующий товар ||
|| [crm.product.property.types](./crm-product-property-types.md) | Возвращает список типов свойств товаров ||
|| [crm.product.property.fields](./crm-product-property-fields.md) | Возвращает описание полей для свойств товаров ||
|| [crm.product.property.settings.fields](./crm-product-property-settings-fields.md) | Возвращает описание полей дополнительных настроек свойства товаров пользовательского типа ||
|| [crm.product.property.enumeration.fields](./crm-product-property-enumeration-fields.md) | Возвращает описание полей элемента свойства товаров списочного типа ||
|| [crm.product.property.add](./crm-product-property-add.md) | Создает новое свойство товаров ||
|| [crm.product.property.get](./crm-product-property-get.md) | Возвращает свойство товаров по идентификатору ||
|| [crm.product.property.list](./crm-product-property-list.md) | Возвращает список свойств товаров ||
|| [crm.product.property.update](./crm-product-property-update.md) | Обновляет существующее свойство товаров ||
|| [crm.product.property.delete](./crm-product-property-delete.md) | Удаляет свойство товаров ||
|#

Общий список **событий товаров** приведен в статье [События](./events-custom/index.md).

