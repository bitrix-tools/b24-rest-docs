# Событие при изменении набора значений для пользовательского поля списочного типа onCrmRequisiteUserFieldSetEnumValues

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

Событие `onCrmRequisiteUserFieldSetEnumValues` вызывается, когда меняется набор значений пользовательского поля реквизита типа «Список»: добавляют, переименовывают или удаляют вариант. Это происходит вручную или при передаче параметра `LIST` в метод [crm.requisite.userfield.update](../user-fields/crm-requisite-userfield-update.md). Новый набор значений возвращает метод [crm.requisite.userfield.get](../user-fields/crm-requisite-userfield-get.md) в поле `LIST`.

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONCRMREQUISITEUSERFIELDSETENUMVALUES",
    "event_handler_id": "691",
    "data": {
        "FIELDS": {
            "ID": 5157,
            "ENTITY_ID": "CRM_REQUISITE",
            "FIELD_NAME": "UF_CRM_1698325419"
        }
    },
    "ts": "1466439714",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "crm",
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

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Параметр**
`тип` | **Описание** ||
|| **event***
[`string`](../../../data-types.md) | Символьный код события.

В данном случае — `ONCRMREQUISITEUSERFIELDSETENUMVALUES`. Имя события приходит в верхнем регистре, даже если при подписке его передали как `onCrmRequisiteUserFieldSetEnumValues` ||
|| **event_handler_id***
[`integer`](../../../data-types.md) | Идентификатор обработчика события ||
|| **data***
[`object`](../../../data-types.md) | Объект, содержащий данные пользовательского поля реквизита, для которого был изменен набор значений.

Содержит единственный ключ `FIELDS` ||
|| **data.FIELDS***
[`object`](../../../data-types.md) | Объект, содержащий поля пользовательского поля реквизита, для которого был изменен набор значений.

Структура описана [ниже](#fields) ||
|| **ts***
[`timestamp`](../../../data-types.md) | Дата и время отправки события из [очереди событий](../../../events/index.md) ||
|| **auth***
[`object`](../../../data-types.md) | Объект, содержащий параметры авторизации и данные о портале, на котором произошло событие.

Структура описана [ниже](#auth) ||
|#

### Параметр FIELDS {#fields}

#|
|| **Параметр**
`тип` | **Описание** ||
|| **ID***
[`integer`](../../../data-types.md) | Идентификатор поля, у которого изменен набор значений, например `5157`. Передайте его в параметр `id` метода [crm.requisite.userfield.get](../user-fields/crm-requisite-userfield-get.md), чтобы получить новый набор значений ||
|| **ENTITY_ID***
[`string`](../../../data-types.md) | Символьный идентификатор объекта, к которому относится поле. Для реквизитов всегда `CRM_REQUISITE` ||
|| **FIELD_NAME***
[`string`](../../../data-types.md) | Код поля, у которого изменен набор значений, например `UF_CRM_1698325419` ||
|#

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./on-crm-address-register.md)
- [{#T}](./on-crm-address-unregister.md)
- [{#T}](./on-crm-requisite-add.md)
- [{#T}](./on-crm-requisite-update.md)
- [{#T}](./on-crm-requisite-delete.md)
- [{#T}](./on-crm-requisite-user-field-add.md)
- [{#T}](./on-crm-requisite-user-field-update.md)
- [{#T}](./on-crm-requisite-user-field-delete.md)
- [{#T}](./on-crm-bank-detail-add.md)
- [{#T}](./on-crm-bank-detail-update.md)
- [{#T}](./on-crm-bank-detail-delete.md)