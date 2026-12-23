# Задать исключения в графике ресурса v 3.0 booking.resource.dateslots.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `booking.resource.dateslots.set` задает график ресурса на отдельные даты, например сокращенный день или выходной. На переданные даты метод заменяет прежние исключения, исключения на другие даты не меняются.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Идентификатор ресурса.

Идентификаторы ресурсов можно получить методом [booking.resource.list](../booking-resource-list-rest-v3.md) ||
|| **dates***
[`array`](../../../data-types.md) | Исключения — от 1 до 62 объектов. [Описание исключения](#dates) ||
|#

### Параметр dates {#dates}

#|
|| **Название**
`тип` | **Описание** ||
|| **date***
[`string`](../../../data-types.md) | Дата в формате `Y-m-d`, например `2027-01-11`. Даты в списке не должны повторяться ||
|| **slots***
[`array`](../../../data-types.md) | Рабочие интервалы на эту дату, до 720 объектов. `from` и `to` — минуты от начала суток в часовом поясе недельного графика, `0 <= from < to <= 1440`. Пустой массив `[]` делает дату нерабочей ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resource.dateslots.set`

{% endnote %}

Примеры задают ресурсу `99` сокращенный день 11 января 2027 года с 10:00 до 12:00 и делают 12 января нерабочим.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dates":[{"date":"2027-01-11","slots":[{"from":600,"to":720}]},{"date":"2027-01-12","slots":[]}]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.dateslots.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dates":[{"date":"2027-01-11","slots":[{"from":600,"to":720}]},{"date":"2027-01-12","slots":[]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.dateslots.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resource.dateslots.set',
        params: {
          resourceId: 99,
          dates: [
            {
              date: '2027-01-11',
              slots: [
                {
                  from: 600,
                  to: 720,
                },
              ],
            },
            {
              date: '2027-01-12',
              slots: [],
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result.result)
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
      async function callResourceDateslotsSet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.dateslots.set',
            params: {
              resourceId: 99,
              dates: [
                {
                  date: '2027-01-11',
                  slots: [
                    {
                      from: 600,
                      to: 720,
                    },
                  ],
                },
                {
                  date: '2027-01-12',
                  slots: [],
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourceDateslotsSet)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.dateslots.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "resourceId": 99,
                "dates": [
                    {
                        "date": "2027-01-11",
                        "slots": [
                            {
                                "from": 600,
                                "to": 720,
                            },
                        ],
                    },
                    {
                        "date": "2027-01-12",
                        "slots": [],
                    },
                ],
            },
            prefer_version=3,
        )
        print(response["result"]["result"])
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
                'booking.resource.dateslots.set',
                [
                    'resourceId' => 99,
                    'dates' => [
                        [
                            'date' => '2027-01-11',
                            'slots' => [
                                [
                                    'from' => 600,
                                    'to' => 720,
                                ],
                            ],
                        ],
                        [
                            'date' => '2027-01-12',
                            'slots' => [],
                        ],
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
        'booking.resource.dateslots.set',
        {
            resourceId: 99,
            dates: [
                {
                    date: '2027-01-11',
                    slots: [
                        {
                            from: 600,
                            to: 720,
                        },
                    ],
                },
                {
                    date: '2027-01-12',
                    slots: [],
                },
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
        'booking.resource.dateslots.set',
        [
            'resourceId' => 99,
            'dates' => [
                [
                    'date' => '2027-01-11',
                    'slots' => [
                        [
                            'from' => 600,
                            'to' => 720,
                        ],
                    ],
                ],
                [
                    'date' => '2027-01-12',
                    'slots' => [],
                ],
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
    res, err := client.Core().Call(ctx, "booking.resource.dateslots.set", b24.Params{
    	"resourceId": 99,
    	"dates":      []any{
    		b24.Params{
    			"date":  "2027-01-11",
    			"slots": []any{
    				b24.Params{
    					"from": 600,
    					"to":   720,
    				},
    			},
    		},
    		b24.Params{
    			"date":  "2027-01-12",
    			"slots": []any{},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.resource.dateslots.set: %w", err)
    }

    var out struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(out.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "resourceId": 99,
        "dates": [
            {
                "date": "2027-01-11",
                "slots": [{"from": 600, "to": 720}]
            },
            {"date": "2027-01-12", "slots": []}
        ]
    });
    let result: Value = client.call_json("booking.resource.dateslots.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797328464.342533,
        "finish": 1797328464.394153,
        "duration": 0.0516200065612793,
        "processing": 0.02559494972229004,
        "date_start": "2026-12-15T12:54:24+03:00",
        "date_finish": "2026-12-15T12:54:24+03:00",
        "operating_reset_at": 1797329040,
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
|| **result.result**
[`boolean`](../../../data-types.md) | `true`, если исключения заданы ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "Unique calendar dates in Y-m-d format are required.",
                "field": "dates"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `dates` | A list of 1 to 62 dates is required. | Передайте от 1 до 62 исключений ||
|| `dates` | Unique calendar dates in Y-m-d format are required. | Уберите повторы дат и передайте даты в формате `Y-m-d` ||
|| `slots` | Integer minutes must satisfy 0 <= from < to <= 1440. | Передайте минуты от начала суток: `from` меньше `to`, оба от `0` до `1440` ||
|#

#### Ресурс не найден {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Ресурса с таким `resourceId` нет. Проверьте идентификатор методом [booking.resource.list](../booking-resource-list-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.resource.dateslots.Set` не найден | Напишите имя метода в нижнем регистре: `booking.resource.dateslots.set` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resource-dateslots-list-rest-v3.md)
- [{#T}](./booking-resource-dateslots-unset-rest-v3.md)
- [{#T}](./booking-resource-slots-set-rest-v3.md)
- [{#T}](./index.md)
