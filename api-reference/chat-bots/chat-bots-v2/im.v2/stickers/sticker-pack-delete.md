# Удалить набор стикеров im.v2.Sticker.Pack.delete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: автор набора

Метод `im.v2.Sticker.Pack.delete` удаляет пользовательский набор стикеров. После удаления метод [im.v2.Sticker.Pack.get](./sticker-pack-get.md) вернет для этого набора ошибку `PACK_NOT_AVAILABLE`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../../data-types.md) | Идентификатор набора. Его возвращает метод [im.v2.Sticker.Pack.add](./sticker-pack-add.md) в поле `pack.id` ||
|| **type***
[`string`](../../../../data-types.md) | Тип набора: `custom` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":7,"type":"custom"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.v2.Sticker.Pack.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":7,"type":"custom","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.v2.Sticker.Pack.delete
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StickerPackDeleteResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<StickerPackDeleteResult>({
        method: 'im.v2.Sticker.Pack.delete',
        params: {
          id: 7,
          type: 'custom',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Deleted:', result.result)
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
      async function deleteStickerPack() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.v2.Sticker.Pack.delete',
            params: {
              id: 7,
              type: 'custom',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Deleted:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteStickerPack)
    </script>
    ```

- Python

    У метода пока нет готовой обертки в `b24pysdk`. Вызовите его через `bitrix_token.call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="im.v2.Sticker.Pack.delete",
            params={
                "id": 7,
                "type": "custom",
            },
        )
        print(response["result"])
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

    SDK пока не поддерживает этот метод: он приводит название метода к нижнему регистру, и Битрикс24 возвращает ошибку `ERROR_METHOD_NOT_FOUND`. Используйте прямой HTTP-запрос, например через cURL, или PHP CRest.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'im.v2.Sticker.Pack.delete',
                [
                    'id' => 7,
                    'type' => 'custom',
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
        'im.v2.Sticker.Pack.delete',
        {
            id: 7,
            type: 'custom',
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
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
        'im.v2.Sticker.Pack.delete',
        [
            'id' => 7,
            'type' => 'custom',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.v2.Sticker.Pack.delete", b24.Params{
    	"id":   7,
    	"type": "custom",
    })
    if err != nil {
    	return fmt.Errorf("im.v2.Sticker.Pack.delete: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 7, "type": "custom"});
    let result: Value = client.call_json("im.v2.Sticker.Pack.delete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797236405,
        "finish": 1797236405.143,
        "duration": 0.143,
        "processing": 0,
        "date_start": "2026-12-14T11:20:05+03:00",
        "date_finish": "2026-12-14T11:20:05+03:00",
        "operating_reset_at": 1797237005,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../../data-types.md) | Корневой объект ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../../data-types.md) | `true`, если набор удален ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "PACK_NOT_FOUND",
    "error_description": "PACK_NOT_FOUND"
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

Коды ошибок методов стикеров приходят без текста: в `error_description` повторяется код. Текст есть только у ошибки `100`, и в нем параметр `type` назван `packType`.

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан идентификатор набора `id` ||
|| `400` | `100` | Could not find value for parameter {packType} | Не передан тип набора `type` ||
|| `400` | `PACK_NOT_FOUND` | PACK_NOT_FOUND | Набор с таким `id` не найден ||
|| `400` | `ACCESS_DENIED` | ACCESS_DENIED | Пользователь не автор набора, или в `type` передано `vendor`: встроенный набор удалить нельзя ||
|| `400` | `PACK_IS_BUSY` | PACK_IS_BUSY | С наборами пользователя одновременно выполняется другая операция. Повторите запрос ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./sticker-pack-add.md)
- [{#T}](./sticker-pack-get.md)
- [{#T}](./index.md)
- [Стикеры в чатах: обзор методов](../../../../chats/stickers/index.md)
