# Прикрепить запись к завершенному звонку telephony.externalCall.attachRecord

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`telephony`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `telephony.externalCall.attachRecord` прикрепляет запись к завершенному звонку и к CRM-делу звонка.

Вызывайте метод после [telephony.externalCall.finish](./telephony-external-call-finish.md), когда запись готова.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CALL_ID***
[`string`](../data-types.md) | Идентификатор звонка из метода [telephony.externalCall.register](./telephony-external-call-register.md).

Если вызвать метод повторно для одного и того же звонка, новая запись заменит ранее прикрепленную ||
|| **RECORD_URL**
[`string`](../data-types.md) | URL записи на внешнем сервере. Битрикс24 скачивает файл по ссылке. Если параметр передан, `FILE_CONTENT` не используется.

Рекомендуется использовать только если файл доступен стабильно и быстро.

Требования к ссылке:
- схема `http` или `https`
- все IP-адреса домена, IPv4 и IPv6, публичные. Если хотя бы один адрес непубличный, например из локальной сети, `127.0.0.1` или `100.64.0.0/10`, Битрикс24 не скачивает файл и метод возвращает ошибку
- в ссылке указан домен, IPv6-адрес вместо домена не поддерживается
- не больше 5 редиректов, адрес каждого редиректа проверяется по тем же правилам

Запись из внутренней сети передайте в `FILE_CONTENT` или загрузите по `uploadUrl`.

Возможные форматы файла:
- `mp3`
- `wav`
- `flac`

Размер файла — до 512 МБ ||
|| **FILENAME**
[`string`](../data-types.md) | Имя файла записи. Обязательный, если не передан `RECORD_URL`.

Если передан `FILE_CONTENT`, возможные расширения:
- `wav`
- `mp3`

Если `FILE_CONTENT` не передан, расширение проверяется при загрузке файла по `uploadUrl`: допустимы только `wav` и `mp3`

Если передан `RECORD_URL`:
- если `FILENAME` не передан, имя берется из URL
- если расширение не `mp3`, `wav` или `flac`, оно заменяется по типу содержимого файла ||
|| **FILE_CONTENT**
[`string`](../data-types.md) | Файл в кодировке [Base64](../files/how-to-upload-files.md) ||
|#

{% note info "" %}

Метод работает в трех режимах:
- передан `RECORD_URL` — Битрикс24 скачивает файл по ссылке, в ответе возвращается `FILE_ID`
- переданы `FILENAME` и `FILE_CONTENT` — файл прикрепляется сразу, в ответе возвращается `FILE_ID`
- передан `FILENAME` без `FILE_CONTENT` — метод возвращает `uploadUrl` и `fieldName` для загрузки файла отдельным запросом

Если не передан ни `RECORD_URL`, ни `FILENAME`, метод вернет ошибку

{% endnote %}

{% note warning "" %}

Метод выполняется синхронно. Ответ возвращается после того, как файл сохранен и прикреплен к звонку и CRM-делу:
- если передан `RECORD_URL`, метод сначала скачивает файл по ссылке. Время ответа зависит от размера файла и скорости сервера, на котором хранится запись
- если файл загружается по `uploadUrl`, он сохраняется и прикрепляется в запросе загрузки. Ответ на этот запрос тоже возвращается после сохранения

