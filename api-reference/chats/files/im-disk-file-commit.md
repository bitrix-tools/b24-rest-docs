# Добавить файл в чат im.disk.file.commit

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: участник чата

{% note warning "Устаревший метод" %}

Метод оставлен для поддержки существующих интеграций. Для новой разработки используйте [im.v2.File.upload](../../chat-bots/chat-bots-v2/im.v2/files/file-upload.md): он загружает файл в чат одним вызовом, без предварительной загрузки файла через методы Диска.

{% endnote %}

Метод `im.disk.file.commit` добавляет файл в чат.

Для добавления файла укажите:
- один из параметров идентификатора чата — `CHAT_ID` или `DIALOG_ID`
- один из параметров идентификатора файла — `FILE_ID` или `UPLOAD_ID`

Если передать оба параметра из пары, метод берет `DIALOG_ID`, а не `CHAT_ID`, и `FILE_ID`, а не `UPLOAD_ID`.

Получить идентификатор нового файла можно после загрузки методом [disk.folder.uploadfile](../../disk/folder/disk-folder-upload-file.md). Получить идентификатор существующего файла можно методом:
- [disk.storage.getchildren](../../disk/storage/disk-storage-get-children.md) — если файл находится в корне хранилища
- [disk.folder.getchildren](../../disk/folder/disk-folder-get-children.md) — если файл находится в папке

В чате BitrixGPT проверяются количество, размер и формат файлов: не более 10 файлов в сообщении, размер каждого — до 5 МиБ, формат должен поддерживаться BitrixGPT. Для голосового файла допустим размер до 25 МиБ.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CHAT_ID***
[`integer`](../../data-types.md) | Идентификатор чата.

Обязателен, если не передан `DIALOG_ID` ||
|| **DIALOG_ID***
[`string`](../../data-types.md) | Идентификатор диалога в формате:
- `chatXXX` — чат
- `sgXXX` — чат группы или проекта
- `XXX` — идентификатор пользователя личного чата

Обязателен, если не передан `CHAT_ID` ||
|| **FILE_ID***
[`integer`](../../data-types.md)
[`array`](../../data-types.md) | Идентификатор файла, который лежит на Диске вне папки чата, например на личном Диске пользователя. Можно передать массив идентификаторов.

Метод копирует файл в папку чата и отправляет копию с новым идентификатором.

Обязателен, если не передан `UPLOAD_ID` ||
|| **UPLOAD_ID***
[`integer`](../../data-types.md)
[`array`](../../data-types.md) | Идентификатор файла, который уже загружен в папку чата, например методом [disk.folder.uploadfile](../../disk/folder/disk-folder-upload-file.md). Папку чата возвращает [im.disk.folder.get](./im-disk-folder-get.md). Можно передать массив идентификаторов.

Метод отправляет файл без копирования — идентификатор не меняется. Файл должен быть загружен текущим пользователем.

Обязателен, если не передан `FILE_ID` ||
|| **MESSAGE**
[`string`](../../data-types.md) | Текст сообщения с файлом ||
|| **COPILOT**
[`array`](../../data-types.md) | Массив параметров запроса к BitrixGPT, например `promptCode` — код промпта ||
|| **SILENT_MODE**
[`string`](../../data-types.md) | Параметр для чата Открытых линий

Возможные значения:
- `Y` — не отправлять сообщение с файлом клиенту
- `N` — отправлять сообщение клиенту ||
|| **AS_FILE**
[`string`](../../data-types.md) | Отправить изображение как файл, без сжатия. Только для `UPLOAD_ID`.

