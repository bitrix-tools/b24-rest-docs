# Обновить элемент справочника crm.status.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами администратора CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Для справочников используйте метод REST 3.0 [crm.dictionary.<справочник>.update](../rest-v3/dictionaries/crm-dictionary-update-rest-v3.md), для стадий сделок и смарт-процессов — [crm.<тип>.category.stage.update](../rest-v3/categories/crm-entity-category-stage-update-rest-v3.md), для стадий предложений — [crm.quote.stage.update](../rest-v3/categories/crm-quote-stage-update-rest-v3.md). Стадий лидов и счетов и справочника статусов обзвона в REST 3.0 нет, для них используйте этот метод.

{% endnote %}

Метод `crm.status.update` обновляет название, сортировку, цвет и описание существующего элемента справочника.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id*** 
[`integer`](../../data-types.md) | Идентификатор элемента справочника, который нужно обновить. Получить список можно методом [crm.status.list](./crm-status-list.md) ||
|| **fields**
[`object`](../../data-types.md) | Объект с полями для обновления. Список доступных полей описан [ниже](#fields). Поля, которые не переданы, не меняются.

Если передать пустой объект или не передать `fields`, метод вернет `true` и ничего не изменит ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME**
[`string`](../../data-types.md) | Название. Пустую строку и строку из пробелов метод не примет ||
|| **SORT**
[`integer`](../../data-types.md) | Сортировка. Если передать `0` или отрицательное число, метод сохранит `10` ||
|| **COLOR**
[`string`](../../data-types.md) | Цвет hex-код, например `#39A8EF`. Если передать код без `#`, метод добавит его сам ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание значения, до 65 535 символов. Чтобы очистить описание, передайте пустую строку ||
|#

Остальные поля метод молча отбрасывает. Код `STATUS_ID`, справочник `ENTITY_ID`, воронку `CATEGORY_ID` и группу стадии `SEMANTICS` изменить нельзя. Чтобы сменить код или группу, создайте новый элемент методом [crm.status.add](./crm-status-add.md) и переведите на него элементы CRM.

{% note warning "" %}

Метод не проверяет порядок стадий при изменении `SORT`. Если поставить стадию «В работе» после успешной стадии, порядок групп в справочнике нарушится. Правила порядка описаны в методе [crm.status.add](./crm-status-add.md#sort).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"id":123,"fields":{"NAME":"Новое название","COLOR":"#00A9F4"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":123,"fields":{"NAME":"Новое название","COLOR":"#00A9F4"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.status.update',
        params: {
          id: 123,
          fields: {
            NAME: 'Новое название',
            COLOR: '#00A9F4',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Status updated:', result)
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
      async function updateStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.update',
            params: {
              id: 123,
              fields: {
                NAME: 'Новое название',
                COLOR: '#00A9F4',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Status updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateStatus)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.update(
            bitrix_id=123,
            fields={
                "NAME": "Новое название",
                "COLOR": "#00A9F4",
            },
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
                'crm.status.update',
                [
                    'id' => 123,
                    'fields' => [
                        'NAME' => 'Новое название',
                        'COLOR' => '#00A9F4'
                    ]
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
        "crm.status.update",
        {
            id: 123,
            fields: {
                NAME: "Новое название",
                COLOR: "#00A9F4"
            }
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
        'crm.status.update',
        [
            'id' => 123,
            'fields' => [
                'NAME' => 'Новое название',
                'COLOR' => '#00A9F4'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.status.update", b24.Params{
    	"id": 123,
    	"fields": b24.Params{
    		"NAME":  "Новое название",
    		"COLOR": "#00A9F4",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.status.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 123,
        "fields": {"NAME": "Новое название", "COLOR": "#00A9F4"}
    });
    let result: Value = client.call_json("crm.status.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1752149050.805837,
        "finish": 1752149050.842422,
        "duration": 0.036585092544555664,
        "processing": 0.009345054626464844,
        "date_start": "2025-07-10T15:04:10+03:00",
        "date_finish": "2025-07-10T15:04:10+03:00",
        "operating_reset_at": 1752149650,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Корневой элемент ответа, содержит `true` в случае успеха ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Status is not found."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Не передан `id` или передано не число ||
|| `400` | Пустое значение | `Status is not found.` | Элемента с таким `id` нет ||
|| `400` | Пустое значение | `Parameter 'fields' must be array.` | В параметр `fields` передан не объект ||
|| `400` | Пустое значение | `Не заполнено обязательное поле "Заголовок"` | В `NAME` передана пустая строка или строка из пробелов ||
|| `400` | Пустое значение | `The field DESCRIPTION must be a string.` | В поле `DESCRIPTION` передана не строка ||
|| `400` | `ERROR_CORE` | `Максимальная длина описания — 65535 символов<br>` | Поле `DESCRIPTION` длиннее 65 535 символов ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права изменять настройки CRM ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-delete.md) 
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)