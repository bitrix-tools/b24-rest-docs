# Изменить запись в листе ожидания v 3.0 booking.waitlist.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `booking.waitlist.update` изменяет комментарий записи в листе ожидания. Клиенты и связанные объекты записи сохраняются.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор записи в листе ожидания.

Идентификаторы записей можно получить методом [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) ||
|| **fields***
[`object`](../../data-types.md) | Новые значения полей. [Описание параметра](#fields) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть: `id`, `note`.

По умолчанию метод возвращает все поля ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **note**
[`string`](../../data-types.md) | Новый комментарий. Пустая строка `""` удаляет комментарий, после этого `note` равен `null`. `null` метод не принимает.

Если поле не передано, комментарий не меняется ||
|#

Параметр `filter` метод не поддерживает.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.waitlist.update`

{% endnote %}

Примеры меняют комментарий записи `597`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":597,"fields":{"note":"W-test v3 Перезвонить утром"},"select":["id","note"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":597,"fields":{"note":"W-test v3 Перезвонить утром"},"select":["id","note"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        note: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.waitlist.update',
        params: {
          id: 597,
          fields: {
            note: 'W-test v3 Перезвонить утром',
          },
          select: ['id', 'note'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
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
      async function callWaitlistUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.waitlist.update',
            params: {
              id: 597,
              fields: {
                note: 'W-test v3 Перезвонить утром',
              },
              select: ['id', 'note'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callWaitlistUpdate)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.waitlist.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 597,
                "fields": {
                    "note": "W-test v3 Перезвонить утром",
                },
                "select": ["id", "note"],
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"code: {error.code}",
            f"message: {error.error.message}",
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
                'booking.waitlist.update',
                [
                    'id' => 597,
                    'fields' => [
                        'note' => 'W-test v3 Перезвонить утром',
                    ],
                    'select' => ['id', 'note'],
                ],
                ApiVersion::v3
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'booking.waitlist.update',
        {
            id: 597,
            fields: {
                note: 'W-test v3 Перезвонить утром',
            },
            select: ['id', 'note'],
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
        'booking.waitlist.update',
        [
            'id' => 597,
            'fields' => [
                'note' => 'W-test v3 Перезвонить утром',
            ],
            'select' => ['id', 'note'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.waitlist.update", b24.Params{
    	"id":     597,
    	"fields": b24.Params{
    		"note": "W-test v3 Перезвонить утром",
    	},
    	"select": []string{"id", "note"},
    })
    if err != nil {
    	return fmt.Errorf("booking.waitlist.update: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID   int    `json:"id"`
    	Note string `json:"note"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 597,
        "fields": {"note": "W-test v3 Перезвонить утром"},
        "select": ["id", "note"]
    });
    let result: Value = client.call_json("booking.waitlist.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 597,
            "note": "W-test v3 Перезвонить утром"
        }
    },
    "time": {
        "start": 1797328599.59367,
        "finish": 1797328599.688613,
        "duration": 0.09494304656982422,
        "processing": 0.08011889457702637,
        "date_start": "2026-12-15T12:56:39+03:00",
        "date_finish": "2026-12-15T12:56:39+03:00",
        "operating_reset_at": 1797329160,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../data-types.md) | Запись после изменения. [Поля записи](./booking-waitlist-get-rest-v3.md#item) ||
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
                "message": "A string is required.",
                "field": "note"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не заполнено значение хотя бы одного обязательного поля: id, filter | Передайте `id` ||
|| `id` | A positive integer identifier is required. | Передайте `id` положительным целым числом ||
|| `filter` | Filtering is not supported for this action. | Уберите `filter` из запроса: метод работает с одним объектом по `id` ||
|| `note` | A string is required. | Передайте `note` строкой. Чтобы удалить комментарий, передайте пустую строку `""` ||
|#

#### Запись не найдена {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Записи с таким `id` нет или она удалена. Проверьте идентификатор методом [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.waitlist.Update` не найден | Напишите имя метода в нижнем регистре: `booking.waitlist.update` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-waitlist-get-rest-v3.md)
- [{#T}](./client/booking-waitlist-client-set-rest-v3.md)
- [{#T}](./external-data/booking-waitlist-externaldata-set-rest-v3.md)
- [{#T}](./index.md)