Возможные значения:
- `Y` — да
- `N` — нет ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":1489,"UPLOAD_ID":5249,"MESSAGE":"Документы по проекту"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.disk.file.commit
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":1489,"UPLOAD_ID":5249,"MESSAGE":"Документы по проекту","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.disk.file.commit
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FileUploadItem = {
      id: number
      chatId: number
      name: string
      extension: string
      size: number
      status: string
      authorId: number
      authorName: string
      urlPreview: string
      urlShow: string
      urlDownload: string
      isTranscribable: boolean
      isVideoNote: boolean
      isVoiceNote: boolean
      duration: number | null
    }

    type FileModelItem = {
      id: number
      name: string
      storageId: number
      size: number
      etag: string
      links: {
        download: string
        showInGrid: string
        preview?: string
      }
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ImDiskFileCommitResult = {
      FILES: Record<string, FileUploadItem>
      DISK_ID: Array<string | number>
      FILE_MODELS: Record<string, FileModelItem>
      MESSAGE_ID: number
    }

    try {
      const response = await $b24.actions.v2.call.make<ImDiskFileCommitResult>({
        method: 'im.disk.file.commit',
        params: {
          CHAT_ID: 1489,
          UPLOAD_ID: 5249,
          MESSAGE: 'Документы по проекту',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.MESSAGE_ID, result.DISK_ID, result.FILES)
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
      async function commitFileToChat() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.disk.file.commit',
            params: {
              CHAT_ID: 1489,
              UPLOAD_ID: 5249,
              MESSAGE: 'Документы по проекту',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.MESSAGE_ID, result.DISK_ID, result.FILES)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', commitFileToChat)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.disk.file.commit(
            chat_id=1489,
            upload_id=5249,
            message="Документы по проекту",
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
                'im.disk.file.commit',
                [
                    'CHAT_ID' => 1489,
                    'UPLOAD_ID' => 5249,
                    'MESSAGE' => 'Документы по проекту',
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
        'im.disk.file.commit',
        {
            CHAT_ID: 1489,
            UPLOAD_ID: 5249,
            MESSAGE: 'Документы по проекту',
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
        'im.disk.file.commit',
        [
            'CHAT_ID' => 1489,
            'UPLOAD_ID' => 5249,
            'MESSAGE' => 'Документы по проекту',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.disk.file.commit", b24.Params{
    	"CHAT_ID": 1489,
    	"UPLOAD_ID": 5249,
    	"MESSAGE": "Документы по проекту",
    })
    if err != nil {
    	return fmt.Errorf("im.disk.file.commit: %w", err)
    }

    var item struct {
    	MessageID b24.ID `json:"MESSAGE_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.MessageID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CHAT_ID": 1489,
        "UPLOAD_ID": 5249,
        "MESSAGE": "Документы по проекту"
    });
    let result: Value = client.call_json("im.disk.file.commit", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "FILES": {
            "upload5249": {
                "id": 5249,
                "chatId": 1489,
                "date": {},
                "type": "file",
                "name": "image.png",
                "extension": "png",
                "size": 2144,
                "image": {
                    "height": 61,
                    "width": 72
                },
                "status": "done",
                "progress": 100,
                "authorId": 503,
                "authorName": "Иван Иванов",
                "urlPreview": "https://mysite.ru/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                "urlShow": "https://mysite.ru/bitrix/services/main/ajax.php?action=disk.api.file.showImage&SITE_ID=s1&humanRE=1&fileId=5249&width=1280&height=1280&signature=9f56cfa3412e55679012a6c3bef9ff391f1fc7becf6dc42bea2b8d68656934ce&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                "urlDownload": "https://mysite.ru/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                "viewerAttrs": {
                    "viewer": "",
                    "viewerType": "image",
                    "src": "https://mysite.ru/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                    "viewerResized": "",
                    "objectId": "5249",
                    "viewerGroupBy": "1489",
                    "imChatId": 1489,
                    "title": "image.png",
                    "actions": "[{\"type\":\"download\"},{\"type\":\"copyToMe\",\"text\":\"Сохранить на Диск\",\"action\":\"BXIM.disk.saveToDiskAction\",\"params\":{\"fileId\":\"5249\"},\"extension\":\"disk.viewer.actions\",\"buttonIconClass\":\"ui-btn-icon-cloud\"}]"
                },
                "mediaUrl": {
                    "preview": {
                        "250": "https://mysite.ru/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png"
                    }
                },
                "isTranscribable": false,
                "isVideoNote": false,
                "isVoiceNote": false,
                "duration": null
            }
        },
        "DISK_ID": [
            "5249"
        ],
        "FILE_MODELS": {
            "upload5249": {
                "id": 5249,
                "name": "image.png",
                "createTime": {},
                "updateTime": {},
                "deleteTime": null,
                "code": "media_original",
                "xmlId": null,
                "storageId": 663,
                "realObjectId": 5249,
                "parentId": 4821,
                "deletedType": 0,
                "createdBy": "503",
                "updatedBy": "503",
                "deletedBy": "0",
                "uniqueCode": "k7lj3sQxTRWSi6K93Vyh",
                "typeFile": 2,
                "globalContentVersion": 2,
                "fileId": 57077,
                "size": 2144,
                "etag": "73c045036a9e96943fa57316371655c2",
                "links": {
                    "download": "/bitrix/services/main/ajax.php?action=disk.file.download&SITE_ID=s1&fileId=5249",
                    "showInGrid": "/bitrix/tools/disk/focus.php?objectId=5249&action=showObjectInGrid&ncc=1",
                    "preview": "/bitrix/services/main/ajax.php?action=disk.api.file.showImage&SITE_ID=s1&humanRE=1&width=640&height=640&signature=8e152b3f4820b07a3f8ea79a6de60b0ae5a82a57467d08d1e8a8a399afb0330f&fileId=5249"
                }
            }
        },
        "MESSAGE_ID": 84779
    },
    "time": {
        "start": 1772451339,
        "finish": 1772451339.658828,
        "duration": 0.6588280200958252,
        "processing": 0,
        "date_start": "2026-03-02T14:35:39+03:00",
        "date_finish": "2026-03-02T14:35:39+03:00",
        "operating_reset_at": 1772451939,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой объект результата [(подробное описание)](#result-item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result-item {#result-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **FILES**
[`object`](../../data-types.md) | Данные добавленных файлов [(подробное описание)](#files-item) ||
|| **DISK_ID**
[`array`](../../data-types.md) | Идентификаторы отправленных файлов на Диске. Для `FILE_ID` это идентификаторы копий в папке чата ||
|| **FILE_MODELS**
[`object`](../../data-types.md) | Модели добавленных файлов на Диске [(подробное описание)](#file-models-item) ||
|| **MESSAGE_ID**
[`integer`](../../data-types.md) | Идентификатор сообщения с файлами ||
|#

#### Объект FILES {#files-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **upload{id}**
[`object`](../../data-types.md) | Объект файла. Ключ — `upload{id}`, если файл передан в `UPLOAD_ID`, или `disk{id}`, если в `FILE_ID`. `id` в ключе — переданный идентификатор [(подробное описание)](#files-upload-item) ||
|#

#### Объект FILES.upload\{id\} {#files-upload-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор файла на Диске ||
|| **chatId**
[`integer`](../../data-types.md) | Идентификатор чата ||
|| **date**
[`object`](../../data-types.md) | Дата создания файла ||
|| **type**
[`string`](../../data-types.md) | Тип элемента ||
|| **name**
[`string`](../../data-types.md) | Имя файла ||
|| **extension**
[`string`](../../data-types.md) | Расширение файла ||
|| **size**
[`integer`](../../data-types.md) | Размер файла в байтах ||
|| **image**
[`object`](../../data-types.md)
[`boolean`](../../data-types.md) | Размеры изображения или превью видео [(подробное описание)](#files-upload-image). Если размеров нет, например у документа, — `false` ||
|| **status**
[`string`](../../data-types.md) | Статус обработки файла ||
|| **progress**
[`integer`](../../data-types.md) | Прогресс обработки файла в процентах ||
|| **authorId**
[`integer`](../../data-types.md) | Идентификатор автора файла ||
|| **authorName**
[`string`](../../data-types.md) | Имя автора файла ||
|| **urlPreview**
[`string`](../../data-types.md) | Ссылка на превью файла ||
|| **urlShow**
[`string`](../../data-types.md) | Ссылка на просмотр файла ||
|| **urlDownload**
[`string`](../../data-types.md) | Ссылка на скачивание файла ||
|| **viewerAttrs**
[`object`](../../data-types.md)
[`null`](../../data-types.md) | Параметры просмотрщика файла [(подробное описание)](#files-upload-viewer-attrs). Если параметры получить не удалось — `null` ||
|| **mediaUrl**
[`object`](../../data-types.md) | Ссылки на медиафайл [(подробное описание)](#files-upload-media-url) ||
|| **isTranscribable**
[`boolean`](../../data-types.md) | Доступна ли расшифровка файла ||
|| **isVideoNote**
[`boolean`](../../data-types.md) | Является ли файл видеосообщением ||
|| **isVoiceNote**
[`boolean`](../../data-types.md) | Является ли файл голосовым сообщением ||
|| **duration**
[`integer`](../../data-types.md) | Длительность аудио или видео. У остальных файлов — `null` ||
|#

#### Объект image {#files-upload-image}

#|
|| **Название**
`тип` | **Описание** ||
|| **height**
[`integer`](../../data-types.md) | Высота изображения ||
|| **width**
[`integer`](../../data-types.md) | Ширина изображения ||
|#

#### Объект viewerAttrs {#files-upload-viewer-attrs}

#|
|| **Название**
`тип` | **Описание** ||
|| **viewer**
[`string`](../../data-types.md) | Идентификатор просмотрщика ||
|| **viewerType**
[`string`](../../data-types.md) | Тип просмотрщика ||
|| **src**
[`string`](../../data-types.md) | Источник файла для просмотрщика ||
|| **viewerResized**
[`string`](../../data-types.md) | Источник уменьшенной версии файла ||
|| **objectId**
[`string`](../../data-types.md) | Идентификатор объекта в просмотрщике ||
|| **viewerGroupBy**
[`string`](../../data-types.md) | Идентификатор группы просмотра ||
|| **imChatId**
[`integer`](../../data-types.md) | Идентификатор чата для просмотрщика ||
|| **title**
[`string`](../../data-types.md) | Заголовок в просмотрщике ||
|| **actions**
[`string`](../../data-types.md) | Список действий в просмотрщике в формате JSON-строки ||
|#

#### Объект mediaUrl {#files-upload-media-url}

#|
|| **Название**
`тип` | **Описание** ||
|| **preview**
[`object`](../../data-types.md) | Набор ссылок на превью файла по размерам [(подробное описание)](#files-upload-media-url-preview) ||
|#

#### Объект mediaUrl.preview {#files-upload-media-url-preview}

#|
|| **Название**
`тип` | **Описание** ||
|| **250**
[`string`](../../data-types.md) | Ссылка на превью шириной 250 px ||
|#

#### Объект FILE_MODELS {#file-models-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **upload{id}**
[`object`](../../data-types.md) | Объект модели файла. Ключ строится так же, как в `FILES`: `upload{id}` или `disk{id}` [(подробное описание)](#file-models-upload-item) ||
|#

#### Объект FILE_MODELS.upload\{id\} {#file-models-upload-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор файла на Диске ||
|| **name**
[`string`](../../data-types.md) | Имя файла ||
|| **createTime**
[`object`](../../data-types.md) | Дата создания файла ||
|| **updateTime**
[`object`](../../data-types.md) | Дата обновления файла ||
|| **deleteTime**
[`null`](../../data-types.md) | Дата удаления файла. У только что отправленного файла — `null` ||
|| **code**
[`string`](../../data-types.md) | Код типа файла ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор, может быть `null` ||
|| **storageId**
[`integer`](../../data-types.md) | Идентификатор хранилища ||
|| **realObjectId**
[`integer`](../../data-types.md) | Идентификатор реального объекта ||
|| **parentId**
[`integer`](../../data-types.md) | Идентификатор родительской папки ||
|| **deletedType**
[`integer`](../../data-types.md) | Тип удаления ||
|| **createdBy**
[`string`](../../data-types.md) | Идентификатор автора создания ||
|| **updatedBy**
[`string`](../../data-types.md) | Идентификатор автора обновления ||
|| **deletedBy**
[`string`](../../data-types.md) | Идентификатор автора удаления ||
|| **uniqueCode**
[`string`](../../data-types.md) | Уникальный код файла ||
|| **typeFile**
[`integer`](../../data-types.md) | Числовой код типа файла ||
|| **globalContentVersion**
[`integer`](../../data-types.md) | Глобальная версия контента ||
|| **fileId**
[`integer`](../../data-types.md) | Идентификатор связанного файла ||
|| **size**
[`integer`](../../data-types.md) | Размер файла в байтах ||
|| **etag**
[`string`](../../data-types.md) | ETag файла ||
|| **links**
[`object`](../../data-types.md) | Ссылки для работы с файлом [(подробное описание)](#file-models-upload-links) ||
|#

#### Объект links {#file-models-upload-links}

#|
|| **Название**
`тип` | **Описание** ||
|| **download**
[`string`](../../data-types.md) | Ссылка на скачивание файла ||
|| **showInGrid**
[`string`](../../data-types.md) | Ссылка на показ файла в сетке ||
|| **preview**
[`string`](../../data-types.md) | Ссылка на превью файла. Есть только у файлов с превью, например у изображений ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "CHAT_ID_EMPTY",
    "error_description": "Chat ID can't be empty"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `CHAT_ID_EMPTY` | Chat ID can't be empty | Возможные причины:
- не передан один из обязательных параметров `CHAT_ID` или `DIALOG_ID`
- передан пустой `CHAT_ID` ||
|| `400` | `DIALOG_ID_EMPTY` | Dialog ID can't be empty | Передан пустой или некорректный `DIALOG_ID` ||
|| `400` | `FILES_ERROR` | List of files in not specified | Не передан ни `FILE_ID`, ни `UPLOAD_ID`, или передан пустой массив ||
|| `400` | `SAVE_ERROR` | Error during saving file to chat | Не удалось сохранить файл в чат, например файл из `UPLOAD_ID` загрузил другой пользователь ||
|| `400` | `DISK_QUOTA_EXCEEDED` | Disk quota exceeded | На Диске не хватает места, чтобы скопировать файлы из `FILE_ID` в папку чата. В ответе дополнительно приходит поле `infoHelperCode` ||
|| `400` | `INVALID_FILE_FORMAT` | — | Формат файла не поддерживается в чате BitrixGPT ||
|| `400` | `FILE_TOO_LARGE` | — | Превышен допустимый размер файла в чате BitrixGPT: 5 МиБ для обычного файла или 25 МиБ для голосового ||
|| `400` | `TOO_MANY_FILES` | — | В сообщение чата BitrixGPT добавлено больше 10 файлов ||
|| `400` | `FILE_METADATA_UNAVAILABLE` | — | Не удалось получить данные файла для проверки в чате BitrixGPT ||
|| `400` | `ACCESS_ERROR` | You don't have access to this chat | Пользователь не состоит в чате или чат не существует ||
|| `403` | `FILE_ACCESS_ERROR` | You don't have access to the specified file | У пользователя нет доступа к файлу из `FILE_ID` или `UPLOAD_ID`, или файла с таким идентификатором нет ||
|| `403` | `ACCESS_ERROR` | Action unavailable | Отправлять сообщения в общий чат запрещено настройками Битрикс24 ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-disk-file-save.md)
- [{#T}](./im-disk-file-delete.md)
- [{#T}](./im-disk-folder-get.md)
- [{#T}](./index.md)
