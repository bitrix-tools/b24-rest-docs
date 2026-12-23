# Найти свободное время для записи booking.v1.availability.slots

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.availability.slots` находит свободное время для записи по ресурсам или по услугам каталога. Например, приложение может показать клиенту свободное время специалиста на ближайшую неделю, а затем создать бронирование на выбранный слот методом [booking.v1.booking.add](./booking/booking-v1-booking-add.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **dateFrom***
[`string`](../data-types.md) | Первая дата периода в формате `YYYY-MM-DD`, например `2026-12-21` ||
|| **dateTo***
[`string`](../data-types.md) | Последняя дата периода включительно в формате `YYYY-MM-DD`. Не раньше `dateFrom`.

Период — от 1 до 7 календарных дней. Для поиска на один день передайте одну и ту же дату в `dateFrom` и `dateTo`.

Чтобы сначала найти дни, в которые есть хотя бы один свободный слот, используйте метод [booking.v1.availability.dates](./booking-v1-availability-dates.md): он принимает период до 62 дней ||
|| **timezone***
[`string`](../data-types.md) | Часовой пояс в формате IANA, например `Europe/Moscow` или `UTC`. В этом поясе метод считает границы дней и возвращает время слотов.

Устаревшие названия поясов, например `Europe/Kiev`, и смещения вида `+03:00` метод не принимает ||
|| **resourceIds**
[`array`](../data-types.md) | Массив идентификаторов ресурсов, от 1 до 50. Метод ищет время, когда свободны одновременно все переданные ресурсы.

Идентификаторы ресурсов возвращает метод [booking.v1.resource.list](./resource/booking-v1-resource-list.md) ||
|| **skuIds**
[`array`](../data-types.md) | Массив идентификаторов услуг каталога, от 1 до 50. Метод подбирает ресурсы, которые оказывают все переданные услуги, и ищет время, когда свободен хотя бы один из них.

Идентификаторы услуг возвращает метод [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md). Услуги привязывают к ресурсу полем `skuIds` метода [booking.v1.resource.update](./resource/booking-v1-resource-update.md) ||
|#

Передайте ровно один из параметров: `resourceIds` или `skuIds`.

Метод учитывает:

- недельный шаблон и расписание ресурса на отдельные даты
- длительность записи ресурса `slotSize`
- существующие записи, в том числе повторяющиеся
- приостановку ресурса

Прошедшее время метод не возвращает.

Если у ресурсов разная длительность записи, метод берет наибольшую: при 20 и 30 минутах общий слот длится 30 минут.

По `skuIds` метод подбирает не больше 50 ресурсов. Если подходящих ресурсов больше, метод вернет ошибку `422` `Invalid value of the resourceIds field`.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

Примеры находят свободное время ресурса `15` на 21 декабря 2026 года по московскому времени.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-12-21","dateTo":"2026-12-21","timezone":"Europe/Moscow","resourceIds":[15]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.availability.slots
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-12-21","dateTo":"2026-12-21","timezone":"Europe/Moscow","resourceIds":[15],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.availability.slots
    ```

- JS (TS)

    ```ts
    // Сниппет — ES-модуль: для top-level await нужен type="module" или сборщик
    // $b24 — уже инициализированный экземпляр SDK, смотрите руководство по началу работы с SDK
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Структура данных в result — совпадает с разделом «Обработка ответа» этой страницы
    type AvailabilitySlotsResult = {
      slots: {
        from: { timestamp: number; timezone: string }
        to: { timestamp: number; timezone: string }
        resourceIds: number[]
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<AvailabilitySlotsResult>({
        method: 'booking.v1.availability.slots',
        params: {
          dateFrom: '2026-12-21',
          dateTo: '2026-12-21',
          timezone: 'Europe/Moscow',
          resourceIds: [15],
        },
        requestId: Text.getUuidRfc4122()
      })

      // Данные доступны только при успешном ответе
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Free slots:', result.slots.length, result.slots)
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
      async function availabilitySlots() {
        try {
          // Инициализируем SDK внутри фрейма Битрикс24
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.availability.slots',
            params: {
              dateFrom: '2026-12-21',
              dateTo: '2026-12-21',
              timezone: 'Europe/Moscow',
              resourceIds: [15],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // Данные доступны только при успешном ответе
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Free slots:', result.slots.length, result.slots)
        } catch (error) {
          // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', availabilitySlots)
    </script>
    ```

