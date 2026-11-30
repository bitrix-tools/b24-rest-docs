# Событие при изменении набора значений для пользовательского поля списочного типа onCrmDealUserFieldSetEnumValues

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

Событие `onCrmDealUserFieldSetEnumValues` сработает при сохранении набора значений пользовательского поля типа `enumeration` (список):

- при добавлении такого поля вручную или методом [crm.deal.userfield.add](../crm-deal-userfield-add.md)
- при изменении списка вручную или методом [crm.deal.userfield.update](../crm-deal-userfield-update.md) с параметром `LIST`

Событие приходит вместе с [onCrmDealUserFieldAdd](./on-crm-deal-user-field-add.md) или [onCrmDealUserFieldUpdate](./on-crm-deal-user-field-update.md). Битрикс24 отправляет его при каждом сохранении списка, даже если значения не изменились.

Событие относится к набору значений в настройке поля списочного типа, а не к выбранному значению этого поля в конкретной сделке.

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONCRMDEALUSERFIELDSETENUMVALUES",
    "event_handler_id": "665",
    "data": {
        "FIELDS": {
            "ID": "6947",
            "ENTITY_ID": "CRM_DEAL",
            "FIELD_NAME": "UF_CRM_1736930561"
        }
    },
    "ts": "1736944167",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "crm",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix24.tech/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "a223c6b3710f85df22e9377d6c4f7553",
        "application_token": "51856fefc120afa4b628cc82d3935cce"
    }
}
```

#|
|| **Параметр**
`тип` | **Описание** ||
|| **event**
[`string`](../../../../data-types.md) | Символьный код события.

В данном случае — `ONCRMDEALUSERFIELDSETENUMVALUES` ||
|| **event_handler_id**
[`integer`](../../../../data-types.md) | Идентификатор обработчика события ||
|| **data**
[`object`](../../../../data-types.md) | Объект, содержащий информацию о пользовательском поле списочного типа.

Содержит единственный ключ `FIELDS` ||
|| **data.FIELDS**
[`object`](../../../../data-types.md) | Объект с идентификатором и кодом пользовательского поля списочного типа.

Структура описана [ниже](#fields) ||
|| **ts**
[`timestamp`](../../../../data-types.md) | Дата и время отправки события из [очереди событий](../../../../events/index.md) ||
|| **auth**
[`object`](../../../../data-types.md) | Объект, содержащий параметры авторизации и данные о портале, на котором произошло событие.

Структура описана [ниже](#auth) ||
|#

### Параметр FIELDS {#fields}

#|
|| **Параметр**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../../data-types.md) | Идентификатор пользовательского поля списочного типа ||
|| **ENTITY_ID**
[`string`](../../../../data-types.md) | Символьный код объекта, к которому относится поле. В данном случае — `CRM_DEAL` ||
|| **FIELD_NAME**
[`string`](../../../../data-types.md) | Код пользовательского поля с префиксом `UF_CRM_` ||
|#

Набор значений списка в событие не передается. Чтобы получить актуальный набор значений, вызовите метод [crm.deal.userfield.get](../crm-deal-userfield-get.md) с `ID` из события — значения вернутся в ключе `LIST`.

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../../events/index.md)
- [{#T}](../../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-crm-deal-user-field-add.md)
- [{#T}](./on-crm-deal-user-field-update.md)
- [{#T}](./on-crm-deal-user-field-delete.md)
