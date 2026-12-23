# Загрузить файл стикера im.v2.Sticker.upload

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: сотрудник компании. Пользователям экстранета, гостям коллаба и гостям метод недоступен

Метод `im.v2.Sticker.upload` загружает файл будущего стикера и возвращает его токен. Токен передают в метод [im.v2.Sticker.Pack.add](./sticker-pack-add.md), чтобы создать набор, или в [im.v2.Sticker.add](./sticker-add.md), чтобы добавить стикер в свой набор.

Метод принимает запрос только методом POST и не работает в [batch](../../../../../settings/how-to-call-rest-api/batch.md). Один вызов загружает один файл размером до 512 000 байт.

Токен работает только в том вебхуке или приложении, которое загрузило файл. Если передать его из другого вебхука или приложения, методы [im.v2.Sticker.Pack.add](./sticker-pack-add.md) и [im.v2.Sticker.add](./sticker-add.md) вернут ошибку `BROKEN_FILE`.

Формат файла метод проверяет не полностью: файл, который не подходит под [требования к стикеру](./index.md#file-requirements), может загрузиться без ошибки. Тогда такой файл не попадет в набор при вызове [im.v2.Sticker.Pack.add](./sticker-pack-add.md) или [im.v2.Sticker.add](./sticker-add.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../../data-types.md) | Объект с данными файла [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../../data-types.md) | Имя файла с расширением, например `thumbs-up.png`. До 255 символов ||
|| **type**
[`string`](../../../../data-types.md) | MIME-тип файла, например `image/png`. Если не передать, Битрикс24 определит тип по расширению в `name` ||
|| **content***
[`string`](../../../../data-types.md) | Содержимое файла в кодировке [Base64](../../../../files/how-to-upload-files.md#kak-kodirovat-fajl-v-base64) ||
|#

{% note info "" %}

Как подготовить значение для `fields.content`:

1. Прочитайте файл в бинарном виде.
2. Закодируйте содержимое в Base64.
3. Передайте только строку Base64, без префикса `data:*/*;base64,`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

В примерах в `content` передана картинка PNG размером 1 × 1 пиксель, чтобы строка Base64 была короткой. Для своего стикера передайте Base64 его файла.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"thumbs-up.png","type":"image/png","content":"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.v2.Sticker.upload
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"thumbs-up.png","type":"image/png","content":"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.v2.Sticker.upload
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StickerUploadResult = {
      token: string
      uuid: string
    }

    try {
      const response = await $b24.actions.v2.call.make<StickerUploadResult>({
        method: 'im.v2.Sticker.upload',
        params: {
          fields: {
            name: 'thumbs-up.png',
            type: 'image/png',
            content: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Token:', result.token)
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
      async function uploadStickerFile() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.v2.Sticker.upload',
            params: {
              fields: {
                name: 'thumbs-up.png',
                type: 'image/png',
                content: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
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
          console.info('Token:', result.token)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', uploadStickerFile)
    </script>
    ```

- Python

    У метода пока нет готовой обертки в `b24pysdk`. Вызовите его через `bitrix_token.call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="im.v2.Sticker.upload",
            params={
                "fields": {
                    "name": "thumbs-up.png",
                    "type": "image/png",
                    "content": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
                },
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
                'im.v2.Sticker.upload',
                [
                    'fields' => [
                        'name' => 'thumbs-up.png',
                        'type' => 'image/png',
                        // для своего файла: base64_encode(file_get_contents('/path/to/thumbs-up.png'))
                        'content' => 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                    ],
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
        'im.v2.Sticker.upload',
        {
            fields: {
                name: 'thumbs-up.png',
                type: 'image/png',
                content: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
            },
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
        'im.v2.Sticker.upload',
        [
            'fields' => [
                'name' => 'thumbs-up.png',
                'type' => 'image/png',
                // для своего файла: base64_encode(file_get_contents('/path/to/thumbs-up.png'))
                'content' => 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.v2.Sticker.upload", b24.Params{
    	"fields": b24.Params{
    		"name":    "thumbs-up.png",
    		"type":    "image/png",
    		"content": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
    	},
    })
    if err != nil {
    	return fmt.Errorf("im.v2.Sticker.upload: %w", err)
    }

    var item struct {
    	Token string `json:"token"`
    	UUID  string `json:"uuid"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Token, item.UUID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "thumbs-up.png",
            "type": "image/png",
            "content": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
        }
    });
    let result: Value = client.call_json("im.v2.Sticker.upload", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "token": "sticker_token_1",
        "uuid": "92d964e2-238b-42c4-9823-4c6884668a43"
    },
    "time": {
        "start": 1797236405,
        "finish": 1797236405.214,
        "duration": 0.214,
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
|| **token**
[`string`](../../../../data-types.md) | Токен загруженного файла. Передайте его в `uuids` или `items[].uuid` методов [im.v2.Sticker.Pack.add](./sticker-pack-add.md) и [im.v2.Sticker.add](./sticker-add.md) ||
|| **uuid**
[`string`](../../../../data-types.md) | Идентификатор загрузки. Методы добавления возвращают его в `uuids`, чтобы показать, какой стикер получился из этого файла ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "FILE_LIMIT_EXCEEDED",
    "error_description": "FILE_LIMIT_EXCEEDED"
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

Коды ошибок методов стикеров приходят без текста: в `error_description` повторяется код. Свой текст есть у ошибок `100`, `INVALID_FILENAME`, `INVALID_CONTENT_TYPE` и `0`.

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан объект `fields` ||
|| `400` | `BROKEN_FILE` | BROKEN_FILE | Имя файла пустое или состоит из пробелов, содержимое пустое или не строка Base64 ||
|| `400` | `INVALID_FILENAME` | Filename is invalid. | Имя файла длиннее 255 символов ||
|| `400` | `INVALID_CONTENT_TYPE` | Content-Type header is required. | В `type` передан не MIME-тип. Передайте, например, `image/png` или не передавайте `type` ||
|| `400` | `FILE_LIMIT_EXCEEDED` | FILE_LIMIT_EXCEEDED | Файл больше 512 000 байт ||
|| `400` | `0` | File is too large | Изображение слишком большое по ширине и высоте, например 600 × 600 пикселей. Сторона стикера — не больше 512 пикселей ||
|| `400` | `ACCESS_DENIED` | ACCESS_DENIED | Метод вызвал пользователь экстранета, гость коллаба или гость, или метод вызван не через вебхук и не из приложения ||
|| `400` | `SAVE_FILE_FAILED` | — | Не удалось сохранить файл ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./sticker-pack-add.md)
- [{#T}](./sticker-add.md)
- [{#T}](./index.md)
- [Стикеры в чатах: обзор методов](../../../../chats/stickers/index.md)
