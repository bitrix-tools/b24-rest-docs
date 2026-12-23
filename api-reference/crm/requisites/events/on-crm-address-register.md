# Событие при регистрации адреса onCrmAddressRegister

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

Событие `onCrmAddressRegister` вызывается при добавлении или изменении адреса вручную или методами [crm.address.add](../addresses/crm-address-add.md) и [crm.address.update](../addresses/crm-address-update.md). В обработчик приходит составной ключ адреса без его полей. Чтобы получить адрес, замените коды `TYPE_ID` и `ENTITY_TYPE_ID` числами и передайте ключ в фильтр метода [crm.address.list](../addresses/crm-address-list.md). По событию нельзя понять, адрес добавлен или изменен.

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONCRMADDRESSREGISTER",
    "event_handler_id": "691",
    "data": {
        "FIELDS": {
            "TYPE_ID": "PRIMARY",
            "ENTITY_TYPE_ID": "REQUISITE",
            "ENTITY_ID": 1,
            "ANCHOR_ID": 17192,
            "ANCHOR_TYPE_ID": "CONTACT"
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

В данном случае — `ONCRMADDRESSREGISTER`. Имя события приходит в верхнем регистре, даже если при подписке его передали как `onCrmAddressRegister` ||
|| **event_handler_id***
[`integer`](../../../data-types.md) | Идентификатор обработчика события ||
|| **data***
[`object`](../../../data-types.md) | Объект, содержащий данные зарегистрированного адреса.

Содержит единственный ключ `FIELDS` ||
|| **data.FIELDS***
[`object`](../../../data-types.md) | Объект, содержащий поля зарегистрированного адреса.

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
|| **TYPE_ID***
[`string`](../../../data-types.md) | Тип адреса символьным кодом, например `PRIMARY`.

Методы [crm.address.*](../addresses/index.md) принимают тип адреса числом. Соответствие кодов и чисел:
- `PRIMARY` — `1`
- `SECONDARY` — `2`
- `THIRD` — `3`
- `HOME` — `4`
- `WORK` — `5`
- `REGISTERED` — `6`
- `CUSTOM` — `7`
- `POST` — `8`
- `BENEFICIARY` — `9`
- `BANK` — `10`
- `DELIVERY` — `11`
- `BILLING` — `12`

Названия типов по числовым идентификаторам возвращает метод [crm.enum.addresstype](../../auxiliary/enum/crm-enum-address-type.md)
||
|| **ENTITY_TYPE_ID***
[`string`](../../../data-types.md) | Тип родительского объекта символьным кодом, например `REQUISITE` — реквизит или `LEAD` — лид.

Числовой идентификатор типа, который нужен методам [crm.address.*](../addresses/index.md), можно найти по коду в поле `SYMBOL_CODE` ответа метода [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md): `REQUISITE` — `8`, `LEAD` — `1`.

Адреса привязывают к реквизитам или лидам, а реквизиты — к компаниям или контактам. На некоторых старых порталах техподдержка включала прежний режим, в котором адрес привязан напрямую к контакту или компании: там придут коды `CONTACT` и `COMPANY`
||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Идентификатор родительского объекта ||
|| **ANCHOR_ID***
[`integer`](../../../data-types.md) | Идентификатор основного родительского объекта.

Это поле для служебного использования. Значение заполняется автоматически при добавлении адреса.

В этом поле содержится идентификатор родительского объекта реквизита (компании или контакта), если адрес привязан к реквизиту. Если адрес привязан к лиду, то этим значением будет идентификатор лида
||
|| **ANCHOR_TYPE_ID***
[`string`](../../../data-types.md) | Тип основного родительского объекта символьным кодом: `CONTACT`, `COMPANY` или `LEAD`.

Это поле для служебного использования. Значение заполняется автоматически при добавлении адреса.

Числовой идентификатор типа можно найти по коду в поле `SYMBOL_CODE` ответа метода [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md).

Для адреса реквизита здесь тип владельца реквизита — `COMPANY` или `CONTACT`. Для адреса лида — `LEAD`
||
|#

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../../_includes/auth-params-in-events.md) %}

## Продолжите изучение

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./on-crm-address-unregister.md)
- [{#T}](./on-crm-requisite-add.md)
- [{#T}](./on-crm-requisite-update.md)
- [{#T}](./on-crm-requisite-delete.md)
- [{#T}](./on-crm-requisite-user-field-add.md)
- [{#T}](./on-crm-requisite-user-field-set-enum-values.md)
- [{#T}](./on-crm-requisite-user-field-update.md)
- [{#T}](./on-crm-requisite-user-field-delete.md)
- [{#T}](./on-crm-bank-detail-add.md)
- [{#T}](./on-crm-bank-detail-update.md)
- [{#T}](./on-crm-bank-detail-delete.md)
