# Установить расписание ресурса на даты booking.v1.resource.dateslots.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.resource.dateslots.set` устанавливает ресурсу расписание на отдельные даты: сокращенный день, выходной или другие часы работы. В эти даты расписание заменяет недельный шаблон, который задает метод [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md). Например, перед праздниками приложение может сократить 31 декабря и закрыть запись на 1 января.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Идентификатор ресурса.

Можно получить методами [booking.v1.resource.add](../booking-v1-resource-add.md) и [booking.v1.resource.list](../booking-v1-resource-list.md) ||
|| **dates***
[`array`](../../../data-types.md) | Массив дат с расписанием, от 1 до 62 элементов [(подробное описание)](#dates).

Даты, которых нет в запросе, метод не меняет. Чтобы вернуть дате недельный шаблон, вызовите метод [booking.v1.resource.dateslots.unset](./booking-v1-resource-dateslots-unset.md) ||
|#

### Параметр dates {#dates}

#|
|| **Название**
`тип` | **Описание** ||
|| **date***
[`string`](../../../data-types.md) | Дата в формате `YYYY-MM-DD`. Одна дата может встретиться в массиве только один раз ||
|| **slots***
[`array`](../../../data-types.md) | Слоты работы ресурса в этот день [(подробное описание)](#slots).

Пустой массив `[]` закрывает день: записаться на эту дату нельзя ||
|#

BX24.js и CRest не передают пустой массив. Вместо него передайте пустую строку `""`.

### Параметр slots {#slots}

#|
|| **Название**
`тип` | **Описание** ||
|| **from***
[`integer`](../../../data-types.md) | Время в минутах от начала суток, с которого доступна бронь. Например, `600` — с 10:00 ||
|| **to***
[`integer`](../../../data-types.md) | Время в минутах от начала суток, до которого доступна бронь. Больше `from` и не больше 1440. Например, `900` — до 15:00 ||
|#

Метод отсчитывает время в часовом поясе недельного шаблона ресурса — его возвращает поле `timezone` метода [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md).

Пересекающиеся и соседние слоты метод объединяет: слоты 10:00–12:00 и 11:40–13:20 сохранятся как 10:00–13:20.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Примеры задают ресурсу `15` сокращенный день 31 декабря 2026 года — с 10:00 до 15:00.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dates":[{"date":"2026-12-31","slots":[{"from":600,"to":900}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resource.dateslots.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dates":[{"date":"2026-12-31","slots":[{"from":600,"to":900}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resource.dateslots.set
    ```

- JS (TS)

    ```ts
    // Сниппет — ES-модуль: для top-level await нужен type="module" или сборщик
    // $b24 — уже инициализированный экземпляр SDK, смотрите руководство по началу работы с SDK
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'booking.v1.resource.dateslots.set',
        params: {
          resourceId: 15,
          dates: [
            {
              date: '2026-12-31',
              slots: [
                {
                  from: 600,
                  to: 900,
                },
              ],
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // Данные доступны только при успешном ответе
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Date slots set:', result)
      }
    } catch (error) {
      // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Подключаем SDK в UMD-сборке, он доступен как глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function resourceDateslotsSet() {
        try {
          // Инициализируем SDK внутри фрейма Битрикс24
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resource.dateslots.set',
            params: {
              resourceId: 15,
              dates: [
                {
                  date: '2026-12-31',
                  slots: [
                    {
                      from: 600,
                      to: 900,
                    },
                  ],
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // Данные доступны только при успешном ответе
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Date slots set:', result)
        } catch (error) {
          // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', resourceDateslotsSet)
    </script>
    ```

- Python

    У метода пока нет готовой обертки в `b24pysdk`. Вызовите его через `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.resource.dateslots.set",
            params={
                "resourceId": 15,
                "dates": [
                    {
                        "date": "2026-12-31",
                        "slots": [
                            {
                                "from": 600,
                                "to": 900,
                            },
                        ],
                    },
                ],
            },
        )
        result = response["result"]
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
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'booking.v1.resource.dateslots.set',
                [
                    'resourceId' => 15,
                    'dates'      => [
                        [
                            'date'  => '2026-12-31',
                            'slots' => [
                                [
                                    'from' => 600,
                                    'to'   => 900,
                                ],
                            ],
                        ],
                    ],
                ]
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

    ```js
    BX24.callMethod(
        "booking.v1.resource.dateslots.set",
        {
            resourceId: 15,
            dates: [
                {
                    date: "2026-12-31",
                    slots: [
                        {
                            from: 600,
                            to: 900
                        }
                    ]
                }
            ]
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.v1.resource.dateslots.set',
        [
            'resourceId' => 15,
            'dates'      => [
                [
                    'date'  => '2026-12-31',
                    'slots' => [
                        [
                            'from' => 600,
                            'to'   => 900,
                        ],
                    ],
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
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.resource.dateslots.set", b24.Params{
    	"resourceId": 15,
    	"dates":      []b24.Params{
    		{
    			"date":  "2026-12-31",
    			"slots": []b24.Params{
    				{
    					"from": 600,
    					"to":   900,
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.resource.dateslots.set: %w", err)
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
        "resourceId": 15,
        "dates": [
            {
                "date": "2026-12-31",
                "slots": [{"from": 600, "to": 900}]
            }
        ]
    });
    let result: Value = client.call_json("booking.v1.resource.dateslots.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1765800000.110214,
        "finish": 1765800000.204517,
        "duration": 0.09430289268493652,
        "processing": 0.05129098892211914,
        "date_start": "2026-12-15T15:00:00+03:00",
        "date_finish": "2026-12-15T15:00:00+03:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Корневой элемент ответа, содержит `true` в случае успеха ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "422",
    "error_description": "Invalid value of the slots field"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `1009` | `Resource not found` | Ресурс с указанным `resourceId` не найден ||
|| `422` | `Invalid value of the dates field` | Передан пустой массив `dates` или больше 62 дат ||
|| `422` | `Invalid value of the date field` | Дата не в формате `YYYY-MM-DD`, или одна дата передана дважды ||
|| `422` | `Invalid value of the slots field` | Недопустимые значения в `slots`: параметр не передан, в слоте нет `from` или `to`, `from` не меньше `to`, время вне диапазона 0–1440 ||
|| `422` | `Array's element must be array, string given` | Элемент массива `dates` — не объект ||
|| `100` | `Could not find value for parameter {dates}` | Не передан параметр `dates` ||
|| `100` | `Could not find value for parameter {resourceId}` | Не передан параметр `resourceId` ||
|| `1063` | `Failed locking resource schedule for writing` | Расписание ресурса в этот момент меняет другой запрос. Повторите вызов позже ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-resource-dateslots-list.md)
- [{#T}](./booking-v1-resource-dateslots-unset.md)
- [{#T}](./booking-v1-resource-slots-set.md)
- [{#T}](../../booking-v1-availability-slots.md)
