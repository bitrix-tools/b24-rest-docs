# Разделы товаров: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note warning "" %}

**DEPRECATED**

Развитие методов crm.productsection.* остановлено.
Используйте раздел [Разделы каталога (`catalog.section.*`)](../../../catalog/section/index.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

#|
|| **Метод** | **Описание** ||
|| [crm.productsection.add](./crm-product-section-add.md) | Создаёт новый раздел товаров. ||
|| [crm.productsection.delete](./crm-product-section-delete.md) | Удаляет раздел товаров. ||
|| [crm.productsection.fields](./crm-product-section-fields.md) | Возвращает описание полей раздела товара. ||
|| [crm.productsection.get](./crm-product-section-get.md) | Возвращает раздел товаров по идентификатору. ||
|| [crm.productsection.list](./crm-product-section-list.md) | Возвращает список разделов товаров по фильтру. ||
|| [crm.productsection.update](./crm-product-section-update.md) | Обновляет существующий раздел товаров. ||
|#


