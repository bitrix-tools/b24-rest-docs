# Получить почтовый сервис mailservice.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`mailservice`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `mailservice.get` возвращает параметры почтового сервиса текущего сайта по его идентификатору. Метод возвращает и неактивный сервис.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`integer`](../data-types.md) | Идентификатор почтового сервиса.

Получить идентификатор можно методом [mailservice.list](./mailservice-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID": 31}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/mailservice.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID": 31, "auth": "**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/mailservice.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MailServiceGetResult = {
      ID: string
      SITE_ID: string
      ACTIVE: string
      SORT: string
      NAME: string
      SERVER: string
      PORT: string
      ENCRYPTION: string
      LINK: string
      ICON: string | null
      SMTP_SERVER: string | null
      SMTP_PORT: string | null
      SMTP_LOGIN_AS_IMAP: string
      SMTP_PASSWORD_AS_IMAP: string
      SMTP_ENCRYPTION: string | null
      UPLOAD_OUTGOING: string | null
    }

    try {
      const response = await $b24.actions.v2.call.make<MailServiceGetResult>({
        method: 'mailservice.get',
        params: {
          ID: 31,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.NAME, result.SERVER)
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
      async function getMailService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'mailservice.get',
            params: {
              ID: 31,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.NAME, result.SERVER)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMailService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.mailservice.get(
            bitrix_id=31,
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
                'mailservice.get',
                ['ID' => 31]
            );

        $result = $response->getResponseData()->getResult();
        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'mailservice.get',
        { ID: 31 },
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
        'mailservice.get',
        ['ID' => 31]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "mailservice.get", b24.Params{
    	"ID": 31,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mailservice.get: %w", err)
    }

    var item struct {
    	ID     b24.ID `json:"ID"`
    	SiteID string `json:"SITE_ID"`
    	Active string `json:"ACTIVE"`
    	Sort   string `json:"SORT"`
    	Name   string `json:"NAME"`
    	Server string `json:"SERVER"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.SiteID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": 31});
    let result: Value = client.call_json("mailservice.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "31",
        "SITE_ID": "s1",
        "ACTIVE": "N",
        "SORT": "600",
        "NAME": "Обновленный почтовый сервис",
        "SERVER": "imap.my2-mail.ru",
        "PORT": "993",
        "ENCRYPTION": "Y",
        "LINK": "https://mail.my2-mail.ru/",
        "ICON": null,
        "SMTP_SERVER": null,
        "SMTP_PORT": null,
        "SMTP_LOGIN_AS_IMAP": "N",
        "SMTP_PASSWORD_AS_IMAP": "N",
        "SMTP_ENCRYPTION": null,
        "UPLOAD_OUTGOING": null
    },
    "time": {
        "start": 1774009408,
        "finish": 1774009408.234421,
        "duration": 0.2344210147857666,
        "processing": 0,
        "date_start": "2026-03-20T15:23:28+03:00",
        "date_finish": "2026-03-20T15:23:28+03:00",
        "operating_reset_at": 1774010008,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Параметры почтового сервиса. Структура объекта подробно описана [ниже](#mail-service) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#mail-service}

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
    "error_description": "Не найден почтовый сервис"
}
```

{% include notitle [Обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CORE` | Не указан ID почтового сервиса | Не передан обязательный параметр `ID` ||
|| `400` | `ERROR_CORE` | Не найден почтовый сервис | Почтовый сервис с указанным `ID` не найден на текущем сайте ||
|#

{% include [Системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./mailservice-add.md)
- [{#T}](./mailservice-update.md)
- [{#T}](./mailservice-list.md)
- [{#T}](./mailservice-delete.md)
- [{#T}](./mailservice-fields.md)
