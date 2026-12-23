# Получить элемент справочника по идентификатору crm.status.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение хотя бы одного объекта CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Для справочников используйте метод REST 3.0 [crm.dictionary.<справочник>.get](../rest-v3/dictionaries/crm-dictionary-get-rest-v3.md), для стадий сделок и смарт-процессов — [crm.<тип>.category.stage.get](../rest-v3/categories/crm-entity-category-stage-get-rest-v3.md), для стадий предложений — [crm.quote.stage.get](../rest-v3/categories/crm-quote-stage-get-rest-v3.md). Стадий лидов и счетов и справочника статусов обзвона в REST 3.0 нет, для них используйте этот метод.

{% endnote %}

Метод `crm.status.get` возвращает параметры элемента справочника по числовому идентификатору `ID`. Найти элемент по коду `STATUS_ID` можно методом [crm.status.list](./crm-status-list.md) с фильтром по `ENTITY_ID` и `STATUS_ID`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id*** 
[`integer`](../../data-types.md) | Идентификатор элемента справочника. Получить список элементов с идентификаторами можно методом [crm.status.list](./crm-status-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"id":123}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":123,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmStatusResult = {
      ID: string
      ENTITY_ID: string
      STATUS_ID: string
      NAME: string
      NAME_INIT: string
      SORT: string
      SYSTEM: string
      CATEGORY_ID: string | null
      COLOR: string | null
      SEMANTICS: string | null
      DESCRIPTION: string
      EXTRA?: {
        SEMANTICS: string
        COLOR: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusResult>({
        method: 'crm.status.get',
        params: {
          id: 123,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Status:', result.STATUS_ID, result.NAME)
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
      async function getStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.get',
            params: {
              id: 123,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Status:', result.STATUS_ID, result.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStatus)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.get(
            bitrix_id=123,
        ).response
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
                'crm.status.get',
                [
                    'id' => 123,
                ]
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

    ```js
    BX24.callMethod(
        "crm.status.get",
        {
            id: 123
        },
        function(result) {
            if(result.error())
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
        'crm.status.get',
        [
            'id' => 123
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.status.get", b24.Params{
    	"id": 123,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.status.get: %w", err)
    }

    var item struct {
    	ID       b24.ID `json:"ID"`
    	EntityID string `json:"ENTITY_ID"`
    	StatusID string `json:"STATUS_ID"`
    	Name     string `json:"NAME"`
    	NameInit string `json:"NAME_INIT"`
    	Sort     string `json:"SORT"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 123});
    let result: Value = client.call_json("crm.status.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "733",
        "ENTITY_ID": "DYNAMIC_1038_STAGE_37",
        "STATUS_ID": "DT1038_37:SUCCESS",
        "NAME": "Успех",
        "NAME_INIT": "Успех",
        "SORT": "40",
        "SYSTEM": "Y",
        "CATEGORY_ID": "37",
        "COLOR": "#00ff00",
        "SEMANTICS": "S",
        "DESCRIPTION": ""
    },
    "time": {
        "start": 1752133970.651926,
        "finish": 1752133970.690207,
        "duration": 0.03828096389770508,
        "processing": 0.0060749053955078125,
        "date_start": "2025-07-10T10:52:50+03:00",
        "date_finish": "2025-07-10T10:52:50+03:00",
        "operating_reset_at": 1752134570,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор элемента справочника. Число приходит строкой ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Код справочника, например `DEAL_STAGE` или `SOURCE` ||
|| **STATUS_ID**
[`string`](../../data-types.md) | Код значения статуса. Его передают в поля элементов CRM, например в `STAGE_ID` сделки ||
|| **NAME**
[`string`](../../data-types.md) | Название ||
|| **NAME_INIT**
[`string`](../../data-types.md) | Название системного значения по умолчанию. У несистемных значений пустая строка ||
|| **SORT**
[`string`](../../data-types.md) | Сортировка. Число приходит строкой ||
|| **SYSTEM**
[`string`](../../data-types.md) | Признак системного значения:
- `Y` — системное значение
- `N` — пользовательское значение ||
|| **CATEGORY_ID**
[`string`](../../data-types.md) | Идентификатор воронки, к которой относится стадия. Для значений без воронки приходит `0` или `null` ||
|| **COLOR**
[`string`](../../data-types.md) | Цвет стадии для канбана в формате HEX. Может быть пустой строкой или `null` ||
|| **SEMANTICS**
[`string`](../../data-types.md) | Группа стадий:
- `S` — успешная стадия
- `F` — провальная стадия
- `null` — стадия в работе или значение справочника без стадий ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание значения. Если описания нет, пустая строка ||
|| **EXTRA**
[`object`](../../data-types.md) | Дополнительные поля стадии. Возвращается только для стадий лидов, сделок и предложений. Поля объекта описаны в методе [crm.status.list](./crm-status-list.md#extra) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "CRM Status is not found."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Не передан `id` или передано не число ||
|| `400` | Пустое значение | `CRM Status is not found.` | Элемента с таким `id` нет ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права на чтение объектов CRM ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 