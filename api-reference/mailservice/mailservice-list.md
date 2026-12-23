# Получить список почтовых сервисов mailservice.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`mailservice`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `mailservice.list` возвращает список активных почтовых сервисов текущего сайта.

## Параметры метода

Без параметров.

Метод возвращает все активные сервисы одним массивом, отсортированным по полю `SORT`, а при равных значениях — по `NAME`. Постраничной навигации нет, параметр `start` не используется. Неактивные сервисы в список не попадают, получить их можно методом [mailservice.get](./mailservice-get.md) по `ID`

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/mailservice.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"auth": "**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/mailservice.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each mail service item returned in result[]
    type MailServiceItem = {
      ID: string
      SITE_ID: string
      ACTIVE: string
      SORT: string
      NAME: string
      SERVER: string
      PORT: string | null
      ENCRYPTION: string | null
      LINK: string | null
      ICON: string | null
      SMTP_SERVER: string | null
      SMTP_PORT: string | null
      SMTP_LOGIN_AS_IMAP: string
      SMTP_PASSWORD_AS_IMAP: string
      SMTP_ENCRYPTION: string | null
      UPLOAD_OUTGOING: string | null
    }

    try {
      // mailservice.list returns all active services of the current site at once, without pagination
      const response = await $b24.actions.v2.call.make<MailServiceItem[]>({
        method: 'mailservice.list',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Mail services:', result.length, result)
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
      async function listMailServices() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // mailservice.list returns all active services of the current site at once, without pagination
          const response = await $b24.actions.v2.call.make({
            method: 'mailservice.list',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Mail services:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listMailServices)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.mailservice.list().response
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
            ->call('mailservice.list', []);

        $result = $response->getResponseData()->getResult();
        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'mailservice.list',
        {},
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

    $result = CRest::call('mailservice.list', []);
    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "mailservice.list", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mailservice.list: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let page = client.call("mailservice.list", &()).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "1",
            "SITE_ID": "s1",
            "ACTIVE": "Y",
            "SORT": "100",
            "NAME": "gmail",
            "SERVER": "imap.gmail.com",
            "PORT": "993",
            "ENCRYPTION": "Y",
            "LINK": "https://mail.google.com/",
            "ICON": "https://cdn-ru.bitrix24.ru/b17053/mail/mailservices/icon/ac0/ac08d334f35100d98c1a628f4f57f25c/post_gmail_icon.png",
            "SMTP_SERVER": "smtp.gmail.com",
            "SMTP_PORT": "465",
            "SMTP_LOGIN_AS_IMAP": "Y",
            "SMTP_PASSWORD_AS_IMAP": "Y",
            "SMTP_ENCRYPTION": "Y",
            "UPLOAD_OUTGOING": "N"
        },
        ... // описание для каждого почтового сервиса
    ],
    "time": {
        "start": 1774009798,
        "finish": 1774009798.248488,
        "duration": 0.2484879493713379,
        "processing": 0,
        "date_start": "2026-03-20T15:29:58+03:00",
        "date_finish": "2026-03-20T15:29:58+03:00",
        "operating_reset_at": 1774010398,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../data-types.md) | Массив объектов с информацией о почтовых сервисах.

Структура объекта почтового сервиса подробно описана [ниже](#mail-services) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект mailservice {#mail-services}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../data-types.md) | Идентификатор почтового сервиса, например `"31"` ||
|| **SITE_ID**
[`string`](../data-types.md) | Идентификатор сайта в Битрикс24 ||
|| **ACTIVE**
[`string`](../data-types.md) | Активность сервиса, значения `Y` или `N` ||
|| **SORT**
[`string`](../data-types.md) | Индекс сортировки, например `"100"` ||
|| **NAME**
[`string`](../data-types.md) | Название сервиса ||
|| **SERVER**
[`string`](../data-types.md) | Адрес IMAP-сервера в нижнем регистре. У встроенного сервиса `bitrix24` — пустая строка ||
|| **PORT**
[`string`](../data-types.md)\|[`null`](../data-types.md) | Порт IMAP-сервера, например `"993"`. `null`, если порт не задан ||
|| **ENCRYPTION**
[`string`](../data-types.md)\|[`null`](../data-types.md) | Признак защищенного подключения, значения `Y` или `N`. `null`, если признак не задан ||
|| **LINK**
[`string`](../data-types.md)\|[`null`](../data-types.md) | Адрес веб-интерфейса сервиса. `null`, если адрес не задан ||
|| **ICON**
[`string`](../data-types.md)\|[`null`](../data-types.md) | Адрес логотипа сервиса. Для загруженного логотипа — полный URL файла, для встроенного сервиса — путь от корня Битрикс24, например `/bitrix/images/mail/mailservice-icon/post-gmail-icon.svg`. `null`, если логотип не загружен и название сервиса не совпадает со встроенным ||
|| **SMTP_SERVER**
[`string`](../data-types.md)\|[`null`](../data-types.md) | SMTP-сервер, если он настроен ||
|| **SMTP_PORT**
[`string`](../data-types.md)\|[`null`](../data-types.md) | SMTP-порт, если он настроен ||
|| **SMTP_LOGIN_AS_IMAP**
[`string`](../data-types.md) | Использовать IMAP-логин для SMTP, значения `Y` или `N` ||
|| **SMTP_PASSWORD_AS_IMAP**
[`string`](../data-types.md) | Использовать IMAP-пароль для SMTP, значения `Y` или `N` ||
|| **SMTP_ENCRYPTION**
[`string`](../data-types.md)\|[`null`](../data-types.md) | Признак защищенного SMTP-подключения, значения `Y` или `N` ||
|| **UPLOAD_OUTGOING**
[`string`](../data-types.md)\|[`null`](../data-types.md) | Признак загрузки исходящих писем, значения `Y` или `N` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "Не найдены почтовые сервисы"
}
```

{% include notitle [Обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CORE` | Не найдены почтовые сервисы | На текущем сайте нет ни одного активного почтового сервиса. Метод возвращает ошибку, а не пустой массив ||
|#

{% include [Системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./mailservice-add.md)
- [{#T}](./mailservice-update.md)
- [{#T}](./mailservice-get.md)
- [{#T}](./mailservice-delete.md)
- [{#T}](./mailservice-fields.md)