- Python

    У метода пока нет готовой обертки в `b24pysdk`. Вызовите его через `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.availability.slots",
            params={
                "dateFrom": "2026-12-21",
                "dateTo": "2026-12-21",
                "timezone": "Europe/Moscow",
                "resourceIds": [15],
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
                'booking.v1.availability.slots',
                [
                    'dateFrom'    => '2026-12-21',
                    'dateTo'      => '2026-12-21',
                    'timezone'    => 'Europe/Moscow',
                    'resourceIds' => [15],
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
        "booking.v1.availability.slots",
        {
            dateFrom: "2026-12-21",
            dateTo: "2026-12-21",
            timezone: "Europe/Moscow",
            resourceIds: [15]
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
        'booking.v1.availability.slots',
        [
            'dateFrom'    => '2026-12-21',
            'dateTo'      => '2026-12-21',
            'timezone'    => 'Europe/Moscow',
            'resourceIds' => [15],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.availability.slots", b24.Params{
    	"dateFrom":    "2026-12-21",
    	"dateTo":      "2026-12-21",
    	"timezone":    "Europe/Moscow",
    	"resourceIds": []int{15},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.availability.slots: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "slots".
    raw, ok := b24.Unwrap(res.Result, "slots")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа slots")
    }

    type moment struct {
    	Timestamp int64  `json:"timestamp"`
    	Timezone  string `json:"timezone"`
    }
    var slots []struct {
    	From        moment  `json:"from"`
    	To          moment  `json:"to"`
    	ResourceIDs []int64 `json:"resourceIds"`
    }
    if err := json.Unmarshal(raw, &slots); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, s := range slots {
    	fmt.Println(s.From.Timestamp, s.To.Timestamp, s.ResourceIDs)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "dateFrom": "2026-12-21",
        "dateTo": "2026-12-21",
        "timezone": "Europe/Moscow",
        "resourceIds": [15]
    });
    let result: Value = client.call_json("booking.v1.availability.slots", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "slots": [
            {
                "from": {
                    "timestamp": 1797836400,
                    "timezone": "Europe/Moscow"
                },
                "resourceIds": [
                    15
                ],
                "to": {
                    "timestamp": 1797838200,
                    "timezone": "Europe/Moscow"
                }
            },
            {
                "from": {
                    "timestamp": 1797838200,
                    "timezone": "Europe/Moscow"
                },
                "resourceIds": [
                    15
                ],
                "to": {
                    "timestamp": 1797840000,
                    "timezone": "Europe/Moscow"
                }
            }
        ]
    },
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
[`object`](../data-types.md) | Корневой элемент ответа. Содержит поле `slots` — массив свободных слотов [(подробное описание)](#slots). Если свободного времени нет или по услугам не нашлось ресурсов, массив пустой ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Слот {#slots}

#|
|| **Название**
`тип` | **Описание** ||
|| **from**
[`object`](../data-types.md) | Начало слота: `timestamp` — Unix-время в секундах, `timezone` — часовой пояс из запроса ||
|| **to**
[`object`](../data-types.md) | Конец слота, те же поля ||
|| **resourceIds**
[`array`](../data-types.md) | Идентификаторы ресурсов, свободных в этот слот. При поиске по `resourceIds` — все переданные ресурсы, при поиске по `skuIds` — ресурсы, которые оказывают эти услуги и свободны в это время ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "422",
    "error_description": "Exactly one of resourceIds or skuIds is required"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `422` | `Invalid timezone` | Не передан `timezone`, или пояс не в формате IANA ||
|| `422` | `Dates must use YYYY-MM-DD` | Не передана дата `dateFrom` или `dateTo`, или дата не в формате `YYYY-MM-DD` ||
|| `422` | `Invalid date range` | В `dateTo` передана дата раньше `dateFrom` или период длиннее 7 дней ||
|| `422` | `Exactly one of resourceIds or skuIds is required` | Не передан ни `resourceIds`, ни `skuIds`, или переданы оба параметра ||
|| `422` | `A list of 1 to 50 integer IDs is required` | Передан пустой массив, массив больше 50 элементов или не массив ||
|| `422` | `Invalid resource or SKU ID` | В массиве есть значение, которое не является положительным целым числом ||
|| `422` | `Invalid value of the resourceIds field` | Ресурс не найден или недоступен пользователю на чтение, либо по `skuIds` найдено больше 50 ресурсов ||
|| `422` | `Invalid value of the skuIds field` | Услуга с таким идентификатором не найдена ||
|| `403` | `Permission denied` | Передан `skuIds`, а у пользователя нет права на чтение каталога ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-availability-dates.md)
- [{#T}](./booking/booking-v1-booking-add.md)
- [{#T}](./resource/slots/booking-v1-resource-slots-set.md)
- [{#T}](./resource/slots/booking-v1-resource-dateslots-set.md)
