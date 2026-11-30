# Услуги: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Услуги — это нематериальные товары: консультации, работы или действия. Они могут использоваться в объектах CRM и быть связаны с физическими товарами.

Методы услуг есть в двух версиях API: REST 2 и [REST 3.0](../../../rest-v3.md). В таблице методов REST 3.0 помечены как `v 3.0`. Чем различаются версии, описано в разделах [Особенности методов REST 2](#rest2) и [Услуги в REST 3.0](#rest3).

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Услуги в CRM](https://helpdesk.bitrix24.ru/open/16560760/)

## Как начать работу

1. Получите идентификатор торгового каталога методом [catalog.catalog.list](../../catalog/catalog-catalog-list.md)
2. Если нужно распределить услуги по разделам, создайте разделы методами [catalog.section.*](../../section/index.md)
3. Создайте услугу методом [catalog.product.service.add](./catalog-product-service-add.md)
4. При необходимости добавьте изображения методом [catalog.productImage.add](../../product-image/catalog-product-image-add.md)
5. Укажите цену услуги методами [catalog.price.*](../../price/index.md)

## Связь услуг с другими объектами

**Торговый каталог.** Услуга должна быть привязана к конкретному торговому каталогу. Получить идентификаторы доступных торговых каталогов можно с помощью метода [catalog.catalog.list](../../catalog/catalog-catalog-list.md).

**Разделы торгового каталога.** Услуги обычно распределены по разделам. Чтобы создать и управлять разделами, используйте группу методов [catalog.section.\*](../../section/index.md).

**Изображения.** Услуга может содержать изображения: для анонса, детальное, дополнительное. Чтобы добавить изображения, используйте методы [catalog.productImage.\*](../../product-image/index.md), чтобы скачать — метод [catalog.product.service.download](./catalog-product-service-download.md).

**Единицы измерения.** Для услуги выбирают единицу измерения, например часы для консультаций. Добавить или изменить единицу измерения можно с помощью методов [catalog.measure.\*](../../measure/index.md).

**НДС.** Ставку НДС можно задать для каждой услуги отдельно. Работать со ставками можно через методы [catalog.vat.\*](../../vat/index.md).

**Пользователь.** В каждой услуге хранятся идентификаторы пользователей, которые ее создали и изменили. Информацию о пользователе можно получить методами [user.get](../../../user/user-get.md) и [user.search](../../../user/user-search.md).

**Свойства товаров и вариаций.** Услуги имеют свойства, которые отличают их друг от друга. Это могут быть тип услуги, срок выполнения или статус услуги. Работать со свойствами можно с помощью методов [catalog.productProperty.\*](../../product-property/index.md).

**CRM.** Услуги связаны с CRM следующим образом:

- услугу можно добавить в список товаров [лида](../../../crm/leads/index.md), [сделки](../../../crm/deals/index.md), [счета](../../../crm/universal/invoice.md), [смарт-процесса](../../../crm/universal/index.md) и [предложения](../../../crm/quote/index.md)
- [лиды](../../../crm/leads/index.md), [сделки](../../../crm/deals/index.md), [смарт-процессы](../../../crm/universal/index.md), [счета](../../../crm/universal/invoice.md), [контакты](../../../crm/contacts/index.md) и [компании](../../../crm/companies/index.md) можно указать в услугах с помощью свойства типа «Привязка к элементам CRM»

**Корзина заказа.** Услугу можно добавить, изменить или удалить из корзины с помощью группы методов [sale.basketitem.\*](../../../sale/basket-item/index.md).

## Особенности методов REST 2 {#rest2}

- Методы [catalog.product.service.update](./catalog-product-service-update.md) и [catalog.product.service.delete](./catalog-product-service-delete.md) не проверяют тип товара: с идентификатором простого товара они изменят или удалят этот товар. Проверяйте идентификатор методом [catalog.product.service.get](./catalog-product-service-get.md): для товара другого типа он возвращает пустой массив
- Даты активности `dateActiveFrom` и `dateActiveTo` задать нельзя: строка в любом формате вызывает ошибку формата даты

## Услуги в REST 3.0 {#rest3}

В [REST 3.0](../../../rest-v3.md) для услуг есть методы добавления, изменения, получения, удаления, скачивания файлов и методы получения схемы полей `catalog.product.service.field.list` и `catalog.product.service.field.get`. Методы, которые есть в обеих версиях API, помечены в таблице как `v 3.0`. Общие особенности методов товаров новой версии описаны в [обзоре товаров](../index.md).

Метод [catalog.product.service.add](./catalog-product-service-add-rest-v3.md) сам присваивает услуге тип `7`, передавать тип не нужно.

## Обзор методов {#all-methods}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: пользователь с правом «Просмотр каталога товаров», «Просмотр товаров каталога» или «Изменение цены продажи товара» и правами на инфоблок каталога. Для добавления, изменения и удаления нужны также права «Создание товара», «Редактирование товара» или «Удаление товара»

#|
|| **Метод** | **Описание** ||
|| [catalog.product.service.add](./catalog-product-service-add.md) | Добавляет услугу ||
|| [catalog.product.service.add](./catalog-product-service-add-rest-v3.md) | Добавляет услугу v 3.0 ||
|| [catalog.product.service.update](./catalog-product-service-update.md) | Обновляет поля услуги ||
|| [catalog.product.service.update](./catalog-product-service-update-rest-v3.md) | Обновляет поля услуги v 3.0 ||
|| [catalog.product.service.get](./catalog-product-service-get.md) | Возвращает значения полей услуги по идентификатору ||
|| [catalog.product.service.get](./catalog-product-service-get-rest-v3.md) | Возвращает значения полей услуги по идентификатору v 3.0 ||
|| [catalog.product.service.list](./catalog-product-service-list.md) | Возвращает список услуг по фильтру ||
|| [catalog.product.service.list](./catalog-product-service-list-rest-v3.md) | Возвращает список услуг по фильтру v 3.0 ||
|| [catalog.product.service.download](./catalog-product-service-download.md) | Скачивает файлы услуги по переданным параметрам ||
|| [catalog.product.service.download](./catalog-product-service-download-rest-v3.md) | Скачивает файлы услуги по переданным параметрам v 3.0 ||
|| [catalog.product.service.delete](./catalog-product-service-delete.md) | Удаляет услугу ||
|| [catalog.product.service.delete](./catalog-product-service-delete-rest-v3.md) | Удаляет услугу v 3.0 ||
|| [catalog.product.service.getFieldsByFilter](./catalog-product-service-get-fields-by-filter.md) | Возвращает поля услуги по фильтру ||
|| [catalog.product.service.field.list](./catalog-product-service-field-list.md) | Возвращает список полей услуги v 3.0 ||
|| [catalog.product.service.field.get](./catalog-product-service-field-get.md) | Возвращает описание поля услуги ||
|#
