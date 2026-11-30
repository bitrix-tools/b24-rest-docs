# При удалении значения свойства заказа из базы OnPropertyValueDeleted

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

Событие `OnPropertyValueDeleted` вызывается при удалении значения свойства заказа из базы вручную, методом [sale.propertyvalue.delete](../property-value/sale-property-value-delete.md) или вместе с заказом.

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONPROPERTYVALUEDELETED",
    "event_handler_id": 1,
    "data": {
        "FIELDS": {
            "ID": 300
        }
    },
    "ts": 1714649632,
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": 3600,
        "scope": "sale",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix24.tech/rest/",
        "status": "F",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "a223c6b3710f85df22e9377d6c4f7553",
        "refresh_token": "4s386p3q0tr8dy89xvmt96234v3dljg8",
        "application_token": "51856fefc120afa4b628cc82d3935cce"
    }
}
```

## Параметры

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **event***
[`string`](../../data-types.md) | Символьный код события.

В данном случае — `ONPROPERTYVALUEDELETED` ||
|| **event_handler_id***
[`integer`](../../data-types.md) | Идентификатор обработчика события ||
|| **data***
[`object`](../../data-types.md) | Объект, содержащий информацию об удаленном значении свойства заказа.

Структура описана [ниже](#data) ||
|| **ts***
[`timestamp`](../../data-types.md) | Дата и время отправки события из [очереди событий](../../events/index.md) ||
|| **auth***
[`object`](../../data-types.md) | Объект с параметрами авторизации и данными о портале, на котором произошло событие.

Структура описана [ниже](#auth) ||
|#

### Параметр data {#data}

#|
|| **Название**
`тип` | **Описание** ||
|| **FIELDS***
[`object`](../../data-types.md) | Объект со свойством `ID`, содержащим идентификатор значения свойства заказа.

Структура описана [ниже](#fields) ||
|#

#### Параметр FIELDS {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`sale_order_property_value.id`](../data-types.md#sale_order_property_value) | Идентификатор удаленного значения свойства заказа. Значение уже удалено, поэтому метод [sale.propertyvalue.get](../property-value/sale-property-value-get.md) не вернет данные. Если обработчику нужны поля значения, сохраняйте их заранее, например по событию [OnPropertyValueEntitySaved](./on-property-value-entity-saved.md) ||
|#

### Параметр auth {#auth}

{% include notitle [Параметр auth](../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../events/index.md)
- [{#T}](../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-property-value-entity-saved.md)
- [{#T}](./on-order-deleted.md)
