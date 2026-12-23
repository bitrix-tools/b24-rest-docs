# Изменить коммерческое предложение crm.quote.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «изменения» коммерческих предложений

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.quote.update](../rest-v3/items/crm-entity-update-rest-v3.md).

{% endnote %}

Метод `crm.quote.update` обновляет существующее коммерческое предложение.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор коммерческого предложения.

Идентификатор можно получить с помощью методов [crm.quote.list](./crm-quote-list.md) и [crm.quote.add](./crm-quote-add.md) ||
|| **fields**
[`object`](../../data-types.md) | Объект формата:

```json
{
    "field_1": "value_1",
    "field_2": "value_2",
    "...": "..."
}
```

где:
- `field_n` — название поля
- `value_n` — новое значение поля

Передавайте в `fields` только те поля, которые нужно изменить.

Неизвестные поля в `fields` игнорируются.

Список основных полей для обновления — [ниже](#parameter-fields).

Полный список полей и типов можно получить методом [crm.quote.fields](./crm-quote-fields.md) ||
|| **params**
[`object`](../../data-types.md) | Объект дополнительных параметров [(подробное описание)](#parameter-params) ||
|#

### Параметр fields {#parameter-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE**
[`string`](../../data-types.md) | Тема коммерческого предложения.

Ограничение длины — до `255` символов.

Если передать значение длиннее `255`, система обрежет его до `255` символов ||
|| **STATUS_ID**
[`crm_status`](../data-types.md) | Стадия предложения.

Список доступных стадий можно получить методом [crm.status.list](../status/crm-status-list.md) с фильтром `ENTITY_ID = QUOTE_STATUS` ||
|| **CURRENCY_ID**
[`crm_currency`](../data-types.md) | Валюта суммы предложения ||
|| **OPPORTUNITY**
[`double`](../../data-types.md) | Сумма предложения ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Идентификатор ответственного ||
|| **COMPANY_ID**
[`crm_company`](../data-types.md) | Идентификатор компании-клиента ||
|| **CONTACT_IDS**
[`crm_contact[]`](../data-types.md) | Массив идентификаторов контактов клиента.

Поле изменяется полностью ||
|| **MYCOMPANY_ID**
[`crm_company`](../data-types.md) | Идентификатор «вашей компании» для реквизитов продавца ||
|| **OPENED**
[`char`](../../data-types.md) | Доступно ли предложение для всех. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **PERSON_TYPE_ID**
[`integer`](../../data-types.md) | Идентификатор типа клиента ||
|| **BEGINDATE**
[`date`](../../data-types.md) | Дата выставления ||
|| **CLOSEDATE**
[`date`](../../data-types.md) | Срок действия предложения ||
|| **CLIENT_TITLE**
[`string`](../../data-types.md) | Название клиента, до `255` символов ||
|| **CLIENT_ADDR**
[`string`](../../data-types.md) | Адрес клиента, до `255` символов ||
|| **CLIENT_EMAIL**
[`string`](../../data-types.md) | Email клиента, до `255` символов ||
|| **CLIENT_PHONE**
[`string`](../../data-types.md) | Телефон клиента, до `255` символов ||
|| **COMMENTS**
[`string`](../../data-types.md) | Комментарий ||
|| **PARENT_ID_...**
[`crm_entity`](../data-types.md) | Поля связей со смарт-процессами.

Например, `PARENT_ID_136` — связь со смарт-процессом `entityTypeId = 136` ||
|#

{% note info "Особенность метода" %}

Часть некорректных значений в полях может не приводить к ошибке `400`: значения нормализуются, обрезаются или заменяются значениями по умолчанию.

{% endnote %}

### Параметр params {#parameter-params}

#|
|| **Название**
`тип` | **Описание** ||
|| **REGISTER_HISTORY_EVENT**
[`boolean`](../../data-types.md) | Создавать ли запись в истории изменения. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию — `Y` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример обновления коммерческого предложения:
- идентификатор предложения — `43`
- новая стадия — `SENT`
- обновленный комментарий — `Уточнены условия и сроки`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":43,"fields":{"STATUS_ID":"SENT","COMMENTS":"Уточнены условия и сроки"},"params":{"REGISTER_HISTORY_EVENT":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.quote.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":43,"fields":{"STATUS_ID":"SENT","COMMENTS":"Уточнены условия и сроки"},"params":{"REGISTER_HISTORY_EVENT":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.quote.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.quote.update',
        params: {
          id: 43,
          fields: {
            STATUS_ID: 'SENT',
            COMMENTS: 'Clarified terms and deadlines',
          },
          params: {
            REGISTER_HISTORY_EVENT: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Quote updated:', result)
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
      async function updateQuote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.quote.update',
            params: {
              id: 43,
              fields: {
                STATUS_ID: 'SENT',
                COMMENTS: 'Clarified terms and deadlines',
              },
              params: {
                REGISTER_HISTORY_EVENT: 'Y',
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
          console.info('Quote updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateQuote)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.quote.update',
                [
                    'id' => 43,
                    'fields' => [
                        'STATUS_ID' => 'SENT',
                        'COMMENTS' => 'Уточнены условия и сроки',
                    ],
                    'params' => [
                        'REGISTER_HISTORY_EVENT' => 'Y',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Updated: ' . ($result ? 'true' : 'false');

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating quote: ' . $e->getMessage();
    }
    ```
- BX24.js

    ```js
    BX24.callMethod(
        'crm.quote.update',
        {
            id: 43,
            fields: {
                STATUS_ID: 'SENT',
                COMMENTS: 'Уточнены условия и сроки',
            },
            params: {
                REGISTER_HISTORY_EVENT: 'Y',
            },
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.quote.update',
        [
            'id' => 43,
            'fields' => [
                'STATUS_ID' => 'SENT',
                'COMMENTS' => 'Уточнены условия и сроки',
            ],
            'params' => [
                'REGISTER_HISTORY_EVENT' => 'Y',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.quote.update", b24.Params{
    	"id": 43,
    	"fields": b24.Params{
    		"STATUS_ID": "SENT",
    		"COMMENTS":  "Уточнены условия и сроки",
    	},
    	"params": b24.Params{
    		"REGISTER_HISTORY_EVENT": "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.quote.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 43,
        "fields": {"STATUS_ID": "SENT", "COMMENTS": "Уточнены условия и сроки"},
        "params": {"REGISTER_HISTORY_EVENT": "Y"}
    });
    let result: Value = client.call_json("crm.quote.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773410167,
        "finish": 1773410167.690598,
        "duration": 0.6905980110168457,
        "processing": 0,
        "date_start": "2026-03-13T16:56:07+03:00",
        "date_finish": "2026-03-13T16:56:07+03:00",
        "operating_reset_at": 1773410767,
        "operating": 0.26904988288879395
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Корневой элемент ответа, возвращает `true` в случае успеха ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Quote is not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| Пустое значение | `Parameter 'fields' must be array.` | В `fields` передан не объект ||
|| Пустое значение | `Parameter 'params' must be array.` | В `params` передан не объект ||
|| Пустое значение | `ID is not defined or invalid.` | Передан некорректный `id` ||
|| Пустое значение | `Access denied.` | У пользователя нет прав на изменение коммерческих предложений ||
|| Пустое значение | `Quote is not found` | Коммерческое предложение с переданным `id` не найдено ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-quote-add.md)
- [{#T}](./crm-quote-get.md)
- [{#T}](./crm-quote-list.md)
- [{#T}](./crm-quote-delete.md)
- [{#T}](./crm-quote-fields.md)
- [{#T}](./crm-quote-product-rows-set.md)
- [{#T}](./crm-quote-product-rows-get.md)





