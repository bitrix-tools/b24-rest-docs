# Осуществить автозвонок голосовым роботом voximplant.infocall.startwithtext

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`call`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом Исходящий звонок — Выполнение

Метод `voximplant.infocall.startwithtext` запускает автозвонок и воспроизводит получателю заданный текст с помощью синтеза речи.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **FROM_LINE***
[`string`](../../data-types.md) | Идентификатор исходящей линии, с которой запускается звонок.

Список доступных линий можно получить методом [voximplant.line.get](./lines/voximplant-line-get.md).

Линии приложений вида `REST_APP:<APP_ID>` и внешние линии приложений не поддерживаются, метод вернет ошибку `Could not find config for number`. Линию `LINK_BASE_NUMBER` использовать нельзя ||
|| **TO_NUMBER***
[`string`](../../data-types.md) | Номер, на который нужно выполнить звонок.

Для SIP-линии номер передается без изменений. Для остальных линий из номера удаляются все символы, кроме цифр и символов `+`, `#`, `*`, `,`, `;`. Если после этого номер пустой, метод вернет ошибку `Phone number is not correct` ||
|| **TEXT_TO_PRONOUNCE***
[`string`](../../data-types.md) | Текст, который будет озвучен получателю ||
|| **VOICE**
[`string`](../../data-types.md) | Идентификатор голоса для синтеза речи.

Если не передан, используется голос по умолчанию для языка запроса: для `ru` — `ruinternalfemale`, для `en` — `usenglishmale`, для `de` — `eurgermanfemale`. Для языков без своего голоса — `usenglishmale`.

Скорость и громкость синтеза речи — средние, через REST API они не настраиваются

Список доступных голосов можно получить методом [voximplant.tts.voices.get](./voximplant-tts-voices-get.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"FROM_LINE":"reg151083","TO_NUMBER":"79991234567","TEXT_TO_PRONOUNCE":"Добрый день. Напоминаем о записи","VOICE":"ruinternalfemale"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/voximplant.infocall.startwithtext
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"FROM_LINE":"reg151083","TO_NUMBER":"79991234567","TEXT_TO_PRONOUNCE":"Добрый день. Напоминаем о записи","VOICE":"ruinternalfemale","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/voximplant.infocall.startwithtext
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type InfocallStartWithTextResult = {
      RESULT: boolean
      CALL_ID: string
    }

    try {
      const response = await $b24.actions.v2.call.make<InfocallStartWithTextResult>({
        method: 'voximplant.infocall.startwithtext',
        params: {
          FROM_LINE: 'reg151083',
          TO_NUMBER: '79991234567',
          TEXT_TO_PRONOUNCE: 'Добрый день. Напоминаем о записи',
          VOICE: 'ruinternalfemale',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Infocall started:', result.RESULT, 'Call ID:', result.CALL_ID)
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
      async function startInfocallWithText() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'voximplant.infocall.startwithtext',
            params: {
              FROM_LINE: 'reg151083',
              TO_NUMBER: '79991234567',
              TEXT_TO_PRONOUNCE: 'Добрый день. Напоминаем о записи',
              VOICE: 'ruinternalfemale',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Infocall started:', result.RESULT, 'Call ID:', result.CALL_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', startInfocallWithText)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.voximplant.infocall.startwithtext(
            from_line='reg151083',
            to_number='79991234567',
            text_to_pronounce='Добрый день. Напоминаем о записи',
            voice='ruinternalfemale',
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
                'voximplant.infocall.startwithtext',
                [
                    'FROM_LINE' => 'reg151083',
                    'TO_NUMBER' => '79991234567',
                    'TEXT_TO_PRONOUNCE' => 'Добрый день. Напоминаем о записи',
                    'VOICE' => 'ruinternalfemale',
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
        'voximplant.infocall.startwithtext',
        {
            FROM_LINE: 'reg151083',
            TO_NUMBER: '79991234567',
            TEXT_TO_PRONOUNCE: 'Добрый день. Напоминаем о записи',
            VOICE: 'ruinternalfemale'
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
        'voximplant.infocall.startwithtext',
        [
            'FROM_LINE' => 'reg151083',
            'TO_NUMBER' => '79991234567',
            'TEXT_TO_PRONOUNCE' => 'Добрый день. Напоминаем о записи',
            'VOICE' => 'ruinternalfemale',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "voximplant.infocall.startwithtext", b24.Params{
    	"FROM_LINE":         "reg151083",
    	"TO_NUMBER":         "79991234567",
    	"TEXT_TO_PRONOUNCE": "Добрый день. Напоминаем о записи",
    	"VOICE":             "ruinternalfemale",
    })
    if err != nil {
    	return fmt.Errorf("voximplant.infocall.startwithtext: %w", err)
    }

    var item struct {
    	Result bool   `json:"RESULT"`
    	CallID string `json:"CALL_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Result, item.CallID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "FROM_LINE": std::env::var("B24_TEST_LINE")?,
        "TO_NUMBER": std::env::var("B24_TEST_PHONE")?,
        "TEXT_TO_PRONOUNCE": "Добрый день. Напоминаем о записи",
        "VOICE": "ruinternalfemale"
    });
    let result: Value = client.call_json("voximplant.infocall.startwithtext", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "RESULT": true,
        "CALL_ID": "infocall.4aa8f8e35bb6ece352fec0537b58ac42.1773740701"
    },
    "time": {
        "start": 1773740709,
        "finish": 1773740710.094622,
        "duration": 1.0946218967437744,
        "processing": 1,
        "date_start": "2026-03-17T12:45:09+03:00",
        "date_finish": "2026-03-17T12:45:10+03:00",
        "operating_reset_at": 1773741309,
        "operating": 0.14156007766723633
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с результатом запуска автозвонка [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **RESULT**
[`boolean`](../../data-types.md) | Признак успешного запуска.

`true` — автозвонок успешно запущен ||
|| **CALL_ID**
[`string`](../../data-types.md) | Идентификатор звонка ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Infocall limit for this month is exceeded"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Making infocall using LINK_BASE_NUMBER is not allowed` | Нельзя запускать автозвонок через служебную линию ||
|| `400` | Пустое значение | `Could not find config for number <LINE_ID>` | Не найдена конфигурация для указанной линии ||
|| `400` | Пустое значение | `Infocall limit for this month is exceeded` | Превышен месячный лимит автозвонков. Лимит действует на бесплатном тарифе телефонии, для SIP-линии с активным SIP-коннектором лимита нет ||
|| `400` | Пустое значение | `Phone number is not correct` | Некорректный номер в `TO_NUMBER` ||
|| `400` | Пустое значение | `Infocall failure` | Ошибка при запуске автозвонка ||
|| `403` | `ACCESS_DENIED` | `Access denied!` | Недостаточно прав на выполнение исходящих звонков ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lines/voximplant-line-get.md)
- [{#T}](./voximplant-callback-start.md)
- [{#T}](./voximplant-infocall-start-with-sound.md)
- [{#T}](./voximplant-tts-voices-get.md)