# Воронки и стадии CRM в REST 3.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note info "" %}

Методы относятся к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Воронка — отдельный набор элементов CRM внутри типа объекта. У сделки и смарт-процесса воронка задает путь элемента по стадиям — от первой до успеха или провала. Например, у смарт-процесса заявок может быть воронка для закупок оборудования со своими стадиями: подготовка заявки, проверка договора, согласование бюджета. [Методы воронок](#categories-methods) создают и меняют воронки, а [методы стадий](#stages-methods) — стадии внутри воронки.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Воронки продаж: как в CRM разделить работу по отделам](https://helpdesk.bitrix24.ru/open/20732764/)

## Типы объектов

Тип объекта задает сегмент `<тип>` в имени метода: `crm.deal.category.add` создает воронку сделки, `crm.smartprocess1038.category.add` — воронку смарт-процесса с `entityTypeId = 1038`.

#|
|| **Методы** | **Типы объектов** ||
|| `crm.<тип>.category.*` | Сделка `deal`, контакт `contact`, компания `company`, смарт-процесс `smartprocess<entityTypeId>` ||
|| `crm.<тип>.category.stage.*` | Сделка `deal`, смарт-процесс `smartprocess<entityTypeId>` ||
|| `crm.quote.stage.*` | Предложение. Тип объекта уже входит в имя метода ||
|#

У смарт-процесса методы воронок есть, только если в настройках типа включены воронки, а методы стадий — если включены и воронки, и стадии. У лида, счета и моей компании методов стадий нет. Стадиями предложений управляет отдельная группа [crm.quote.stage.*](#quote-stages-methods): у предложений одна воронка, поэтому `categoryId` в этих методах нет.

Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). Имена методов пишутся в нижнем регистре: `crm.smartprocess1038.category.list`.

## Как начать работу

1. Проверьте, какие воронки уже есть, методом [crm.<тип>.category.list](./crm-entity-category-list-rest-v3.md)
2. Создайте воронку методом [crm.<тип>.category.add](./crm-entity-category-add-rest-v3.md). Битрикс24 добавит в нее стадии по умолчанию: для сделки — всегда, для смарт-процесса — если в типе включены стадии
3. Получите стадии воронки методом [crm.<тип>.category.stage.list](./crm-entity-category-stage-list-rest-v3.md) — понадобятся `stageId`
4. Настройте стадии по одной методами [crm.<тип>.category.stage.add](./crm-entity-category-stage-add-rest-v3.md) и [crm.<тип>.category.stage.update](./crm-entity-category-stage-update-rest-v3.md). Все стадии в работе из группы `process` можно задать одним запросом методом [crm.<тип>.category.stage.replace](./crm-entity-category-stage-replace-rest-v3.md)
5. Создайте элемент сделки или смарт-процесса в воронке методом [crm.<тип>.add](../items/crm-entity-add-rest-v3.md) с полем `categoryId`

## Воронка по умолчанию

Одна из воронок типа объекта — воронка по умолчанию, у нее `isDefault: true`:

- сделка — всегда воронка с `id` `0`
- контакт и компания — воронка `0`, пока ее не сменили
- смарт-процесс — обычная воронка со своим идентификатором, например `69`

Воронку `0` нельзя удалить.

Сменить воронку по умолчанию у контакта, компании и смарт-процесса можно полем `isDefault: true` в методах [crm.<тип>.category.add](./crm-entity-category-add-rest-v3.md) и [crm.<тип>.category.update](./crm-entity-category-update-rest-v3.md). У сделки `isDefault` только для чтения.

{% note warning "" %}

Воронки контактов и компаний можно создавать и настраивать, но положить в них элемент через REST 3.0 нельзя. Метод [crm.<тип>.add](../items/crm-entity-add-rest-v3.md) создает контакты и компании только в воронке `0`, а [crm.<тип>.update](../items/crm-entity-update-rest-v3.md) не переносит их в другую воронку.

{% endnote %}

## Стадии и их порядок

Стадии воронки идут в порядке `sort` и делятся на три группы — поле `semantics`:

- `process` — стадии в работе, стоят первыми
- `success` — стадия успеха, в воронке она одна
- `failure` — стадии провала, стоят после стадии успеха

Битрикс24 проверяет этот порядок при каждом изменении стадий. Если новая стадия или новый `sort` его нарушает, методы отвечают ошибкой `OPERATION_NOT_ALLOWED_FOR_STAGE`.

Первую стадию, стадию успеха и основную стадию провала Битрикс24 создает вместе с воронкой, у них `isSystem: true`. Системные стадии можно переименовать методом [crm.<тип>.category.stage.update](./crm-entity-category-stage-update-rest-v3.md), но нельзя удалить и нельзя сменить им группу.

В идентификатор стадии входит идентификатор воронки:

#|
|| **Воронка** | **Формат** | **Пример** ||
|| Воронка по умолчанию сделки | Код стадии без префикса | `NEW` ||
|| Другая воронка сделки | `C<categoryId>:<код>` | `C1:NEW` ||
|| Воронка смарт-процесса | `DT<entityTypeId>_<categoryId>:<код>` | `DT1038_127:NEW` ||
|#

## Списки воронок и стадий

Методы [crm.<тип>.category.list](./crm-entity-category-list-rest-v3.md) и [crm.<тип>.category.stage.list](./crm-entity-category-stage-list-rest-v3.md) принимают постраничную навигацию, до 100 записей на странице. Метод стадий еще требует фильтр по воронке одним условием: `"filter": ["categoryId", "=", 127]`.

Параметры `order` и `select` методы пропускают без ошибки, метод воронок пропускает и `filter`. Записи идут по возрастанию `sort`, у каждой — все поля.

## Права

Читать воронку и ее стадии может пользователь с правом читать элементы этой воронки. Список воронок возвращает только воронки, которые пользователь может читать. Воронку без права чтения методы считают несуществующей.

Создавать, менять и удалять воронки может администратор CRM или пользователь с правом «Управление воронками» в роли доступа CRM. Для стадий нужно право «Управление стадиями». У смарт-процесса цифрового рабочего места Битрикс24 проверяет права в ролях этого рабочего места.

## Ошибки воронок и стадий

Ошибки из таблицы ниже приходят с кодом `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`. В `field` у них стоит код ошибки, а не имя поля:

#|
|| **Код в field** | **Когда возникает** ||
|| `DEPENDENT_ITEMS_EXIST` | Удаление воронки или стадии, в которой есть элементы ||
|| `OPERATION_NOT_ALLOWED_FOR_CATEGORY` | Воронку нельзя удалить, например воронку `0` сделки, контакта или компании ||
|| `OPERATION_NOT_ALLOWED_FOR_STAGE` | Изменение нарушает порядок стадий или касается системной стадии ||
|| `STAGE_NOT_FOUND` | Стадии с переданным идентификатором нет ||
|| `FIELD_VALUE_NOT_ALLOWED` | Название из одних пробелов ||
|#

Если нет воронки, методы отвечают ошибкой `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`. Если у пользователя нет права на настройку воронок или стадий, методы записи отвечают ошибкой `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**. Общие ошибки REST 3.0 описаны в [обзоре REST 3.0](../../../rest-v3.md).

## Связь с другими объектами

Воронки связаны с элементами CRM, справочником групп стадий и видами карточки.

**Элементы.** Элемент сделки и смарт-процесса стоит в одной воронке и на одной ее стадии — поля `categoryId` и `stageId`. Их передают в методы [crm.<тип>.add](../items/crm-entity-add-rest-v3.md) и [crm.<тип>.update](../items/crm-entity-update-rest-v3.md).

**Группы стадий.** Названия групп стадий возвращает метод [crm.dictionary.stagesemantic.list](../dictionaries/crm-dictionary-list-rest-v3.md). Справочник называет группы кодами `P`, `S` и `F`, а методы стадий — значениями `process`, `success` и `failure`.

**Виды карточки.** Виды карточки элемента хранятся отдельно для каждой воронки. Идентификатор воронки передают в параметр `categoryId` методов [crm.<тип>.detailpagelayout.*](../detail-page-layout/index.md).

## Методы предыдущей версии

По адресу `/rest/` с воронками работают методы [crm.category.*](../../universal/category/index.md): тип объекта в них передается параметром `entityTypeId`. Стадии в предыдущей версии — значения справочника, с ними работают методы [crm.status.*](../../status/index.md). Справочник стадий задается параметром `ENTITY_ID`, например `DEAL_STAGE_1` для воронки сделки с идентификатором `1`. В REST 3.0 тип объекта входит в имя метода, а у стадий свои методы `crm.<тип>.category.stage.*`.

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: в зависимости от метода

### Воронки {#categories-methods}

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.category.add](./crm-entity-category-add-rest-v3.md) | Создает воронку ||
|| [crm.<тип>.category.update](./crm-entity-category-update-rest-v3.md) | Изменяет название, порядок или признак воронки по умолчанию ||
|| [crm.<тип>.category.get](./crm-entity-category-get-rest-v3.md) | Возвращает воронку по идентификатору ||
|| [crm.<тип>.category.list](./crm-entity-category-list-rest-v3.md) | Возвращает воронки типа объекта ||
|| [crm.<тип>.category.delete](./crm-entity-category-delete-rest-v3.md) | Удаляет пустую воронку вместе со стадиями ||
|| [crm.<тип>.category.field.list](#field-methods) | Возвращает описание полей воронки ||
|| [crm.<тип>.category.field.get](#field-methods) | Возвращает описание поля воронки по имени ||
|#

### Стадии {#stages-methods}

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.category.stage.add](./crm-entity-category-stage-add-rest-v3.md) | Добавляет стадию в воронку ||
|| [crm.<тип>.category.stage.update](./crm-entity-category-stage-update-rest-v3.md) | Изменяет стадию ||
|| [crm.<тип>.category.stage.get](./crm-entity-category-stage-get-rest-v3.md) | Возвращает стадию по идентификатору ||
|| [crm.<тип>.category.stage.list](./crm-entity-category-stage-list-rest-v3.md) | Возвращает стадии воронки ||
|| [crm.<тип>.category.stage.delete](./crm-entity-category-stage-delete-rest-v3.md) | Удаляет стадию без элементов ||
|| [crm.<тип>.category.stage.replace](./crm-entity-category-stage-replace-rest-v3.md) | Задает весь набор стадий в работе одним запросом ||
|| [crm.<тип>.category.stage.field.list](#field-methods) | Возвращает описание полей стадии ||
|| [crm.<тип>.category.stage.field.get](#field-methods) | Возвращает описание поля стадии по имени ||
|#

### Стадии предложений {#quote-stages-methods}

#|
|| **Метод** | **Описание** ||
|| [crm.quote.stage.add](./crm-quote-stage-add-rest-v3.md) | Добавляет стадию предложений ||
|| [crm.quote.stage.update](./crm-quote-stage-update-rest-v3.md) | Изменяет стадию предложений ||
|| [crm.quote.stage.get](./crm-quote-stage-get-rest-v3.md) | Возвращает стадию предложений по идентификатору ||
|| [crm.quote.stage.list](./crm-quote-stage-list-rest-v3.md) | Возвращает стадии предложений ||
|| [crm.quote.stage.delete](./crm-quote-stage-delete-rest-v3.md) | Удаляет стадию предложений без элементов ||
|| [crm.quote.stage.replace](./crm-quote-stage-replace-rest-v3.md) | Задает набор стадий предложений одним запросом ||
|#

### Описание полей воронки и стадии {#field-methods}

Описание полей с признаками обязательности и изменяемости возвращают методы:

- поля воронки — `crm.<тип>.category.field.list` и `crm.<тип>.category.field.get`
- поля стадии — `crm.<тип>.category.stage.field.list` и `crm.<тип>.category.stage.field.get`
- поля стадии предложений — `crm.quote.stage.field.list` и `crm.quote.stage.field.get`

Формат ответа такой же, как у метода [crm.<тип>.field.list](../fields/crm-entity-field-list-rest-v3.md).
