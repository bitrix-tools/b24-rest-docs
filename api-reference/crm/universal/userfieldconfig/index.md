# Настройки пользовательских полей: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Методы `userfieldconfig.*` управляют пользовательскими полями: возвращают доступные типы полей, создают поле для нужного объекта, читают его настройки, обновляют параметры и удаляют поле.

Во всех методах передается `moduleId`: по нему метод определяет модуль, к объектам которого относятся поля, и права доступа. Поэтому приложению нужен scope `userfieldconfig` и scope модуля из `moduleId`, например `crm` или `rpa`. Подробнее — в разделе [Ограничения раздела](#limits).

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Пользовательские поля в CRM](https://helpdesk.bitrix24.ru/open/22048980/)

## Как начать работу

1. Определите `moduleId` и формат `entityId` для нужного объекта.
2. Получите доступные типы полей через [userfieldconfig.getTypes](./userfieldconfig-get-types.md).
3. Создайте поле методом [userfieldconfig.add](./userfieldconfig-add.md).
4. Получите список настроек пользовательских полей через [userfieldconfig.list](./userfieldconfig-list.md) или настройки конкретного поля через [userfieldconfig.get](./userfieldconfig-get.md).
5. При необходимости измените или удалите поле методами [userfieldconfig.update](./userfieldconfig-update.md) и [userfieldconfig.delete](./userfieldconfig-delete.md).

## Связь с другими объектами

**CRM.** Связь полей с объектами CRM задается парой `moduleId=crm` и `entityId` конкретного CRM-объекта. Для смарт-процессов получите `ID` методом [crm.type.list](../user-defined-object-types/crm-type-list.md), затем передайте `entityId`. Для остальных объектов, например лидов, контактов, компаний, используйте фиксированные идентификаторы.

**RPA.** При работе с процессами Роботизации бизнеса используйте `moduleId=rpa`. В `entityId` передавайте идентификатор процесса.

{% note info "" %}

Методы `userfieldconfig.*` работают и в других модулях, если модуль поддерживает пользовательские поля. Например, для складского учета используется `moduleId=catalog` и формат `entityId` для документов склада. Подробности смотрите в разделе [Пользовательские поля документов складского учета](../../../catalog/userfield-document/index.md).

{% endnote %}

## Идентификаторы entityId {#entity-id}

Принадлежность поля к объекту задается значением `entityId`.

### CRM с фиксированными идентификаторами

- `CRM_LEAD` — лид
- `CRM_CONTACT` — контакт
- `CRM_COMPANY` — компания
- `CRM_DEAL` — сделка
- `CRM_QUOTE` — предложение
- `CRM_INVOICE` — счет
- `CRM_SMART_INVOICE` — новый счет
- `CRM_REQUISITE` — реквизит
- `CRM_SMART_DOCUMENT` — документ CRM
- `CRM_SMART_B2E_DOC` — документ КЭДО

### CRM смарт-процессы

Для смарт-процесса используется формат `CRM_{id}`, где `id` — ключ `id` из результата метода [crm.type.list](../user-defined-object-types/crm-type-list.md). Это не `entityTypeId`: у смарт-процесса с `id = 13` и `entityTypeId = 156` значение `entityId` будет `CRM_13`.

### RPA

В модуле `rpa` используется формат `RPA_{id}`, где `id` — идентификатор процесса.

## Ограничения раздела {#limits}

* **Модуль.** Методы работают только с модулями, которые поддерживают настройки пользовательских полей: `crm`, `rpa`, `catalog`, `imopenlines` и `sign`. Для другого `moduleId`, например `tasks`, методы вернут ошибку `No settings for UserFieldAccess`
* **Scope.** Кроме scope `userfieldconfig` нужен scope модуля из `moduleId`. Если его нет, методы вернут ошибку `insufficient_scope` с текстом `The current method required more scopes. (crm)`, где в скобках — недостающий scope
* **Объект и модуль.** `entityId` должен относиться к модулю из `moduleId`. Поле CRM нельзя прочитать, изменить или удалить с `moduleId=rpa`: методы вернут ошибку о нехватке прав, как для поля, которого нет. Метод [userfieldconfig.list](./userfieldconfig-list.md) с `entityId` чужого модуля в фильтре тоже вернет ошибку прав
* **Код поля.** `fieldName` должен начинаться с `UF_{entityId}_`, например `UF_CRM_19_COLOR` для `entityId` = `CRM_19`. Иначе метод [userfieldconfig.add](./userfieldconfig-add.md) вернет ошибку `Некорректный код поля`
* **Неизменяемые параметры.** Код, тип, объект и множественность поля после создания не меняются. Метод [userfieldconfig.update](./userfieldconfig-update.md) молча пропускает их и не возвращает ошибку
* **Типы полей.** Часть типов в модуле создать нельзя, например `video` в CRM. Доступные типы для объекта возвращает метод [userfieldconfig.getTypes](./userfieldconfig-get-types.md) с параметром `entityId`
* **Список.** Метод [userfieldconfig.list](./userfieldconfig-list.md) возвращает до 50 полей за запрос, следующую страницу запрашивайте с параметром `start`

Тексты ошибок и их коды перечислены на страницах методов.

{% note tip "Частые кейсы и сценарии" %}

- [Как создать пользовательское поле в смарт-процессе](../../../../tutorials/field-types/how-to-add-user-field-to-spa.md)

{% endnote %}

## Обзор методов {#all-methods}

> Scope: [`userfieldconfig`](../../../scopes/permissions.md), scope модуля из `moduleId` (например, [`crm`](../../../scopes/permissions.md))
>
> Кто может выполнять метод: в зависимости от метода

#|
|| **Метод** | **Описание** ||
|| [userfieldconfig.add](./userfieldconfig-add.md) | Создает пользовательское поле ||
|| [userfieldconfig.update](./userfieldconfig-update.md) | Обновляет настройки пользовательского поля ||
|| [userfieldconfig.get](./userfieldconfig-get.md) | Получает настройки пользовательского поля по идентификатору ||
|| [userfieldconfig.list](./userfieldconfig-list.md) | Получает список настроек пользовательских полей ||
|| [userfieldconfig.delete](./userfieldconfig-delete.md) | Удаляет пользовательское поле ||
|| [userfieldconfig.getTypes](./userfieldconfig-get-types.md) | Получает доступные типы пользовательских полей для модуля ||
|#

## События {#events}

Битрикс24 отправляет события, когда меняются пользовательские поля смарт-процессов, новых счетов и документов на подпись. Как подписаться и что приходит в обработчик, описано в разделе [События при работе с настройками пользовательских полей](./events/index.md).

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

#|
|| **Событие** | **Вызывается** ||
|| [onCrmTypeUserFieldAdd](./events/on-crm-type-user-field-add.md) | При добавлении пользовательского поля вручную или методом [userfieldconfig.add](./userfieldconfig-add.md) ||
|| [onCrmTypeUserFieldUpdate](./events/on-crm-type-user-field-update.md) | При изменении настроек пользовательского поля вручную или методом [userfieldconfig.update](./userfieldconfig-update.md) ||
|| [onCrmTypeUserFieldDelete](./events/on-crm-type-user-field-delete.md) | При удалении пользовательского поля вручную или методом [userfieldconfig.delete](./userfieldconfig-delete.md) ||
|| [onCrmTypeUserFieldSetEnumValues](./events/on-crm-type-user-field-set-enum-values.md) | При изменении набора значений пользовательского поля списочного типа вручную или методами [userfieldconfig.add](./userfieldconfig-add.md) и [userfieldconfig.update](./userfieldconfig-update.md) ||
|#

Для пользовательских полей лида, контакта, компании, сделки, предложения и реквизита есть свои события. Для полей в модулях `rpa` и `catalog` события не отправляются.

## Продолжите изучение

- [{#T}](./events/index.md)
- [{#T}](../user-defined-fields/index.md)
- [{#T}](../user-defined-object-types/index.md)
- [{#T}](../index.md)
