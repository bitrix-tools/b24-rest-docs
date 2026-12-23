# Получить идентификатор типа инфоблока lists.get.iblock.type.id

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение списка

Метод `lists.get.iblock.type.id` возвращает идентификатор типа любого доступного пользователю инфоблока, в том числе списка, по его идентификатору или символьному коду.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Идентификатор списка или другого инфоблока. Обязателен, если не передан `IBLOCK_CODE`.

Идентификатор можно получить из результата метода [lists.add](./lists-add.md) или методом [lists.get](./lists-get.md) ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Символьный код списка или другого инфоблока. Обязателен, если не передан `IBLOCK_ID`.

Метод [lists.add](./lists-add.md) не создает списки с повторяющимся кодом, но инфоблоки, созданные другими способами, могут иметь одинаковый код. В этом случае метод возвращает тип первого найденного инфоблока.

Код можно получить методом [lists.get](./lists-get.md).

Передайте только один из параметров ||
|#

{% note warning "" %}

Не передавайте `IBLOCK_ID` и `IBLOCK_CODE` одновременно. В этом случае метод не фильтрует инфоблоки и возвращает тип первого доступного инфоблока Битрикс24, а не нужного списка.

{% endnote %}

Полученный тип передавайте в параметре `IBLOCK_TYPE_ID` методов [lists.get](./lists-get.md), [lists.update](./lists-update.md), [lists.delete](./lists-delete.md) и других методов `lists.*`.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_ID":253}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.get.iblock.type.id
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_ID":253,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.get.iblock.type.id
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<string | null>({
        method: 'lists.get.iblock.type.id',
        params: {
          IBLOCK_ID: 253,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Iblock type id:', result)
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
      async function getIblockTypeId() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.get.iblock.type.id',
            params: {
              IBLOCK_ID: 253,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Iblock type id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getIblockTypeId)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.get.iblock.type.id(
            iblock_id=253,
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
                'lists.get.iblock.type.id',
                [
                    'IBLOCK_ID' => 253
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
     'lists.get.iblock.type.id',
     {
        IBLOCK_ID: 253
     },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                console.log(res.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.get.iblock.type.id',
        [
            'IBLOCK_ID' => 253
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "lists.get.iblock.type.id", b24.Params{
    	"IBLOCK_ID": 253,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.get.iblock.type.id: %w", err)
    }

    var value *string
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    if value == nil {
    	fmt.Println("инфоблок не найден или нет доступа")
    } else {
    	fmt.Println("тип инфоблока:", *value)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"IBLOCK_ID": 253});
    let result: Value = client.call_json("lists.get.iblock.type.id", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": "lists",
    "time": {
        "start": 1796745425,
        "finish": 1796745425.699608,
        "duration": 0.6996080875396729,
        "processing": 0,
        "date_start": "2026-12-08T18:57:05+03:00",
        "date_finish": "2026-12-08T18:57:05+03:00",
        "operating_reset_at": 1796746025,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`string`](../../data-types.md) | Идентификатор типа инфоблока, например `lists`, `bitrix_processes` или `lists_socnet`.

Возвращает `null`, если список не найден, у пользователя нет права на его чтение или в `IBLOCK_ID` передано не число. Ошибку метод в этих случаях не возвращает ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description": "Required parameter \"IBLOCK_ID\" is missing"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_ID" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-add.md)
- [{#T}](./lists-update.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-delete.md)