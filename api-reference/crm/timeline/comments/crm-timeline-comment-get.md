# Получить информацию о комментарии crm.timeline.comment.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь с правом чтения хотя бы одного связанного элемента CRM

Метод `crm.timeline.comment.get` получает информацию о комментарии в таймлайне CRM.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор комментария, положительное целое число. Получить идентификаторы можно методом [`crm.timeline.comment.list`](./crm-timeline-comment-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":999}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.comment.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":999,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.comment.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimelineCommentGetResult = {
      ID: string
      ENTITY_ID: string
      ENTITY_TYPE: string
      CREATED: ISODate
      COMMENT: string
      AUTHOR_ID: string
      FILES?: Record<string, {
        id: number
        date: ISODate
        type: string
        name: string
        size: number
        image: { width: number; height: number } | false
        authorId: number
        authorName: string
        urlPreview: string | null
        urlShow: string
        urlDownload: string
      }>
    }

    try {
      const response = await $b24.actions.v2.call.make<TimelineCommentGetResult>({
        method: 'crm.timeline.comment.get',
        params: {
          id: 999,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.ENTITY_TYPE, result.COMMENT)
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
      async function getTimelineComment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.comment.get',
            params: {
              id: 999,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.ENTITY_TYPE, result.COMMENT)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTimelineComment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.comment.get(
            bitrix_id=999,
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
                'crm.timeline.comment.get',
                [
                    'id' => 999,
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
        "crm.timeline.comment.get",
        {
            id: 999,
        }, result => {
            if (result.error())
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
        'crm.timeline.comment.get',
        [
            'id' => 999
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.timeline.comment.get", b24.Params{
    	"id": 999,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.timeline.comment.get: %w", err)
    }

    var item struct {
    	ID         b24.ID `json:"ID"`
    	EntityID   b24.ID `json:"ENTITY_ID"`
    	EntityType string `json:"ENTITY_TYPE"`
    	Created    string `json:"CREATED"`
    	Comment    string `json:"COMMENT"`
    	AuthorID   b24.ID `json:"AUTHOR_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 999});
    let result: Value = client.call_json("crm.timeline.comment.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "999",
        "ENTITY_ID": "2",
        "ENTITY_TYPE": "deal",
        "CREATED": "2020-03-02T12:00:00+03:00",
        "COMMENT": "New comment was added",
        "AUTHOR_ID": "1",
        "FILES": {
            "930": {
                "id": 930,
                "date": "2020-03-02T12:00:00+03:00",
                "type": "image",
                "name": "1.gif",
                "size": 43,
                "image": {
                    "width": 1,
                    "height": 1
                },
                "authorId": 1,
                "authorName": "John Dou",
                "urlPreview": "https://my.bitrix24.com/disk/showFile/930/?&ncc=1&width=640&height=640&signature=292f450929833cd881070155e05a2c41b5bb265ea8c8c1bc2108dbcbb56f667f&ts=1718366521&filename=1.gif",
                "urlShow": "https://my.bitrix24.com/disk/showFile/930/?&ncc=1&ts=1718366521&filename=1.gif",
                "urlDownload": "https://my.bitrix24.com/disk/downloadFile/930/?&ncc=1&filename=1.gif"
            },
            "931": {
                "id": 931,
                "date": "2020-03-02T12:00:00+03:00",
                "type": "image",
                "name": "2.gif",
                "size": 43,
                "image": {
                    "width": 1,
                    "height": 1
                },
                "authorId": 1,
                "authorName": "John Dou",
                "urlPreview": "https://my.bitrix24.com/disk/showFile/931/?&ncc=1&width=640&height=640&signature=118de010a40eff06fb9d691ee9235e2ef809a17780e46927bf8b12f8dc3224db&ts=1718366521&filename=2.gif",
                "urlShow": "https://my.bitrix24.com/disk/showFile/931/?&ncc=1&ts=1718366521&filename=2.gif",
                "urlDownload": "https://my.bitrix24.com/disk/downloadFile/931/?&ncc=1&filename=2.gif"
            }
        }
    },
    "time": {
        "start": 1715091541.642592,
        "finish": 1715091541.730599,
        "duration": 0.08800697326660156,
        "date_start": "2024-05-07T17:19:01+03:00",
        "date_finish": "2024-05-07T17:19:01+03:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с информацией о комментарии [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

Полное описание полей — в методе [crm.timeline.comment.fields](./crm-timeline-comment-fields.md#fields). Идентификаторы `ID`, `ENTITY_ID` и `AUTHOR_ID` имеют тип `integer`, но в JSON могут возвращаться строками.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../data-types.md) | Идентификатор комментария ||
|| **ENTITY_ID**
[`integer`](../../../data-types.md) | Идентификатор первого связанного элемента CRM, на чтение которого у пользователя есть право ||
|| **ENTITY_TYPE**
[`string`](../../../data-types.md) | Тип элемента CRM, указанного в `ENTITY_ID` ||
|| **CREATED**
[`datetime`](../../../data-types.md) | Дата и время создания комментария ||
|| **COMMENT**
[`string`](../../../data-types.md) | Текст комментария ||
|| **AUTHOR_ID**
[`integer`](../../../data-types.md) | Идентификатор автора комментария ||
|| **FILES**
[`object`](../../../data-types.md) | Файлы комментария. Ключ — идентификатор файла на Диске, значение — объект файла [(подробное описание)](#files). Поле возвращается, если у комментария есть файлы, доступен модуль Диск и удалось получить данные хотя бы одного файла ||
|#

#### Элемент FILES {#files}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор файла на Диске ||
|| **date**
[`datetime`](../../../data-types.md) | Дата и время создания файла ||
|| **type**
[`string`](../../../data-types.md) | Тип содержимого: `image`, `video` или `file` ||
|| **name**
[`string`](../../../data-types.md) | Имя файла ||
|| **size**
[`integer`](../../../data-types.md) | Размер файла в байтах ||
|| **image**
[`object`](../../../data-types.md), [`boolean`](../../../data-types.md) | Размеры изображения или превью видео: `width` и `height` типа `integer`, в пикселях. Для остальных файлов — `false` ||
|| **authorId**
[`integer`](../../../data-types.md) | Идентификатор пользователя, создавшего файл ||
|| **authorName**
[`string`](../../../data-types.md) | Имя пользователя, создавшего файл ||
|| **urlPreview**
[`string`](../../../data-types.md) или `null` | Ссылка на превью. Если превью недоступно — `null` ||
|| **urlShow**
[`string`](../../../data-types.md) | Ссылка на просмотр изображения или скачивание другого файла ||
|| **urlDownload**
[`string`](../../../data-types.md) | Ссылка на скачивание файла ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Not found."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Not found. | Запись таймлайна с указанным `id` не найдена ||
|| `400` | Пустое значение | Access denied. | Нет права чтения ни одного элемента CRM, связанного с комментарием, или у комментария нет привязок ||
|| `400` | Пустое значение | ID is not defined or invalid. | Параметр `id` не передан или содержит некорректный идентификатор ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-timeline-comment-add.md)
- [{#T}](./crm-timeline-comment-update.md)
- [{#T}](./crm-timeline-comment-list.md)
- [{#T}](./crm-timeline-comment-delete.md)
- [{#T}](./crm-timeline-comment-fields.md)
