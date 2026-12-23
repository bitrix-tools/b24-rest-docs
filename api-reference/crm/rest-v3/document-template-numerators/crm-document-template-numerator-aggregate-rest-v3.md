# Посчитать нумераторы v 3.0 crm.document.template.numerator.aggregate

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.document.template.numerator.aggregate` считает нумераторы шаблонов документов, которые подходят под фильтр.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select***
[`object`](../../../data-types.md) | Что посчитать. Метод принимает только `{"count": ["id"]}` — количество нумераторов. Другие функции и поля вызывают [ошибку выражения select](#invalid-select) ||
|| **filter**
[`array`](../../../data-types.md) | Условия отбора в формате REST 3.0, например `[["template","=","{NUMBER}"]]`. Поля и операторы те же, что у метода [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md).

Если параметр не передан, метод считает все нумераторы ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.document.template.numerator.aggregate`

{% endnote %}

Примеры считают нумераторы с шаблоном `{NUMBER}`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":{"count":["id"]},"filter":[["template","=","{NUMBER}"]]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.aggregate
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":{"count":["id"]},"filter":[["template","=","{NUMBER}"]],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.aggregate
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorAggregateResult = {
      result: {
        count: { id: number }
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorAggregateResult>({
        method: 'crm.document.template.numerator.aggregate',
        params: {
          select: {
            count: ['id'],
          },
          filter: [
            ['template', '=', '{NUMBER}'],
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Numerators:', result.result.count.id)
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
      async function countNumerators() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.aggregate',
            params: {
              select: {
                count: ['id'],
              },
              filter: [
                ['template', '=', '{NUMBER}'],
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Numerators:', result.result.count.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', countNumerators)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.aggregate"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": {
                    "count": ["id"],
                },
                "filter": [
                    ["template", "=", "{NUMBER}"],
                ],
            },
            prefer_version=3,
        )
        print(response["result"]["result"]["count"]["id"])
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
                'crm.document.template.numerator.aggregate',
                [
                    'select' => [
                        'count' => ['id'],
                    ],
                    'filter' => [
                        ['template', '=', '{NUMBER}'],
                    ],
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
        'crm.document.template.numerator.aggregate',
        {
            select: {
                count: ['id'],
            },
            filter: [
                ['template', '=', '{NUMBER}'],
            ],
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
        'crm.document.template.numerator.aggregate',
        [
            'select' => [
                'count' => ['id'],
            ],
            'filter' => [
                ['template', '=', '{NUMBER}'],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.aggregate", b24.Params{
    	"select": b24.Params{
    		"count": []string{"id"},
    	},
    	"filter": []any{
    		[]string{"template", "=", "{NUMBER}"},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.aggregate: %w", err)
    }

    var result struct {
    	Result struct {
    		Count struct {
    			ID int `json:"id"`
    		} `json:"count"`
    	} `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Result.Count.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": {"count": ["id"]},
        "filter": [["template", "=", "{NUMBER}"]]
    });
    let result: Value = client.call_json("crm.document.template.numerator.aggregate", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": {
            "count": {
                "id": 493
            }
        }
    },
    "time": {
        "start": 1797332421.533034,
        "finish": 1797332421.560239,
        "duration": 0.02720499038696289,
        "processing": 0.0062830448150634766,
        "date_start": "2026-12-15T14:00:21+03:00",
        "date_finish": "2026-12-15T14:00:21+03:00",
        "operating_reset_at": 1797333000,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.result.count.id**
[`integer`](../../../data-types.md) | Количество нумераторов, которые подходят под фильтр ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION",
        "message": "Не удается распознать выражение select `{\"sum\":[\"id\"]}`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибка выражения select {#invalid-select}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение select `{"sum":["id"]}` | Передайте `{"count": ["id"]}` ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Обязательное поле `select` не указано | Передайте `select` со значением `{"count": ["id"]}` ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Выполните метод от имени пользователя с правом на изменение шаблонов генератора документов ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.document.template.numerator.Aggregate` не найден | Напишите имя метода в нижнем регистре: `crm.document.template.numerator.aggregate` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-list-rest-v3.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
