# Сохранить файл на свой диск im.disk.file.save

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к файлу, например участник чата, в который отправили файл

{% note info "" %}

Метод относится к группе [im.disk.*](./index.md#all-methods) предыдущего поколения API мессенджера. Замены в `im.v2` у него пока нет — используйте этот метод.

{% endnote %}

Метод `im.disk.file.save` сохраняет копию файла из чата на личный диск пользователя. У копии новый идентификатор, исходный файл в чате не меняется.

Файл сохраняется в папку *Сохраненные файлы*. Если папки нет, система создаст ее автоматически.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **FILE_ID***
[`integer`](../../data-types.md) | Идентификатор файла на Диске из сообщения чата. Его возвращает метод [im.dialog.messages.get](../messages/im-dialog-messages-get.md) в поле `result.files[].id` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FILE_ID":5155}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.disk.file.save
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FILE_ID":5155,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.disk.file.save
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FileSaveResult = {
      folder: {
        id: number
        name: string
      }
      file: {
        id: number
        name: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<FileSaveResult>({
        method: 'im.disk.file.save',
        params: {
          FILE_ID: 5155,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.folder, result.file)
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
      async function saveFileToDisk() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.disk.file.save',
            params: {
              FILE_ID: 5155,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.folder, result.file)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', saveFileToDisk)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.disk.file.save(
            file_id=5155,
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
                'im.disk.file.save',
                [
                    'FILE_ID' => 5155,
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
        'im.disk.file.save',
        {
            FILE_ID: 5155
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
        'im.disk.file.save',
        [
            'FILE_ID' => 5155,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.disk.file.save", b24.Params{
    	"FILE_ID": 5155,
    })
    if err != nil {
    	return fmt.Errorf("im.disk.file.save: %w", err)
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
    let params = json!({"FILE_ID": 5155});
    let result: Value = client.call_json("im.disk.file.save", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "folder": {
            "id": 4821,
            "name": "Сохраненные файлы"
        },
        "file": {
            "id": 5159,
            "name": "image.jpg"
        }
    },
    "time": {
        "start": 1772193101,
        "finish": 1772193101.625023,
        "duration": 0.6250228881835938,
        "processing": 0,
        "date_start": "2026-02-27T14:51:41+03:00",
        "date_finish": "2026-02-27T14:51:41+03:00",
        "operating_reset_at": 1772193701,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **result.folder**
[`object`](../../data-types.md) | Папка *Сохраненные файлы* на личном диске [(подробное описание)](#folder) ||
|| **result.file**
[`object`](../../data-types.md) | Сохраненный файл [(подробное описание)](#file) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект folder {#folder}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор папки ||
|| **name**
[`string`](../../data-types.md) | Название папки на языке Битрикс24, например *Сохраненные файлы* ||
|#

#### Объект file {#file}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор сохраненного файла ||
|| **name**
[`string`](../../data-types.md) | Название сохраненного файла ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "FILE_ID_EMPTY",
    "error_description": "File ID can't be empty"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `FILE_ID_EMPTY` | File ID can't be empty | Не передан или передан пустым обязательный параметр `FILE_ID` ||
|| `400` | `FILE_SAVE_ERROR` | File ID can't be saved | Возможные причины:
- у пользователя нет доступа к файлу
- указанный файл не найден
- Диск отключен
- не удалось сохранить файл в папку *Сохраненные файлы*, например, при отсутствии места
- не удалось создать папку *Сохраненные файлы* ||
|| `403` | `VIDEO_NOTE_DOWNLOAD_RESTRICTED` | Cannot download video notes. | Файл — видеосообщение, а скачивание видеосообщений отключено в настройках Битрикс24 или недоступно гостям и внешним пользователям ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-disk-file-commit.md)
- [{#T}](./im-disk-file-delete.md)
- [{#T}](./im-disk-folder-get.md)
- [{#T}](./index.md)
