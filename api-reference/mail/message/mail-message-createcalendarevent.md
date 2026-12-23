# Создать событие календаря из письма mail.message.createcalendarevent

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к письму

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `mail.message.createcalendarevent` создает событие в личном календаре пользователя на основе письма.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **messageId***
[`integer`](../../data-types.md) | Идентификатор письма.

Идентификатор можно получить методом [mail.message.list](./mail-message-list.md) ||
|| **dateFrom***
[`string`](../../data-types.md) | Дата и время начала события в формате `Y-m-d H:i:s`, например `2026-04-15 10:00:00`.

Значение в другом формате, например `15.04.2026 10:00`, метод отклонит ||
|| **dateTo***
[`string`](../../data-types.md) | Дата и время окончания события в формате `Y-m-d H:i:s`, например `2026-04-15 11:00:00`.

Значение в другом формате, например `15.04.2026 10:00`, метод отклонит ||
|| **name**
[`string`](../../data-types.md) | Название события.

Если не передано, используется тема письма. Если у письма нет темы — `Event from email #<ID письма>` ||
|| **description**
[`string`](../../data-types.md) | Описание события ||
|#

В конец описания метод добавляет ссылку на письмо в виде `Email: <ссылка>`.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/mail.message.createcalendarevent`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageId":15,"dateFrom":"2026-04-15 10:00:00","dateTo":"2026-04-15 11:00:00","name":"Встреча по договору"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.message.createcalendarevent
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageId":15,"dateFrom":"2026-04-15 10:00:00","dateTo":"2026-04-15 11:00:00","name":"Встреча по договору","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.message.createcalendarevent
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CreateCalendarEventResult = {
      success: boolean
      eventId: number
      messageId: number
    }

    try {
      const response = await $b24.actions.v3.call.make<CreateCalendarEventResult>({
        method: 'mail.message.createcalendarevent',
        params: {
          messageId: 15,
          dateFrom: '2026-04-15 10:00:00',
          dateTo: '2026-04-15 11:00:00',
          name: 'Встреча по договору',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Создано событие:', result.eventId, 'из письма:', result.messageId)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function createCalendarEvent() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.message.createcalendarevent',
            params: {
              messageId: 15,
              dateFrom: '2026-04-15 10:00:00',
              dateTo: '2026-04-15 11:00:00',
              name: 'Встреча по договору',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Создано событие:', result.eventId, 'из письма:', result.messageId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', createCalendarEvent)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.mail.message.createcalendarevent(
            message_id=15,
            date_from='2026-04-15 10:00:00',
            date_to='2026-04-15 11:00:00',
            name='Встреча по договору',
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'mail.message.createcalendarevent',
                [
                    'messageId' => 15,
                    'dateFrom' => '2026-04-15 10:00:00',
                    'dateTo' => '2026-04-15 11:00:00',
                    'name' => 'Встреча по договору'
                ],
                ApiVersion::v3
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'mail.message.createcalendarevent',
        {
            messageId: 15,
            dateFrom: '2026-04-15 10:00:00',
            dateTo: '2026-04-15 11:00:00',
            name: 'Встреча по договору'
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'mail.message.createcalendarevent',
        [
            'messageId' => 15,
            'dateFrom' => '2026-04-15 10:00:00',
            'dateTo' => '2026-04-15 11:00:00',
            'name' => 'Встреча по договору'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "mail.message.createcalendarevent", b24.Params{
    	"messageId": 15,
    	"dateFrom":  "2026-04-15 10:00:00",
    	"dateTo":    "2026-04-15 11:00:00",
    	"name":      "Встреча по договору",
    })
    if err != nil {
    	return fmt.Errorf("mail.message.createcalendarevent: %w", err)
    }

    var item struct {
    	Success   bool   `json:"success"`
    	EventID   b24.ID `json:"eventId"`
    	MessageID b24.ID `json:"messageId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Success, item.EventID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "messageId": 15,
        "dateFrom": "2026-04-15 10:00:00",
        "dateTo": "2026-04-15 11:00:00",
        "name": "Встреча по договору"
    });
    let result: Value = client.call_json("mail.message.createcalendarevent", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "success": true,
        "eventId": 31,
        "messageId": 15
    },
    "time": {
        "start": 1779819678,
        "finish": 1779819678.84803,
        "duration": 0.8480300903320312,
        "processing": 0,
        "date_start": "2026-05-26T21:21:18+03:00",
        "date_finish": "2026-05-26T21:21:18+03:00",
        "operating_reset_at": 1779820278,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с результатом выполнения операции ||
|| **success**
[`boolean`](../../data-types.md) | Признак успешного выполнения. При успешном ответе всегда `true` ||
|| **eventId**
[`integer`](../../data-types.md) | Идентификатор созданного события ||
|| **messageId**
[`integer`](../../data-types.md) | Идентификатор исходного письма ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Parameter \"messageId\" is required.",
                "field": "MISSING_MESSAGE_ID"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В колонке «Поле» — значение `field` из элемента `validation`. Метод передает в нем код причины, а не имя параметра. У ошибок без кода `field` в ответе нет.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_MESSAGE_ID` | Parameter "messageId" is required. | `messageId` не передан, не является числом или меньше `1`. Передайте идентификатор письма — положительное целое число ||
|| `MISSING_DATEFROM` | Parameter "dateFrom" is required. | Передайте `dateFrom` в формате `Y-m-d H:i:s` ||
|| `MISSING_DATETO` | Parameter "dateTo" is required. | Передайте `dateTo` в формате `Y-m-d H:i:s` ||
|| `-` | Invalid date format for value '15.04.2026 10:00'. Expected 'Y-m-d H:i:s'. | `dateFrom` или `dateTo` передан в другом формате. Передайте дату в формате `Y-m-d H:i:s`, например `2026-04-15 10:00:00` ||
|| `-` | Сообщение удалено или перемещено в другую папку | Письма с таким `messageId` нет или у пользователя нет к нему доступа. Проверьте идентификатор методом [mail.message.list](./mail-message-list.md) ||
|| `-` | Module calendar is not installed. | В Битрикс24 не установлен модуль календаря ||
|| `-` | Failed to create calendar event. | Календарь не сохранил событие. Проверьте даты и права пользователя на календарь ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./mail-message-get.md)
- [{#T}](./index.md)
