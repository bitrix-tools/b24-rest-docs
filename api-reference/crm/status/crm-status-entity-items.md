# Получить элементы справочника по типу crm.status.entity.items

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение хотя бы одного объекта CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Для справочников используйте метод REST 3.0 [crm.dictionary.<справочник>.list](../rest-v3/dictionaries/crm-dictionary-list-rest-v3.md), для стадий сделок и смарт-процессов — [crm.<тип>.category.stage.list](../rest-v3/categories/crm-entity-category-stage-list-rest-v3.md), для стадий предложений — [crm.quote.stage.list](../rest-v3/categories/crm-quote-stage-list-rest-v3.md). Стадий лидов и счетов и справочника статусов обзвона в REST 3.0 нет, для них используйте этот метод.

{% endnote %}

Метод `crm.status.entity.items` возвращает все элементы одного справочника с сортировкой по полю `SORT` по возрастанию. У каждого элемента только четыре поля: `NAME`, `SORT`, `STATUS_ID` и `DESCRIPTION`.

Если нужны `ID`, цвет, группа стадии или своя сортировка, используйте метод [crm.status.list](./crm-status-list.md) с фильтром по `ENTITY_ID`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityId*** 
[`string`](../../data-types.md) | Тип справочника, например `DEAL_STAGE`, `SOURCE`. Получить список типов можно методом [crm.status.entity.types](./crm-status-entity-types.md).

Регистр не важен: `source` и `SOURCE` вернут один справочник. Если справочника с таким кодом нет, метод вернет пустой массив ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"entityId":"DEAL_STAGE"}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.entity.items
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityId":"DEAL_STAGE","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.entity.items
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each item returned in result[]
    type CrmStatusEntityItem = {
      NAME: string
      SORT: number
      STATUS_ID: string
      DESCRIPTION: string
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusEntityItem[]>({
        method: 'crm.status.entity.items',
        params: {
          entityId: 'DEAL_STAGE',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Entity items:', result.length, result)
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
      async function getStatusEntityItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.entity.items',
            params: {
              entityId: 'DEAL_STAGE',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Entity items:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStatusEntityItems)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.entity.items(
            entity_id="DEAL_STAGE",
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
                'crm.status.entity.items',
                [
                    'entityId' => 'DEAL_STAGE'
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
        "crm.status.entity.items",
        {
            entityId: "DEAL_STAGE"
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
        'crm.status.entity.items',
        [
            'entityId' => 'DEAL_STAGE'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.status.entity.items", b24.Params{
    	"entityId": "DEAL_STAGE",
    })
    if err != nil {
    	return fmt.Errorf("crm.status.entity.items: %w", err)
    }

    var items []struct {
    	Name     string `json:"NAME"`
    	Sort     int    `json:"SORT"`
    	StatusID string `json:"STATUS_ID"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Name, it.Sort)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"entityId": "DEAL_STAGE"});
    let result: Value = client.call_json("crm.status.entity.items", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "NAME": "Новая",
            "SORT": 10,
            "STATUS_ID": "NEW",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Подготовка документов",
            "SORT": 20,
            "STATUS_ID": "PREPARATION",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Cчет на предоплату",
            "SORT": 30,
            "STATUS_ID": "PREPAYMENT_INVOICE",
            "DESCRIPTION": ""
        },
        {
            "NAME": "В работе",
            "SORT": 40,
            "STATUS_ID": "EXECUTING",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Финальный счет",
            "SORT": 50,
            "STATUS_ID": "FINAL_INVOICE",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Сделка успешна",
            "SORT": 60,
            "STATUS_ID": "WON",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Сделка провалена",
            "SORT": 70,
            "STATUS_ID": "LOSE",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Анализ причины провала",
            "SORT": 80,
            "STATUS_ID": "APOLOGY",
            "DESCRIPTION": ""
        }
    ],
    "time": {
        "start": 1752144806.703358,
        "finish": 1752144806.76889,
        "duration": 0.06553196907043457,
        "processing": 0.010729789733886719,
        "date_start": "2025-07-10T13:53:26+03:00",
        "date_finish": "2025-07-10T13:53:26+03:00",
        "operating_reset_at": 1752145406,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив элементов справочника. Каждый элемент — объект с полями:
- `NAME` — название
- `SORT` — сортировка, число
- `STATUS_ID` — код значения
- `DESCRIPTION` — описание, пустая строка, если описания нет ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "The parameter entityId is not defined or invalid."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `The parameter entityId is not defined or invalid.` | Не передан `entityId` или передана пустая строка ||
|| `400` | Пустое значение | `The parameter entityId must be a string.` | В `entityId` передан массив или объект ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права на чтение объектов CRM ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-status-entity-types.md)
- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 
