# Получить список полей дела crm.activity.fields

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом чтения элементов CRM или цифровых рабочих мест

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 `crm.activity.field.list` из группы [Дела](../../../rest-v3/activities/index.md). Часть полей дела метод REST 3.0 не возвращает: настройки `settings`, данные провайдера `providerParams`, `location`, `status`, `priority` и другие. Если они нужны, используйте этот метод.

{% endnote %}

Метод `crm.activity.fields` возвращает описание полей системного дела.

## Параметры метода

Без параметров.

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
     curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.activity.fields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.activity.fields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ActivityFieldsResult = Record<string, ActivityField>

    type ActivityField = {
      type: string
      isRequired: boolean
      isReadOnly: boolean
      isImmutable: boolean
      isMultiple: boolean
      isDynamic: boolean
      title: string
      isDeprecated?: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<ActivityFieldsResult>({
        method: 'crm.activity.fields',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Activity field names:', Object.keys(result))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getActivityFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.activity.fields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Activity field names:', Object.keys(result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getActivityFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.activity.fields().response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.activity.fields',
                []
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'crm.activity.fields',
        {},
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.activity.fields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.activity.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.activity.fields: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("ожидался объект в ответе")
    }
    fmt.Println("полей в ответе:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.activity.fields", &()).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "ID"
        },
        "OWNER_ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "ID владельца"
        },
        "OWNER_TYPE_ID": {
            "type": "crm_enum_ownertype",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Тип владельца"
        },
        "TYPE_ID": {
            "type": "crm_enum_activitytype",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Тип"
        },
        "PROVIDER_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "ID провайдера"
        },
        "PROVIDER_TYPE_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Тип провайдера"
        },
        "PROVIDER_GROUP_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Тип коннектора"
        },
        "ASSOCIATED_ENTITY_ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "ID связанной с делом сущности"
        },
        "SUBJECT": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Тема"
        },
        "START_TIME": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Начало"
        },
        "END_TIME": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Срок"
        },
        "DEADLINE": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Срок исполнения"
        },
        "COMPLETED": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Выполнено"
        },
        "STATUS": {
            "type": "crm_enum_activitystatus",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Статус"
        },
        "RESPONSIBLE_ID": {
            "type": "user",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Ответственный"
        },
        "PRIORITY": {
            "type": "crm_enum_activitypriority",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Важность"
        },
        "NOTIFY_TYPE": {
            "type": "crm_enum_activitynotifytype",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Тип уведомлений"
        },
        "NOTIFY_VALUE": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Параметр уведомления"
        },
        "DESCRIPTION": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Описание"
        },
        "DESCRIPTION_TYPE": {
            "type": "crm_enum_contenttype",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Тип описания"
        },
        "DIRECTION": {
            "type": "crm_enum_activitydirection",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Направление"
        },
        "LOCATION": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Место"
        },
        "CREATED": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Дата создания"
        },
        "AUTHOR_ID": {
            "type": "user",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Создал"
        },
        "LAST_UPDATED": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Дата изменения"
        },
        "EDITOR_ID": {
            "type": "user",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Изменил"
        },
        "SETTINGS": {
            "type": "object",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Настройки"
        },
        "ORIGIN_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Внешний код"
        },
        "ORIGINATOR_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Внешний источник"
        },
        "RESULT_STATUS": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "RESULT_STATUS"
        },
        "RESULT_STREAM": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "RESULT_STREAM"
        },
        "RESULT_SOURCE_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "RESULT_SOURCE_ID"
        },
        "PROVIDER_PARAMS": {
            "type": "object",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Параметры провайдера"
        },
        "PROVIDER_DATA": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Данные провайдера"
        },
        "RESULT_MARK": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "RESULT_MARK"
        },
        "RESULT_VALUE": {
            "type": "double",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "RESULT_VALUE"
        },
        "RESULT_SUM": {
            "type": "double",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "RESULT_SUM"
        },
        "RESULT_CURRENCY_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "RESULT_CURRENCY_ID"
        },
        "AUTOCOMPLETE_RULE": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Автозаполнение"
        },
        "BINDINGS": {
            "type": "crm_activity_binding",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "Привязки"
        },
        "COMMUNICATIONS": {
            "type": "crm_activity_communication",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "Канал коммуникации"
        },
        "FILES": {
            "type": "diskfile",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "Файлы"
        },
        "WEBDAV_ELEMENTS": {
            "type": "diskfile",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "isDeprecated": true,
            "title": "Добавленные файлы"
        },
        "IS_INCOMING_CHANNEL": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "IS_INCOMING_CHANNEL"
        }
    },
    "time": {
        "start": 1712132792.910734,
        "finish": 1712132793.530359,
        "duration": 0.6196250915527344,
        "processing": 0.032338857650756836,
        "date_start": "2024-04-03T10:26:32+02:00",
        "date_finish": "2024-04-03T10:26:33+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../../data-types.md) | Объект, где ключ — [имя поля дела](#all-fields), значение — [объект метаданных поля](#field-metadata) ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Метаданные поля {#field-metadata}

#|
|| **Название** `тип` | **Описание** ||
|| **type** `string` | Тип значения поля ||
|| **isRequired** `boolean` | Признак обязательности в метаданных. Фактические требования при создании зависят от типа дела и возможности подставить значение автоматически ||
|| **isReadOnly** `boolean` | Поле доступно только для чтения. Переданное значение игнорируется при создании и изменении дела ||
|| **isImmutable** `boolean` | Признак неизменяемости поля после создания ||
|| **isMultiple** `boolean` | Поле поддерживает несколько значений ||
|| **isDynamic** `boolean` | Признак динамического поля ||
|| **title** `string` | Название поля ||
|| **isDeprecated** `boolean` | Признак устаревшего поля. Возвращается только для устаревших полей со значением `true` ||
|#

#### Обзор полей системного дела {#all-fields}

Звездочкой отмечены поля с `isRequired: true` в метаданных. Это не список параметров, которые нужно передавать при каждом вызове. При [создании дела](./crm-activity-add.md) действуют уточнения в примечаниях ниже. При [изменении дела](./crm-activity-update.md) передают только изменяемые поля.

Состав файловых полей зависит от хранилища. Таблица и пример ответа приведены для Диска: возвращается `FILES`, а `WEBDAV_ELEMENTS` помечено устаревшим. Для хранилища WebDAV поле `FILES` отсутствует, у `WEBDAV_ELEMENTS` тип `webdav` без признака `isDeprecated`.

#|
|| **Поле** `тип` | **Описание** | **Примечание** ||
|| **ID**
[`integer`](../../../../data-types.md) | Идентификатор дела | Только для чтения ||
|| **OWNER_ID**
[`integer`](../../../../data-types.md) | Идентификатор элемента CRM | Вместе с `OWNER_TYPE_ID` задает привязку при создании. Привязку можно также построить из `COMMUNICATIONS`. Можно изменить методом [crm.activity.binding.move](../binding/crm-activity-binding-move.md) ||
|| **OWNER_TYPE_ID**
[`crm_enum_ownertype`](../../../data-types.md#object_type) | [Идентификатор типа объекта CRM](../../../data-types.md#object_type) | Неизменяемое по метаданным. Вместе с `OWNER_ID` задает привязку при создании, если она не построена из `COMMUNICATIONS` ||
|| **TYPE_ID***
[`crm_enum_activitytype`](../../../data-types.md#activity-enums) | Тип дела | Неизменяемое. При создании можно не передавать, если указан `PROVIDER_ID`: тогда подставляется `6` — дело провайдера ||
|| **ASSOCIATED_ENTITY_ID**
[`integer`](../../../../data-types.md) | Целочисленный идентификатор связанного с делом объекта | Только для чтения ||
|| **AUTHOR_ID**
[`user`](../../../../data-types.md) | Целочисленный идентификатор пользователя, создавшего дело | Только для чтения ||
|| **AUTOCOMPLETE_RULE**
[`integer`](../../../../data-types.md) | Целочисленный идентификатор правила, по которому сработало автозаполнение | ||
|| **BINDINGS**
[`crm_activity_binding`](../../../data-types.md) | Привязки к элементам CRM | Множественное, только для чтения ||
|| **COMMUNICATIONS***
[`crm_activity_communication`](../../../data-types.md) | [Описание коммуникации](./crm-activity-communication-fields.md) | Множественное. При создании обязательно для звонков, встреч и писем; для дела провайдера можно не передавать при наличии привязки через `OWNER_ID` и `OWNER_TYPE_ID` ||
|| **COMPLETED**
[`char`](../../../../data-types.md) | Признак завершения дела: `Y` — завершено, `N` — не завершено | Необязательное ||
|| **CREATED**
[`datetime`](../../../../data-types.md) | Дата и время создания дела | Только для чтения ||
|| **DEADLINE**
[`datetime`](../../../../data-types.md) | Дата и время срока исполнения дела | Переданное значение при создании и изменении удаляется. Срок рассчитывает провайдер. При создании, если провайдер не установил срок, используется `START_TIME`, а при его отсутствии — максимальная дата базы данных. Для дел с `IS_INCOMING_CHANNEL = Y` используется максимальная дата базы данных ||
|| **DESCRIPTION**
[`string`](../../../../data-types.md) | Текстовое описание дела | ||
|| **DESCRIPTION_TYPE**
[`crm_enum_contenttype`](../../../data-types.md#activity-enums) | Тип описания | ||
|| **DIRECTION**
[`crm_enum_activitydirection`](../../../data-types.md#activity-enums) | Направление дела: входящее или исходящее | Актуально для звонков и писем, для встреч не используется ||
|| **EDITOR_ID**
[`user`](../../../../data-types.md) | Целочисленный идентификатор пользователя, изменявшего дело | Только для чтения ||
|| **END_TIME**
[`datetime`](../../../../data-types.md) | Время завершения дела | ||
|| **FILES**
[`diskfile`](../../../data-types.md) | Добавленные в дело файлы | Множественное ||
|| **LAST_UPDATED**
[`datetime`](../../../../data-types.md) | Дата последнего обновления | Только для чтения ||
|| **LOCATION**
[`string`](../../../../data-types.md) | Местоположение | ||
|| **NOTIFY_TYPE**
[`crm_enum_activitynotifytype`](../../../data-types.md#activity-enums) | Тип уведомления | ||
|| **NOTIFY_VALUE**
[`integer`](../../../../data-types.md) | Значение уведомления | Используется вместе с `NOTIFY_TYPE` ||
|| **ORIGINATOR_ID**
[`string`](../../../../data-types.md) | Идентификатор источника данных | Используется только для привязки к внешнему источнику ||
|| **ORIGIN_ID**
[`string`](../../../../data-types.md) | Идентификатор элемента в источнике данных | Используется только для привязки к внешнему источнику ||
|| **PRIORITY**
[`crm_enum_activitypriority`](../../../data-types.md#activity-enums) | Приоритет | ||
|| **PROVIDER_DATA**
[`string`](../../../../data-types.md) | Дополнительные данные провайдера | ||
|| **PROVIDER_GROUP_ID**
[`string`](../../../../data-types.md) | Идентификатор группы провайдера | ||
|| **PROVIDER_ID**
[`string`](../../../../data-types.md) | Идентификатор провайдера | Требования зависят от типа дела и провайдера ||
|| **PROVIDER_TYPE_ID**
[`string`](../../../../data-types.md) | Идентификатор типа провайдера | Если значение пустое и провайдер определен, заполняется автоматически методом провайдера `getTypeId` ||
|| **PROVIDER_PARAMS**
[`object`](../../../../data-types.md) | Дополнительные параметры провайдера | ||
|| **RESPONSIBLE_ID***
[`user`](../../../../data-types.md) | Целочисленный идентификатор пользователя, ответственного за дело | При создании без положительного значения используется ответственный за элемент CRM, а если он не определен — текущий пользователь ||
|| **RESULT_CURRENCY_ID**
[`string`](../../../../data-types.md) | Идентификатор валюты суммы результата | Используется вместе с `RESULT_SUM` ||
|| **RESULT_MARK**
[`integer`](../../../../data-types.md) | Оценка результата дела: `0` — без оценки, `1` — отрицательная, `2` — положительная, `3` — нейтральная | Используется в статистике дел ||
|| **RESULT_SOURCE_ID**
[`string`](../../../../data-types.md) | Идентификатор источника результата | Используется для группировки оценок в статистике дел ||
|| **RESULT_STATUS**
[`integer`](../../../../data-types.md) | Статус результата: `0` — не указан, `1` — неотвеченное, `2` — отвеченное | Используется в статистике дел ||
|| **RESULT_STREAM**
[`integer`](../../../../data-types.md) | Поток для статистики: `0` — не указан, `1` — входящий, `2` — исходящий, `3` — обратный, `4` — пропущенный | Используется в статистике дел ||
|| **RESULT_SUM**
[`double`](../../../../data-types.md) | Сумма результата | Валюта задается в `RESULT_CURRENCY_ID` ||
|| **RESULT_VALUE**
[`double`](../../../../data-types.md) | Числовое значение результата дела | Поле типа `double`, фиксированного набора значений в метаданных нет ||
|| **SETTINGS**
[`object`](../../../../data-types.md) | Дополнительные настройки | ||
|| **START_TIME**
[`datetime`](../../../../data-types.md) | Время начала выполнения дела | ||
|| **STATUS**
[`crm_enum_activitystatus`](../../../data-types.md#activity-enums) | Статус дела | ||
|| **SUBJECT***
[`string`](../../../../data-types.md) | Тема дела | При создании обязательна непустая строка ||
|| **WEBDAV_ELEMENTS**
[`diskfile`](../../../data-types.md) | Добавленные файлы | Множественное. Для хранилища Диск поле устарело и сохраняется для совместимости, файлы передаются в `FILES`. Для хранилища WebDAV используется тип `webdav` ||
|| **IS_INCOMING_CHANNEL**
[`char`](../../../../data-types.md) | Признак создания дела из входящего канала: `Y` — да, `N` — нет | Только для чтения ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Access denied."
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Access denied.` | Нет права чтения элементов CRM или цифровых рабочих мест ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-activity-add.md)
- [{#T}](./crm-activity-update.md)
- [{#T}](./crm-activity-get.md)
- [{#T}](./crm-activity-list.md)
- [{#T}](./crm-activity-delete.md)
- [{#T}](./crm-activity-call-get-transcript.md)
- [{#T}](./crm-activity-communication-fields.md)
