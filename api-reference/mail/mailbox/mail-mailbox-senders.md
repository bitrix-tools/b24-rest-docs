# Получить отправителей mail.mailbox.senders

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `mail.mailbox.senders` возвращает адреса, от имени которых текущий пользователь может отправлять письма.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации. Структура описана [ниже](#pagination) ||
|#

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **page**
[`integer`](../../data-types.md) | Номер страницы, начиная с `1`. Если передан, метод вычисляет смещение как `(page - 1) * limit` и не учитывает `offset` ||
|| **limit**
[`integer`](../../data-types.md) | Количество отправителей на странице. Значение больше `100` метод уменьшает до `100`. Значение `0` или меньше вызывает ошибку.

По умолчанию: `25`, если `pagination` не передан, и `50`, если `pagination` передан без `limit` ||
|| **offset**
[`integer`](../../data-types.md) | Сколько отправителей пропустить от начала списка. Неотрицательное число.

По умолчанию: `0` ||
|#

В список входят два вида отправителей:

- адреса почтовых ящиков, к которым у пользователя есть доступ. У них заполнено поле `mailboxId`
- подтвержденные адреса отправителей, которые пользователь добавил сам, и общие адреса, доступные всем сотрудникам. У них `mailboxId` равно `null`

Один адрес может прийти несколько раз с разными `senderId` или `mailboxId`, например если он подключен как ящик и добавлен как отправитель. Общее количество отправителей в ответе не приходит: запрашивайте следующие страницы, пока метод возвращает столько записей, сколько указано в `limit`, но не больше `100`.

Метод не принимает фильтр и сортировку. Параметр `select` метод проверяет по полям почтового ящика, а не отправителя, и не применяет к ответу. Не передавайте `select` в этот метод.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/mail.mailbox.senders`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"pagination":{"page":1,"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.mailbox.senders
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"pagination":{"page":1,"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.mailbox.senders
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MailboxSendersResult = {
      items: {
        email: string
        name: string
        sender: string
        senderId: number | null
        mailboxId: number | null
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<MailboxSendersResult>({
        method: 'mail.mailbox.senders',
        params: {
          pagination: {
            page: 1,
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Senders:', result.items)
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
      async function getMailboxSenders() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.mailbox.senders',
            params: {
              pagination: {
                page: 1,
                limit: 20,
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
          console.info('Senders:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMailboxSenders)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client = Client(bitrix_token, prefer_version=3)
    # методы mail доступны только у клиента REST 3.0

    pagination = {
        "page": 1,
        "limit": 20,
    }

    try:
        bitrix_response = client.mail.mailbox.senders(
            pagination=pagination,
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
                'mail.mailbox.senders',
                [
                    'pagination' => [
                        'page' => 1,
                        'limit' => 20,
                    ]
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
        'mail.mailbox.senders',
        {
            pagination: {
                page: 1,
                limit: 20,
            }
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'mail.mailbox.senders',
        [
            'pagination' => [
                'page' => 1,
                'limit' => 20,
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "mail.mailbox.senders", b24.Params{
    	"pagination": b24.Params{
    		"page":  1,
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mail.mailbox.senders: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	Email     string  `json:"email"`
    	Name      string  `json:"name"`
    	Sender    string  `json:"sender"`
    	SenderID  *b24.ID `json:"senderId"`
    	MailboxID *b24.ID `json:"mailboxId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Email)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"pagination": {"page": 1, "limit": 20}});
    let result: Value = client.call_json("mail.mailbox.senders", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "email": "sales@example.com",
                "name": "Отдел продаж",
                "sender": "Отдел продаж <sales@example.com>",
                "senderId": 19,
                "mailboxId": 15
            },
            {
                "email": "irina@example.com",
                "name": "Ирина Смирнова",
                "sender": "Ирина Смирнова <irina@example.com>",
                "senderId": 5,
                "mailboxId": null
            }
        ]
    },
    "time": {
        "start": 1796745301,
        "finish": 1796745301.612437,
        "duration": 0.6124370098114014,
        "processing": 0,
        "date_start": "2026-12-08T18:55:01+03:00",
        "date_finish": "2026-12-08T18:55:01+03:00",
        "operating_reset_at": 1796745901,
        "operating": 0
    }
}
```

Если доступных адресов нет, метод возвращает пустой массив `"items": []`.

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **items**
[`array`](../../data-types.md) | Массив отправителей ||
|| **email**
[`string`](../../data-types.md) | Адрес отправителя. Передается в параметре `from` метода [mail.message.send](../message/mail-message-send.md) ||
|| **name**
[`string`](../../data-types.md) | Имя отправителя:
- если в настройках отправителя или ящика включено свое имя и оно заполнено — это имя. Обычно оно совпадает с `senderName` ящика из [mail.mailbox.get](./mail-mailbox-get.md)
- иначе — имя и фамилия текущего пользователя, даже если `senderName` ящика пустой ||
|| **sender**
[`string`](../../data-types.md) | Отправитель в формате `Имя <адрес>` ||
|| **senderId**
[`integer`](../../data-types.md) | Идентификатор отправителя. Передается в параметре `senderId` метода [mail.message.send](../message/mail-message-send.md), если адрес доступен через несколько отправителей.

Если у ящика нет отдельного отправителя, значение совпадает с `mailboxId`. Если идентификатор отправителя не определен, приходит `null` ||
|| **mailboxId**
[`integer`](../../data-types.md) | Идентификатор почтового ящика, через который уходит письмо. Передается в параметре `mailboxId` метода [mail.message.send](../message/mail-message-send.md).

Для адресов, которые не привязаны к ящику, приходит `null` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION",
        "message": "Не удается распознать параметр пагинации `{\"limit\":0}`"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `limit` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте целое число больше `0`. Строка, например `"abc"`, вызывает эту же ошибку ||
|| `offset` | Не удается распознать параметр пагинации `{"offset":-1}` | Передайте целое число от `0` ||
|| `page` | Не удается распознать параметр пагинации `{"page":"x"}` | Передайте номер страницы числом ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | В DTO `MailboxDto` в поле `email` требуется наличие атрибута `Filterable` для такого запроса | В `filter` передано поле почтового ящика: `id`, `name`, `email` или `senderName`. Метод не поддерживает `filter`, уберите параметр и отбирайте отправителей в своем коде ||
|| `order` | В DTO `MailboxDto` в поле `email` требуется наличие атрибута `Sortable` для такого запроса | Метод не поддерживает `order`. Уберите параметр из запроса ||
|#

#### Ошибки в параметрах select и filter

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `senderId` для сущности `MailboxDto` | В `select` передано поле, которого нет у почтового ящика, в том числе поле отправителя `senderId`, `mailboxId` или `sender`. Метод не применяет `select`, уберите параметр из запроса ||
|| `filter` | Неизвестное поле `mailboxId` для сущности `MailboxDto` | В `filter` передано поле, которого нет у почтового ящика, в том числе поле отправителя. Уберите `filter` и отбирайте отправителей в своем коде ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `["id"]` | Элемент `select` — массив или объект, например `{"select":[["id"]]}`. Метод не применяет `select`, уберите параметр из запроса ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что у приложения или вебхука есть scope `mail` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](../message/mail-message-send.md)
- [{#T}](./mail-mailbox-list.md)
- [{#T}](./mail-mailbox-get.md)
- [{#T}](../../../tutorials/mail/how-to-send-email-from-mailbox.md)
- [{#T}](./index.md)
