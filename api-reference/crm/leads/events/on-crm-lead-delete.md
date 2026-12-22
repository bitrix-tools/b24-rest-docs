# Событие при удалении лида onCrmLeadDelete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь, для офлайн-событий нужны права администратора

Событие `ONCRMLEADDELETE` сработает при удалении лида вручную, методами [crm.lead.delete](../crm-lead-delete.md) и [crm.item.delete](../../universal/crm-item-delete.md) с `entityTypeId: 1` или методом REST 3.0 [crm.lead.delete](../../rest-v3/items/crm-entity-delete-rest-v3.md). Удаление в корзину тоже вызывает `ONCRMLEADDELETE`, окончательное удаление лида из корзины событие не вызывает.

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md).

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONCRMLEADDELETE",
    "event_handler_id": "711",
    "data": {
        "FIELDS": {
            "ID": "1000983"
        }
    },
    "ts": "1742807199",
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
[`string`](../../../data-types.md) | Символьный код события.

В данном случае — `ONCRMLEADDELETE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Идентификатор обработчика события ||
|| **data**
[`object`](../../../data-types.md) | Объект, содержащий информацию об удаленном лиде.

Содержит единственный ключ `FIELDS` ||
|| **data.FIELDS**
[`object`](../../../data-types.md) | Объект, содержащий идентификатор удаленного лида.

Структура описана [ниже](#fields) ||
|| **ts**
[`timestamp`](../../../data-types.md) | Дата и время отправки события из [очереди событий](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Объект, содержащий параметры авторизации и данные о Битрикс24, в котором произошло событие.

Структура описана [ниже](#auth) ||
|#

### Параметр FIELDS {#fields}

#|
|| **Параметр**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../data-types.md) | Идентификатор удаленного лида. В примере POST-запроса представлен строкой ||
|#

Событие передает только `ID` лида. К моменту обработки события лид уже удален: метод [crm.lead.get](../crm-lead-get.md) вернет ошибку `Not found`, а метод [crm.item.get](../../universal/crm-item-get.md) с `entityTypeId: 1` — ошибку `NOT_FOUND`. Нужные данные лида сохраняйте заранее, например при обработке [onCrmLeadAdd](./on-crm-lead-add.md) и [onCrmLeadUpdate](./on-crm-lead-update.md).

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-crm-lead-add.md)
- [{#T}](./on-crm-lead-update.md)
- [{#T}](../crm-lead-get.md)
- [{#T}](../../universal/crm-item-get.md)