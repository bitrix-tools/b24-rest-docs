# Пользовательские поля реквизитов CRM: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Пользовательские поля реквизитов дополняют стандартный набор полей реквизита собственными данными интеграции или бизнеса.

Общие правила работы с пользовательскими полями описаны на странице [Пользовательские поля в CRM](../../universal/user-defined-fields/index.md).

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Пользовательские поля в CRM](https://helpdesk.bitrix24.ru/open/22048980/)

## Как начать работу

1. Выберите тип данных `USER_TYPE_ID` из раздела [Типы данных](#types)
2. Создайте поле методом [crm.requisite.userfield.add](./crm-requisite-userfield-add.md). Передайте `FIELD_NAME`, например `CONTRACT_NUMBER`: префикс `UF_CRM_` метод добавит сам
3. Добавьте поле в нужные шаблоны реквизитов методом [crm.requisite.preset.field.add](../presets/fields/crm-requisite-preset-field-add.md), чтобы оно появилось в форме реквизита
4. Заполняйте значение поля в реквизитах методами [crm.requisite.add](../universal/crm-requisite-add.md) и [crm.requisite.update](../universal/crm-requisite-update.md)
5. Получите список полей методом [crm.requisite.userfield.list](./crm-requisite-userfield-list.md), измените или удалите поле методами [crm.requisite.userfield.update](./crm-requisite-userfield-update.md) и [crm.requisite.userfield.delete](./crm-requisite-userfield-delete.md)

## Связь с другими объектами

Пользовательское поле реквизита связано с шаблонами реквизитов и с самими реквизитами контактов и компаний.

**Шаблон реквизитов.** Созданное поле доступно всем реквизитам, но в форме реквизита показываются только поля его шаблона. Чтобы поле появилось в форме, добавьте его в шаблон методом [crm.requisite.preset.field.add](../presets/fields/crm-requisite-preset-field-add.md): в параметре `FIELD_NAME` передайте код поля, например `UF_CRM_CONTRACT_NUMBER`. Список полей, которые еще можно добавить в шаблон, возвращает метод [crm.requisite.preset.field.availabletoadd](../presets/fields/crm-requisite-preset-field-available-to-add.md). Идентификатор шаблона возвращает метод [crm.requisite.preset.list](../presets/crm-requisite-preset-list.md).

**Реквизит.** Значение пользовательского поля хранится в реквизите под ключом `FIELD_NAME`. Передавайте его в `fields` методов [crm.requisite.add](../universal/crm-requisite-add.md) и [crm.requisite.update](../universal/crm-requisite-update.md), например `{"UF_CRM_CONTRACT_NUMBER": "Д-15/2026"}`. Получить значения можно методом [crm.requisite.list](../universal/crm-requisite-list.md) с `select: ["ID", "UF_*"]`. При удалении поля методом [crm.requisite.userfield.delete](./crm-requisite-userfield-delete.md) его значения удаляются из всех реквизитов.

## Идентификаторы пользовательского поля

- `ID` — идентификатор пользовательского поля, например `235`. Его возвращают методы [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) и [crm.requisite.userfield.list](./crm-requisite-userfield-list.md), он нужен для методов `get`, `update` и `delete`
- `ENTITY_ID` — идентификатор объекта, к которому относится пользовательское поле. Для реквизитов всегда `CRM_REQUISITE`, метод add записывает его сам
- `FIELD_NAME` — символьный код пользовательского поля с префиксом `UF_CRM_`, например `UF_CRM_CONTRACT_NUMBER`. По этому коду поле добавляется в шаблон и заполняется в реквизите. Длина кода вместе с префиксом — не больше 50 символов
- `USER_TYPE_ID` — тип данных пользовательского поля. Тип и код нельзя изменить после создания поля

### Типы данных {#types}

Для реквизитов используйте один из четырех [типов пользовательских полей](../../universal/user-defined-fields/crm-userfield-types.md): `string`, `boolean`, `double` или `datetime`. Только эти типы можно выбрать при создании поля в настройках шаблона реквизитов, и только их значения Битрикс24 форматирует при выводе реквизитов в списках и при экспорте контактов и компаний.

Метод [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) принимает и другие типы, например `integer` или `enumeration`, и такое поле можно добавить в шаблон. Но в списках и при экспорте его значение выводится в том виде, в каком хранится: у поля `enumeration` — идентификатор варианта, а не его название.

## Поля, описывающие пользовательское поле реквизита

Обязательные при создании поля отмечены `*`. Значения по умолчанию и правила передачи описаны на странице метода [crm.requisite.userfield.add](./crm-requisite-userfield-add.md).

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../data-types.md) | Идентификатор пользовательского поля ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Идентификатор объекта, к которому относится пользовательское поле. Для реквизитов это всегда `CRM_REQUISITE` ||
|| **FIELD_NAME***
[`string`](../../../data-types.md) | Символьный код. Для реквизитов всегда начинается с префикса `UF_CRM_` ||
|| **USER_TYPE_ID***
[`string`](../../../data-types.md) | Тип данных. Какие типы использовать для реквизитов, описано в разделе [Типы данных](#types) ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний код поля для обмена с внешними системами ||
|| **SORT**
[`integer`](../../../data-types.md) | Порядок сортировки поля ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Признак множественности. Возможные значения:
- `Y` — да
- `N` — нет
||
|| **MANDATORY**
[`char`](../../../data-types.md) | Признак обязательности. Возможные значения:
- `Y` — да
- `N` — нет
||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Показывать ли в фильтре списка. Возможные значения:
- `N` — не показывать
- `I` — точное совпадение
- `E` — маска
- `S` — подстрока
||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Показывать ли в списке. Возможные значения:
- `Y` — да
- `N` — нет
||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Разрешать ли редактирование пользователем. Возможные значения:
- `Y` — да
- `N` — нет
||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения:
- `Y` — да
- `N` — нет
||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подпись в форме редактирования: строка для всех языков или объект вида `{"ru": "Номер договора", "en": "Contract number"}` ||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Заголовок колонки в списке. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подпись поля в фильтре. Формат как у `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Сообщение об ошибке при заполнении. Формат как у `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подсказка к полю. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element`](../../../data-types.md#uf_enum_element) | Элементы списка. Подробное описание полей элемента доступно на странице [{#T}](../../universal/user-defined-fields/crm-userfield-enumeration-fields.md) ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Дополнительные настройки, которые зависят от типа поля. Подробное описание настроек доступно на странице [{#T}](../../universal/user-defined-fields/crm-userfield-settings-fields.md) ||
|#

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: в зависимости от метода — читать поля может пользователь с правом на чтение реквизитов, изменять их состав — администратор CRM

#|
|| **Метод** | **Описание** ||
|| [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) | Создает пользовательское поле реквизита ||
|| [crm.requisite.userfield.update](./crm-requisite-userfield-update.md) | Изменяет пользовательское поле реквизита ||
|| [crm.requisite.userfield.get](./crm-requisite-userfield-get.md) | Возвращает пользовательское поле реквизита по идентификатору ||
|| [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) | Возвращает список пользовательских полей реквизита по фильтру ||
|| [crm.requisite.userfield.delete](./crm-requisite-userfield-delete.md) | Удаляет пользовательское поле реквизита ||
|#
