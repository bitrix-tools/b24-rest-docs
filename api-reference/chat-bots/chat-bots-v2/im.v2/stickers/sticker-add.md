# Добавить стикеры в набор im.v2.Sticker.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: автор набора. Пользователям экстранета, гостям коллаба и гостям метод недоступен

Метод `im.v2.Sticker.add` добавляет стикеры в пользовательский набор. Файлы сначала загрузите методом [im.v2.Sticker.upload](./sticker-upload.md) и передайте их токены. Метод возвращает все стикеры набора, включая добавленные.

В наборе может быть до 50 стикеров. Требования к файлам описаны в [обзоре методов](./index.md#file-requirements).

Если часть файлов не подойдет под требования, метод ответит 200 и добавит только подходящие файлы. Об отклоненных файлах он не сообщит: сверяйте `uuids` ответа с загруженными файлами — файла, которого там нет, в наборе нет. Если не подойдет ни один файл, метод вернет ошибку.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **packId***
[`integer`](../../../../data-types.md) | Идентификатор набора. Его возвращает метод [im.v2.Sticker.Pack.add](./sticker-pack-add.md) в поле `pack.id` ||
|| **packType***
[`string`](../../../../data-types.md) | Тип набора: `custom` ||
|| **uuids***
[`array`](../../../../data-types.md) | Массив токенов загруженных файлов. Передавайте `token` из ответа [im.v2.Sticker.upload](./sticker-upload.md), а не `uuid`. Не больше 50 файлов.

Обязателен, если не передан `items` ||
|| **items***
[`array`](../../../../data-types.md) | Массив объектов файлов. Нужен для анимированных стикеров: у каждого файла WebM должен быть кадр-превью [(подробное описание)](#items).

Обязателен, если не передан `uuids` ||
|#

### Параметр items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **uuid***
[`string`](../../../../data-types.md) | Токен загруженного файла стикера. Передавайте `token` из ответа [im.v2.Sticker.upload](./sticker-upload.md), а не `uuid` ||
|| **previewUuid**
[`string`](../../../../data-types.md) | Токен кадра-превью для анимированного стикера: картинки PNG, JPEG или WebP, загруженной методом [im.v2.Sticker.upload](./sticker-upload.md). Без него анимированный стикер не добавится ||
|#

Передавайте файлы одним способом: `uuids` или `items`. Если передать оба параметра, метод не прочитает файлы и вернет ошибку `EMPTY_STICKERS`.

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"packId":7,"packType":"custom","uuids":["sticker_token_2"]}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.v2.Sticker.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"packId":7,"packType":"custom","uuids":["sticker_token_2"],"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.v2.Sticker.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type Sticker = {
      id: number
      uri: string
      previewUri: string
      type: 'image' | 'webm'
      width: number
      height: number
      packId: number
      packType: 'custom' | 'vendor'
      sort: number
    }

    type StickerPack = {
      id: number
      name: string
      type: 'custom' | 'vendor'
      authorId: number | null
      isAdded: boolean
    }

    type StickerAddResult = {
      stickers: Sticker[]
      pack: StickerPack
      uuids: Array<{ id: number, packId: number, packType: string, uuid: string | null }>
    }

    try {
      const response = await $b24.actions.v2.call.make<StickerAddResult>({
        method: 'im.v2.Sticker.add',
        params: {
          packId: 7,
          packType: 'custom',
          uuids: ['sticker_token_2'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pack ID:', result.pack.id, '| Stickers:', result.stickers.length)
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
      async function addStickers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.v2.Sticker.add',
            params: {
              packId: 7,
              packType: 'custom',
              uuids: ['sticker_token_2'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Pack ID:', result.pack.id, '| Stickers:', result.stickers.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addStickers)
    </script>
    ```

- Python

    У метода пока нет готовой обертки в `b24pysdk`. Вызовите его через `bitrix_token.call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="im.v2.Sticker.add",
            params={
                "packId": 7,
                "packType": "custom",
                "uuids": ["sticker_token_2"],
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
                'im.v2.Sticker.add',
                [
                    'packId' => 7,
                    'packType' => 'custom',
                    'uuids' => ['sticker_token_2'],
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
        'im.v2.Sticker.add',
        {
            packId: 7,
            packType: 'custom',
            uuids: ['sticker_token_2'],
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
        'im.v2.Sticker.add',
        [
            'packId' => 7,
            'packType' => 'custom',
            'uuids' => ['sticker_token_2'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.v2.Sticker.add", b24.Params{
    	"packId":   7,
    	"packType": "custom",
    	"uuids":    []string{"sticker_token_2"},
    })
    if err != nil {
    	return fmt.Errorf("im.v2.Sticker.add: %w", err)
    }

    var item struct {
    	Stickers []struct {
    		ID   b24.ID `json:"id"`
    		URI  string `json:"uri"`
    		Type string `json:"type"`
    	} `json:"stickers"`
    	Pack struct {
    		ID   b24.ID `json:"id"`
    		Name string `json:"name"`
    	} `json:"pack"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Pack.ID, item.Pack.Name, len(item.Stickers))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"packId": 7, "packType": "custom", "uuids": ["sticker_token_2"]});
    let result: Value = client.call_json("im.v2.Sticker.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "stickers": [
            {
                "id": 3,
                "uri": "https://mysite.bitrix24.ru/upload/im/ad8/ad89da88308cb8f1d25b19a8e060877b/3fee9d5c08aeb7fb0b0c3c34ee382d1e.png",
                "previewUri": "https://mysite.bitrix24.ru/upload/im/ad8/ad89da88308cb8f1d25b19a8e060877b/3fee9d5c08aeb7fb0b0c3c34ee382d1e.png",
                "type": "image",
                "width": 128,
                "height": 128,
                "packId": 7,
                "packType": "custom",
                "sort": 3
            },
            {
                "id": 5,
                "uri": "https://mysite.bitrix24.ru/upload/im/87b/87bb7886b009d76215c9b80fc1d058e2/353c8331a9a1224a53e3d409f1646374.png",
                "previewUri": "https://mysite.bitrix24.ru/upload/im/87b/87bb7886b009d76215c9b80fc1d058e2/353c8331a9a1224a53e3d409f1646374.png",
                "type": "image",
                "width": 96,
                "height": 96,
                "packId": 7,
                "packType": "custom",
                "sort": 5
            }
        ],
        "pack": {
            "id": 7,
            "name": "Команда продаж",
            "type": "custom",
            "authorId": 1,
            "isAdded": true
        },
        "uuids": [
            {
                "id": 3,
                "packId": 7,
                "packType": "custom",
                "uuid": null
            },
            {
                "id": 5,
                "packId": 7,
                "packType": "custom",
                "uuid": "88396659-c140-4496-8ae8-1d76e0508839"
            }
        ]
    },
    "time": {
        "start": 1797236405,
        "finish": 1797236405.291,
        "duration": 0.291,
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
|| **stickers**
[`array`](../../../../data-types.md) | Все стикеры набора [(подробное описание)](#stickers) ||
|| **pack**
[`object`](../../../../data-types.md) | Данные набора [(подробное описание)](#pack) ||
|| **uuids**
[`array`](../../../../data-types.md) | Какой стикер получился из какого загруженного файла [(подробное описание)](#uuids) ||
|#

#### Элемент массива stickers {#stickers}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | Идентификатор стикера ||
|| **uri**
[`string`](../../../../data-types.md) | Ссылка на файл стикера ||
|| **previewUri**
[`string`](../../../../data-types.md) | Ссылка на превью стикера. У картинки совпадает с `uri` ||
|| **type**
[`string`](../../../../data-types.md) | Тип стикера:
- `image` — картинка
- `webm` — анимация ||
|| **width**
[`integer`](../../../../data-types.md) | Ширина стикера в пикселях ||
|| **height**
[`integer`](../../../../data-types.md) | Высота стикера в пикселях ||
|| **packId**
[`integer`](../../../../data-types.md) | Идентификатор набора ||
|| **packType**
[`string`](../../../../data-types.md) | Тип набора: `custom` — пользовательский, `vendor` — встроенный набор Битрикс24 ||
|| **sort**
[`integer`](../../../../data-types.md) | Порядок стикера в наборе ||
|#

#### Объект pack {#pack}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | Идентификатор набора ||
|| **name**
[`string`](../../../../data-types.md) | Название набора ||
|| **type**
[`string`](../../../../data-types.md) | Тип набора: `custom` — пользовательский, `vendor` — встроенный набор Битрикс24 ||
|| **authorId**
[`integer`](../../../../data-types.md)
[`null`](../../../../data-types.md) | Идентификатор автора набора. У встроенного набора — `null` ||
|| **isAdded**
[`boolean`](../../../../data-types.md) | Есть ли набор в списке стикеров текущего пользователя в мессенджере ||
|#

#### Элемент массива uuids {#uuids}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | Идентификатор стикера ||
|| **packId**
[`integer`](../../../../data-types.md) | Идентификатор набора ||
|| **packType**
[`string`](../../../../data-types.md) | Тип набора ||
|| **uuid**
[`string`](../../../../data-types.md) | Значение `uuid` из ответа [im.v2.Sticker.upload](./sticker-upload.md), по которому создан стикер. У стикеров, которые были в наборе до вызова, — `null` ||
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

Коды ошибок методов стикеров приходят без текста: в `error_description` повторяется код. Текст есть только у ошибки `100`.

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {packId} | Не передан идентификатор набора `packId` ||
|| `400` | `100` | Could not find value for parameter {packType} | Не передан тип набора `packType` ||
|| `400` | `EMPTY_STICKERS` | EMPTY_STICKERS | Не переданы файлы: нет ни `uuids`, ни `items`, массив пустой или переданы оба параметра сразу ||
|| `400` | `PACK_NOT_FOUND` | PACK_NOT_FOUND | Набор с таким `packId` не найден ||
|| `400` | `ACCESS_DENIED` | ACCESS_DENIED | Пользователь не автор набора, или метод вызвал пользователь экстранета, гость коллаба или гость ||
|| `400` | `MAX_STICKERS_ERROR` | MAX_STICKERS_ERROR | После добавления в наборе стало бы больше 50 стикеров ||
|| `400` | `BROKEN_FILE` | BROKEN_FILE | Токен не найден, файл загружен другим вебхуком или приложением или файл поврежден ||
|| `400` | `WRONG_FILE_FORMAT` | WRONG_FILE_FORMAT | Файл не PNG, JPEG, WebP или WebM, картинка WebP анимированная или передана анимация WebM, а анимированные стикеры на этом Битрикс24 недоступны ||
|| `400` | `WRONG_VIDEO_CODEC` | WRONG_VIDEO_CODEC | Анимация WebM записана не в кодеке VP9 с альфа-каналом ||
|| `400` | `FILE_LIMIT_EXCEEDED` | FILE_LIMIT_EXCEEDED | Файл не подходит по размеру: больше 512 000 байт для картинки или 262 144 байт для анимации, сторона больше 512 пикселей, анимация длиннее 3000 мс или чаще 30 кадров в секунду ||
|| `400` | `PREVIEW_REQUIRED` | PREVIEW_REQUIRED | Для анимированного стикера не передан `previewUuid` или превью не подходит под [требования к картинке](./index.md#file-requirements) ||
|| `400` | `PACK_IS_BUSY` | PACK_IS_BUSY | С наборами пользователя одновременно выполняется другая операция. Повторите запрос ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./sticker-upload.md)
- [{#T}](./sticker-pack-add.md)
- [{#T}](./sticker-pack-get.md)
- [{#T}](./sticker-pack-delete.md)
- [{#T}](./index.md)
- [Стикеры в чатах: обзор методов](../../../../chats/stickers/index.md)