Параметра для отложенного прикрепления в фоновом режиме нет. Задайте на стороне интеграции таймаут запроса с запасом. Если запрос завершился по таймауту или с ошибкой, повторите вызов: новая запись заменит ранее прикрепленную

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","FILENAME":"call-001.mp3","FILE_CONTENT":"SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8="}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/telephony.externalCall.attachRecord
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","FILENAME":"call-001.mp3","FILE_CONTENT":"SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/telephony.externalCall.attachRecord
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachRecordResult = {
      FILE_ID?: number
      uploadUrl?: string
      fieldName?: string
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachRecordResult>({
        method: 'telephony.externalCall.attachRecord',
        params: {
          CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
          FILENAME: 'call-001.mp3',
          FILE_CONTENT: 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('FILE_ID:', result.FILE_ID, 'uploadUrl:', result.uploadUrl, 'fieldName:', result.fieldName)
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
      async function attachRecord() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'telephony.externalCall.attachRecord',
            params: {
              CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
              FILENAME: 'call-001.mp3',
              FILE_CONTENT: 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('FILE_ID:', result.FILE_ID, 'uploadUrl:', result.uploadUrl, 'fieldName:', result.fieldName)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', attachRecord)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.telephony.external_call.attach_record(
            call_id="externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
            filename="call-001.mp3",
            file_content="SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=",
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
                'telephony.externalCall.attachRecord',
                [
                    'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
                    'FILENAME' => 'call-001.mp3',
                    'FILE_CONTENT' => 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8='
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error attaching record: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "telephony.externalCall.attachRecord",
        {
            CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            FILENAME: 'call-001.mp3',
            FILE_CONTENT: 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8='
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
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
        'telephony.externalCall.attachRecord',
        [
            'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            'FILENAME' => 'call-001.mp3',
            'FILE_CONTENT' => 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8='
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "telephony.externalCall.attachRecord", b24.Params{
    	"CALL_ID":      "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
    	"FILENAME":     "call-001.mp3",
    	"FILE_CONTENT": "SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=",
    })
    if err != nil {
    	return fmt.Errorf("telephony.externalCall.attachRecord: %w", err)
    }

    var item struct {
    	FileID b24.ID `json:"FILE_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.FileID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CALL_ID": "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
        "FILENAME": "call-001.mp3",
        "FILE_CONTENT": std::env::var("B24_FILE_BASE64")?
    });
    let result: Value = client.call_json("telephony.externalCall.attachRecord", &params).await?;
    ```

{% endlist %}

## Обработка ответа

#### Если передан RECORD_URL или переданы FILENAME и FILE_CONTENT

HTTP-статус: **200**

```json
{
    "result": {
        "FILE_ID": 9079
    },
    "time": {
        "start": 1773134738,
        "finish": 1773134740.398239,
        "duration": 2.3982388973236084,
        "processing": 2,
        "date_start": "2026-03-10T12:25:38+03:00",
        "date_finish": "2026-03-10T12:25:40+03:00",
        "operating_reset_at": 1773135338,
        "operating": 1.9444890022277832
    }
}
```

#### Если передан FILENAME без FILE_CONTENT

```json
{
    "result": {
        "uploadUrl": "https://test.bitrix24.ru/rest/upload.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=telephony%7Ca1b2c3...",
        "fieldName": "file"
    },
    "time": {
        "start": 1773134240,
        "finish": 1773134240.377464,
        "duration": 0.37746405601501465,
        "processing": 0,
        "date_start": "2026-03-10T12:17:20+03:00",
        "date_finish": "2026-03-10T12:17:20+03:00",
        "operating_reset_at": 1773134840,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **FILE_ID**
[`integer`](../data-types.md) | Идентификатор прикрепленного файла. Возвращается, если передан `RECORD_URL` или переданы `FILENAME` и `FILE_CONTENT` ||
|| **uploadUrl**
[`string`](../data-types.md) | URL для загрузки файла отдельным запросом. Возвращается, если передан `FILENAME` без `FILE_CONTENT` ||
|| **fieldName**
[`string`](../data-types.md) | Имя поля файла в запросе загрузки по `uploadUrl`. Возвращается вместе с `uploadUrl` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Required parameters are not set. Request should contain or URL or FILENAME parameter"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Required parameters are not set. Request should contain or URL or FILENAME parameter | Не переданы `RECORD_URL` и `FILENAME` ||
|| `400` | Пустое значение | Call is not found in the statistic table. Looks like it is not finished yet. | Звонок не найден в статистике. Убедитесь, что звонок завершен. Проверяется до остальных параметров ||
|| `400` | Пустое значение | File name is empty | Пустой `FILENAME` ||
|| `400` | Пустое значение | Wrong file extension. Only wav and mp3 are allowed | Недопустимое расширение файла в `FILENAME` при передаче `FILE_CONTENT` ||
|| `400` | Пустое значение | File content is empty. | Пустой `FILE_CONTENT` ||
|| `400` | Пустое значение | File content is not properly encoded. Base64 encoding is expected. | `FILE_CONTENT` передан не в Base64 ||
|| `400` | Пустое значение | Record URL could not be parsed. | Некорректный `RECORD_URL` ||
|| `400` | Пустое значение | Record URL scheme must be http or https. | В `RECORD_URL` указана схема, отличная от `http` и `https` ||
|| `400` | Пустое значение | Record URL host is empty. | В `RECORD_URL` не указан домен ||
|| `400` | Пустое значение | Record URL host could not be converted to punycode. | Домен из `RECORD_URL` не удалось преобразовать в punycode ||
|| `400` | Пустое значение | Record URL host could not be resolved to any address. | Домен из `RECORD_URL` не удалось преобразовать в IP-адрес. Проверьте ссылку и повторите запрос позже ||
|| `400` | Пустое значение | The record URL host did not resolve to a usable address. | Для домена из `RECORD_URL` не удалось получить адрес для подключения ||
|| `400` | Пустое значение | Record URL resolves to a non-public address and was blocked. | Хотя бы один IP-адрес домена из `RECORD_URL` или из редиректа непубличный, например из локальной сети. Проверьте A- и AAAA-записи домена и адреса редиректов. Запись из внутренней сети передайте в `FILE_CONTENT` или загрузите по `uploadUrl` ||
|| `400` | Пустое значение | The record URL uses an IPv6 literal host, which is not supported by this environment. | В `RECORD_URL` указан IPv6-адрес вместо домена ||
|| `400` | Пустое значение | The record URL host resolves only to IPv6 addresses; downloading from IPv6-only hosts is not supported by this environment. | У домена из `RECORD_URL` есть только IPv6-адреса ||
|| `400` | Пустое значение | Maximum number of redirects has been reached. | Ссылка из `RECORD_URL` перенаправляет больше 5 раз ||
|| `400` | Пустое значение | {код}: {сообщение} | Не удалось скачать файл по `RECORD_URL`, например сервер недоступен или истек таймаут. Код и сообщение передает HTTP-клиент ||
|| `400` | Пустое значение | Server returns HTTP error code {N} | Сервер из `RECORD_URL` вернул HTTP-статус, отличный от `200` ||
|| `400` | Пустое значение | Неверный тип файла | Файл по `RECORD_URL` или из `FILE_CONTENT` не является аудиофайлом. Текст ошибки зависит от языка портала ||
|| `400` | Пустое значение | Unknown error encountered while saving file. | Не удалось сохранить файл из `FILE_CONTENT` ||
|| `400` | Пустое значение | Could not create temporary directory | Не удалось создать временную папку для файла из `RECORD_URL` ||
|| `400` | Пустое значение | Disk module is not installed | На портале не установлен модуль Диск ||
|| `400` | Пустое значение | Could not create shared folder for call records | Не удалось создать папку для записей звонков на Диске ||
|| `400` | Пустое значение | CRM is not installed | На портале не установлен модуль CRM ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./telephony-external-call-register.md)
- [{#T}](./telephony-external-call-finish.md)
- [{#T}](./telephony-call-attach-transcription.md)
