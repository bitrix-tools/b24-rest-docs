# Создать сообщение Ленты новостей из письма mail.message.createfeedpost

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

Метод `mail.message.createfeedpost` публикует в Ленте новостей сообщение со ссылкой на письмо.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **messageId***
[`integer`](../../data-types.md) | Идентификатор письма.

Идентификатор можно получить методом [mail.message.list](./mail-message-list.md) ||
|| **title**
[`string`](../../data-types.md) | Заголовок сообщения.

Если не передан, используется тема письма. Если у письма нет темы — `Post from email #<ID письма>` ||
|#

{% note warning "" %}

Сообщение видят все сотрудники. Текст сообщения — ссылка на письмо в виде `Email: <ссылка>`, содержимое письма в Ленту новостей не копируется.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/mail.message.createfeedpost`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageId":15,"title":"Обсуждение договора"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.message.createfeedpost
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageId":15,"title":"Обсуждение договора","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.message.createfeedpost
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CreateFeedPostResult = {
      success: boolean
      postId: number
      messageId: number
    }

    try {
      const response = await $b24.actions.v3.call.make<CreateFeedPostResult>({
        method: 'mail.message.createfeedpost',
        params: {
          messageId: 15,
          title: 'Обсуждение договора',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Создано сообщение Ленты новостей:', result.postId)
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
      async function createFeedPost() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.message.createfeedpost',
            params: {
              messageId: 15,
              title: 'Обсуждение договора',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Создано сообщение Ленты новостей:', result.postId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', createFeedPost)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.mail.message.createfeedpost(
            message_id=15,
            title='Обсуждение договора',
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
                'mail.message.createfeedpost',
                [
                    'messageId' => 15,
                    'title' => 'Обсуждение договора'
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
        'mail.message.createfeedpost',
        {
            messageId: 15,
            title: 'Обсуждение договора'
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
        'mail.message.createfeedpost',
        [
            'messageId' => 15,
            'title' => 'Обсуждение договора'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "mail.message.createfeedpost", b24.Params{
    	"messageId": 15,
    	"title":     "Обсуждение договора",
    })
    if err != nil {
    	return fmt.Errorf("mail.message.createfeedpost: %w", err)
    }

    var item struct {
    	Success   bool   `json:"success"`
    	PostID    b24.ID `json:"postId"`
    	MessageID b24.ID `json:"messageId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Success, item.PostID)
    ```

- Rust

    ```rust
    // REST 3.0
    // Публикацию увидят все сотрудники. Используйте только тестовое письмо.
    let id = std::env::var("B24_TEST_MESSAGE_ID")?.parse::<u64>()?;
    let params = json!({"messageId": id, "title": "Обсуждение договора"});
    let result: Value = client.call_json("mail.message.createfeedpost", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "success": true,
        "postId": 55,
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
|| **postId**
[`integer`](../../data-types.md) | Идентификатор созданного сообщения Ленты новостей ||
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
|| `-` | Сообщение удалено или перемещено в другую папку | Письма с таким `messageId` нет или у пользователя нет к нему доступа. Проверьте идентификатор методом [mail.message.list](./mail-message-list.md) ||
|| `-` | Modules blog/socialnetwork are not installed. | В Битрикс24 не установлен модуль блогов или модуль социальной сети ||
|| `-` | User blog not found. | У пользователя нет блога, в котором публикуются его сообщения Ленты новостей ||
|| `-` | Failed to create blog post. | Сообщение не опубликовано. Проверьте права пользователя на публикацию в Ленте новостей ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./mail-message-get.md)
- [{#T}](./index.md)
