# Получить список почтовых ящиков mail.mailbox.list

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

Метод `mail.mailbox.list` возвращает список почтовых ящиков, к которым у текущего пользователя есть доступ.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../data-types.md) | Фрагмент имени почтового ящика. Метод возвращает ящики, в имени которых есть эта строка, без учета регистра. Обычно имя ящика совпадает с его адресом.

Если параметр не передан, метод не отбирает ящики по имени ||
|| **email**
[`string`](../../data-types.md) | Фрагмент адреса почтового ящика, например домен `example.com`. Поиск без учета регистра.

Если переданы `name` и `email`, метод возвращает ящики, которые подходят под оба условия ||
|| **select**
[`array`](../../data-types.md) | Список полей почтового ящика. Метод проверяет имена полей и возвращает ошибку на неизвестное поле, но в ответе всегда приходят все поля.

Доступные поля:
- `id` — идентификатор почтового ящика
- `name` — имя почтового ящика
- `email` — адрес почтового ящика
- `senderName` — имя отправителя ||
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
[`integer`](../../data-types.md) | Количество ящиков на странице. Значение больше `100` метод уменьшает до `100`. Значение `0` или меньше вызывает ошибку.

По умолчанию: `25`, если `pagination` не передан, и `50`, если `pagination` передан без `limit` ||
|| **offset**
[`integer`](../../data-types.md) | Сколько ящиков пропустить от начала списка. Неотрицательное число.

По умолчанию: `0` ||
|#

Метод возвращает только активные ящики, подключенные по IMAP: собственные ящики пользователя и ящики, к которым ему открыли доступ. Сначала идут собственные ящики, затем общие, в каждой группе — от новых к старым.

Стандартные параметры REST 3.0 `filter` и `order` метод не поддерживает и возвращает на них ошибку валидации. Общее количество ящиков в ответе не приходит: запрашивайте следующие страницы, пока метод возвращает столько записей, сколько указано в `limit`, но не больше `100`.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/mail.mailbox.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"sales","email":"example.com","pagination":{"page":1,"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.mailbox.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"sales","email":"example.com","pagination":{"page":1,"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.mailbox.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MailboxListResult = {
      items: {
        id: number
        name: string
        email: string
        senderName: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<MailboxListResult>({
        method: 'mail.mailbox.list',
        params: {
          name: 'sales',
          email: 'example.com',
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
        console.info('Mailboxes found:', result.items.length, result.items)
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
      async function getMailboxList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.mailbox.list',
            params: {
              name: 'sales',
              email: 'example.com',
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
          console.info('Mailboxes found:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMailboxList)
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
        bitrix_response = client.mail.mailbox.list(
            name='sales',
            email='example.com',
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
                'mail.mailbox.list',
                [
                    'name' => 'sales',
                    'email' => 'example.com',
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
        'mail.mailbox.list',
        {
            name: 'sales',
            email: 'example.com',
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
        'mail.mailbox.list',
        [
            'name' => 'sales',
            'email' => 'example.com',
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
    res, err := client.Core().Call(ctx, "mail.mailbox.list", b24.Params{
    	"name":  "sales",
    	"email": "example.com",
    	"pagination": b24.Params{
    		"page":  1,
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mail.mailbox.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID         b24.ID `json:"id"`
    	Name       string `json:"name"`
    	Email      string `json:"email"`
    	SenderName string `json:"senderName"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "name": "sales",
        "email": "example.com",
        "pagination": {"page": 1, "limit": 20}
    });
    let result: Value = client.call_json("mail.mailbox.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 15,
                "name": "sales@example.com",
                "email": "sales@example.com",
                "senderName": "Отдел продаж"
            }
        ]
    },
    "time": {
        "start": 1796745289,
        "finish": 1796745289.829898,
        "duration": 0.8298981189727783,
        "processing": 0,
        "date_start": "2026-12-08T18:54:49+03:00",
        "date_finish": "2026-12-08T18:54:49+03:00",
        "operating_reset_at": 1796745840,
        "operating": 0
    }
}
```

Если под условия не подходит ни один ящик или у пользователя нет ящиков, метод возвращает пустой массив `"items": []`.

### Возвращаемые данные {#returned-data}

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **items**
[`array`](../../data-types.md) | Массив почтовых ящиков. Приходят все поля ящика независимо от `select` ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор почтового ящика. Используется в [mail.mailbox.get](./mail-mailbox-get.md) и в параметре `mailboxId` методов [mail.message.list](../message/mail-message-list.md) и [mail.message.send](../message/mail-message-send.md) ||
|| **name**
[`string`](../../data-types.md) | Имя почтового ящика. По умолчанию совпадает с адресом ящика ||
|| **email**
[`string`](../../data-types.md) | Адрес почтового ящика ||
|| **senderName**
[`string`](../../data-types.md) | Имя отправителя, которое задано в настройках ящика. Если имя не задано, приходит пустая строка `""` ||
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
|| `filter` | В DTO `MailboxDto` в поле `id` требуется наличие атрибута `Filterable` для такого запроса | Метод не поддерживает `filter`. Отбирайте ящики параметрами `name` и `email` ||
|| `order` | В DTO `MailboxDto` в поле `id` требуется наличие атрибута `Sortable` для такого запроса | Метод не поддерживает `order`. Уберите параметр из запроса ||
|#

#### Ошибки в параметре select

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `foo` для сущности `MailboxDto` | Передайте только поля из списка параметра `select` ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `["id"]` | Элемент `select` — массив или объект, например `{"select":[["id"]]}` или `{"select":[{"a":"id"}]}`. Передайте плоский массив строк: `["id","email"]` ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что у приложения или вебхука есть scope `mail` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./mail-mailbox-get.md)
- [{#T}](./mail-mailbox-senders.md)
- [{#T}](./mail-mailbox-field-list.md)
- [{#T}](../message/mail-message-list.md)
- [{#T}](./index.md)
