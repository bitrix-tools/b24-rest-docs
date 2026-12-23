# Получить версию файла disk.version.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`disk`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Чтение» для нужного файла

Метод `disk.version.get` возвращает версию файла.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id*** 
[`integer`](../../data-types.md) | Идентификатор версии файла.

Идентификатор можно получить с помощью метода [disk.file.getVersions](../file/disk-file-get-versions.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7169}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/disk.version.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7169,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/disk.version.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DiskVersionGetResult = {
      ID: string
      OBJECT_ID: string
      SIZE: string
      NAME: string
      GLOBAL_CONTENT_VERSION: string
      CREATE_TIME: ISODate
      CREATED_BY: string
      DOWNLOAD_URL: string
    }

    try {
      const response = await $b24.actions.v2.call.make<DiskVersionGetResult>({
        method: 'disk.version.get',
        params: {
          id: 7169,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Version:', result.ID, 'File:', result.NAME, 'Size:', result.SIZE, 'Created:', result.CREATE_TIME)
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
      async function getVersion() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'disk.version.get',
            params: {
              id: 7169,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Version:', result.ID, 'File:', result.NAME, 'Size:', result.SIZE, 'Created:', result.CREATE_TIME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getVersion)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.disk.version.get(
            bitrix_id=7169,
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
                'disk.version.get',
                [
                    'id' => 7169
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching disk version: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'disk.version.get',
        {
            id: 7169
        },
        function (result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'disk.version.get',
        [
            'id' => 7169
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "disk.version.get", b24.Params{
    	"id": 7169,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("disk.version.get: %w", err)
    }

    var item struct {
    	ID                   b24.ID `json:"ID"`
    	ObjectID             b24.ID `json:"OBJECT_ID"`
    	Size                 string `json:"SIZE"`
    	Name                 string `json:"NAME"`
    	GlobalContentVersion string `json:"GLOBAL_CONTENT_VERSION"`
    	CreateTime           string `json:"CREATE_TIME"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.ObjectID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 7169});
    let result: Value = client.call_json("disk.version.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "7169",
        "OBJECT_ID": "8903",
        "SIZE": "52486",
        "NAME": "Picture.png",
        "GLOBAL_CONTENT_VERSION": "1",
        "CREATE_TIME": "2025-12-23T10:30:01+03:00",
        "CREATED_BY": "1269",
        "IS_PASSWORD_PROTECTED": false,
        "DOWNLOAD_URL": "https://test.bitrix24.ru/rest/download.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=disk%7Ca1b2c3..."
    },
    "time": {
        "start": 1766496433,
        "finish": 1766496433.618999,
        "duration": 0.6189990043640137,
        "processing": 0,
        "date_start": "2025-12-23T14:27:13+03:00",
        "date_finish": "2025-12-23T14:27:13+03:00",
        "operating_reset_at": 1766497033,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными о версии [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../data-types.md) | Идентификатор версии ||
|| **OBJECT_ID**
[`integer`](../../data-types.md) | Идентификатор файла, к которому принадлежит версия ||
|| **SIZE**
[`integer`](../../data-types.md) | Размер версии в байтах ||
|| **NAME**
[`string`](../../data-types.md) | Название файла на момент создания версии ||
|| **GLOBAL_CONTENT_VERSION**
[`integer`](../../data-types.md) | Инкрементальный счетчик версии файла ||
|| **CREATE_TIME**
[`string`](../../data-types.md) | Время создания версии ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Идентификатор пользователя, который создал версию ||
|| **IS_PASSWORD_PROTECTED**
[`boolean`](../../data-types.md) | Признак, что версия файла защищена паролем. Битрикс24 проверяет только документы Word, Excel и PowerPoint в форматах DOCX, XLSX, PPTX и похожих. Для остальных файлов и для документов, которые еще не проверены, приходит `false` ||
|| **DOWNLOAD_URL**
[`string`](../../data-types.md) | Ссылка на скачивание версии ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"ERROR_ARGUMENT",
    "error_description":"Invalid value of parameter { Parameter #0 [ <required> $id ] }."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_ARGUMENT` | Invalid value of parameter { Parameter #0 [ <required> $id ] }. | Параметр `id` не передан ||
|| `400` | `ERROR_NOT_FOUND` | Could not find entity with id 'X'. | Версия с указанным `id` не найдена или значение `id` нельзя сопоставить с существующей версией ||
|| `403` | `ACCESS_DENIED` | Access denied! | Недостаточно прав на чтение файла ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](../file/disk-file-get-versions.md)
- [{#T}](../file/disk-file-get.md)
- [{#T}](../index.md)
