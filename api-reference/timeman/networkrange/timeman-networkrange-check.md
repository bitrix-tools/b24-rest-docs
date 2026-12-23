# Проверить IP-адрес timeman.networkrange.check

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор, в облачном Битрикс24 также интегратор

Метод `timeman.networkrange.check` проверяет IP-адрес на вхождение в диапазоны сетевых адресов офисной сети.

Если в офисной сети нет ни одного диапазона, метод считает офисным любой IP-адрес. Задайте диапазоны методом [timeman.networkrange.set](./timeman-networkrange-set.md).

Адрес `127.0.0.1` метод считает офисным и возвращает для него диапазон с названием `localhost`.

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **IP**
[`string`](../../data-types.md) | IP-адрес, который нужно проверить. Например `10.10.255.255`.

Если не передать, метод проверит адрес, с которого пришел запрос ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IP":"10.10.255.255"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.networkrange.check
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IP":"10.10.255.255","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.networkrange.check
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NetworkRangeCheckResult = {
      ip: string
      range: string
      name: string
    } | false

    try {
      const response = await $b24.actions.v2.call.make<NetworkRangeCheckResult>({
        method: 'timeman.networkrange.check',
        params: {
          IP: '10.10.255.255',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (result) {
          console.info(result.ip, result.range, result.name)
        } else {
          console.info('IP address is not in any network range')
        }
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
      async function checkNetworkRange() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.networkrange.check',
            params: {
              IP: '10.10.255.255',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          if (result) {
            console.info(result.ip, result.range, result.name)
          } else {
            console.info('IP address is not in any network range')
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', checkNetworkRange)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.networkrange.check(
            ip="10.10.255.255",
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
                'timeman.networkrange.check',
                [
                    'IP' => '10.10.255.255'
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
        'timeman.networkrange.check',
        {
            'IP': '10.10.255.255'
        },
        function(result){
            if(result.error())
            {
                console.error(result.error().ex);
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'timeman.networkrange.check',
        [
            'IP' => '10.10.255.255'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "timeman.networkrange.check", b24.Params{
    	"IP": "10.10.255.255",
    })
    if err != nil {
    	return fmt.Errorf("timeman.networkrange.check: %w", err)
    }

    // Если IP-адрес не входит в офисную сеть, result равен false
    if string(res.Result) == "false" {
    	fmt.Println("IP-адрес не входит в офисную сеть")
    	return nil
    }

    var item struct {
    	IP    string `json:"ip"`
    	Range string `json:"range"`
    	Name  string `json:"name"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.IP, item.Range)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"IP": "10.10.255.255"});
    let result: Value = client.call_json("timeman.networkrange.check", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ip": "10.10.255.255",
        "range": "10.0.0.0-10.255.255.255",
        "name": "10.x.x.x"
    },
    "time": {
        "start": 1742997578.1675889,
        "finish": 1742997578.205729,
        "duration": 0.038140058517456055,
        "processing": 0.0028028488159179688,
        "date_start": "2025-03-26T16:59:38+03:00",
        "date_finish": "2025-03-26T16:59:38+03:00",
        "operating_reset_at": 1742998178,
        "operating": 0
    }
}
```

Если IP-адрес не входит ни в один диапазон офисной сети, метод вернет `false`:

```json
{
    "result": false,
    "time": {
        "start": 1742997578.1675889,
        "finish": 1742997578.205729,
        "duration": 0.038140058517456055,
        "processing": 0.0028028488159179688,
        "date_start": "2025-03-26T16:59:38+03:00",
        "date_finish": "2025-03-26T16:59:38+03:00",
        "operating_reset_at": 1742998178,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) \| [`boolean`](../../data-types.md) | Корневой элемент ответа.

Объект с описанием диапазона, в который входит IP-адрес, или `false` ||
|| **ip**
 [`string`](../../data-types.md) | IP-адрес, который был проверен ||
|| **range**
 [`string`](../../data-types.md) | Диапазон, в который входит IP-адрес ||
|| **name**
 [`string`](../../data-types.md) | Название диапазона, в который входит IP-адрес ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_ERROR",
    "error_description": "You don't have access to user this method"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `TIMEMAN_TOOL_DISABLED` | Учет рабочего времени отключен. | Инструмент Учет рабочего времени отключен ||
|| `ACCESS_ERROR` | You don't have access to user this method | Метод вызвал не администратор. В облачном Битрикс24 метод доступен также интегратору ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./timeman-networkrange-get.md)
- [{#T}](./timeman-networkrange-set.md)
