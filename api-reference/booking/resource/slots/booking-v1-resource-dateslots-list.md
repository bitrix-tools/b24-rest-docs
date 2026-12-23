# Получить расписание ресурса на даты booking.v1.resource.dateslots.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.resource.dateslots.list` возвращает расписание ресурса на отдельные даты за период, заданное методом [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md). Например, приложение может показать администратору, какие дни в праздники сокращены или закрыты.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Идентификатор ресурса.

Можно получить методами [booking.v1.resource.add](../booking-v1-resource-add.md) и [booking.v1.resource.list](../booking-v1-resource-list.md) ||
|| **dateFrom***
[`string`](../../../data-types.md) | Первая дата периода в формате `YYYY-MM-DD` ||
|| **dateTo***
[`string`](../../../data-types.md) | Последняя дата периода включительно в формате `YYYY-MM-DD`. Не раньше `dateFrom`, период — не больше 62 дней ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Примеры получают расписание ресурса `15` на даты с 28 декабря 2026 года по 10 января 2027 года.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dateFrom":"2026-12-28","dateTo":"2027-01-10"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resource.dateslots.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dateFrom":"2026-12-28","dateTo":"2027-01-10","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resource.dateslots.list
    ```

- JS (TS)

    ```ts
    // Сниппет — ES-модуль: для top-level await нужен type="module" или сборщик
    // $b24 — уже инициализированный экземпляр SDK, смотрите руководство по началу работы с SDK
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Структура данных в result — совпадает с разделом «Обработка ответа» этой страницы
    type DateSlotsListResult = {
      dateSlots: {
        date: string
        slots: { from: number; to: number }[]
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<DateSlotsListResult>({
        method: 'booking.v1.resource.dateslots.list',
        params: {
          resourceId: 15,
          dateFrom: '2026-12-28',
          dateTo: '2027-01-10',
        },
        requestId: Text.getUuidRfc4122()
      })

      // Данные доступны только при успешном ответе
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Date slots:', result.dateSlots)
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
      async function resourceDateslotsList() {
        try {
          // Инициализируем SDK внутри фрейма Битрикс24
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resource.dateslots.list',
            params: {
              resourceId: 15,
              dateFrom: '2026-12-28',
              dateTo: '2027-01-10',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // Данные доступны только при успешном ответе
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Date slots:', result.dateSlots)
        } catch (error) {
          // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', resourceDateslotsList)
    </script>
    ```

- Python

    У метода пока нет готовой обертки в `b24pysdk`. Вызовите его через `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.resource.dateslots.list",
            params={
                "resourceId": 15,
                "dateFrom": "2026-12-28",
                "dateTo": "2027-01-10",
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
                'booking.v1.resource.dateslots.list',
                [
                    'resourceId' => 15,
                    'dateFrom'   => '2026-12-28',
                    'dateTo'     => '2027-01-10',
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
        "booking.v1.resource.dateslots.list",
        {
            resourceId: 15,
            dateFrom: "2026-12-28",
            dateTo: "2027-01-10"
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
        'booking.v1.resource.dateslots.list',
        [
            'resourceId' => 15,
            'dateFrom'   => '2026-12-28',
            'dateTo'     => '2027-01-10',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.resource.dateslots.list", b24.Params{
    	"resourceId": 15,
    	"dateFrom":   "2026-12-28",
    	"dateTo":     "2027-01-10",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.resource.dateslots.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "dateSlots".
    raw, ok := b24.Unwrap(res.Result, "dateSlots")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа dateSlots")
    }

    var dates []struct {
    	Date  string `json:"date"`
    	Slots []struct {
    		From int `json:"from"`
    		To   int `json:"to"`
    	} `json:"slots"`
    }
    if err := json.Unmarshal(raw, &dates); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, d := range dates {
    	fmt.Println(d.Date, len(d.Slots))
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "resourceId": 15,
        "dateFrom": "2026-12-28",
        "dateTo": "2027-01-10"
    });
    let page = client.call("booking.v1.resource.dateslots.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "dateSlots": [
            {
                "date": "2026-12-31",
                "slots": [
                    {
                        "from": 600,
                        "to": 900
                    }
                ]
            },
            {
                "date": "2027-01-01",
                "slots": []
            }
        ]
    },
    "total": 2,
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
[`object`](../../../data-types.md) | Корневой элемент ответа. Содержит поле `dateSlots` — массив дат со своим расписанием [(подробное описание)](#dateSlots). Если таких дат в периоде нет, массив пустой. Даты без своего расписания метод не возвращает: в них действует недельный шаблон, его возвращает метод [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md) ||
|| **total**
[`integer`](../../../data-types.md) | Количество дат в ответе ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент dateSlots {#dateSlots}

#|
|| **Название**
`тип` | **Описание** ||
|| **date**
[`string`](../../../data-types.md) | Дата в формате `YYYY-MM-DD` ||
|| **slots**
[`array`](../../../data-types.md) | Слоты работы ресурса в этот день: `from` и `to` — время в минутах от начала суток в часовом поясе недельного шаблона. Пустой массив — день закрыт для записи ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "422",
    "error_description": "Invalid value of the dateTo field"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `1009` | `Resource not found` | Ресурс с указанным `resourceId` не найден ||
|| `422` | `Invalid value of the dateFrom field` | В `dateFrom` передана дата не в формате `YYYY-MM-DD` ||
|| `422` | `Invalid value of the dateTo field` | В `dateTo` передана дата не в формате `YYYY-MM-DD` или раньше `dateFrom`, либо период длиннее 62 дней ||
|| `100` | `Could not find value for parameter {dateFrom}` | Не передан параметр `dateFrom` ||
|| `100` | `Could not find value for parameter {dateTo}` | Не передан параметр `dateTo` ||
|| `100` | `Could not find value for parameter {resourceId}` | Не передан параметр `resourceId` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-resource-dateslots-set.md)
- [{#T}](./booking-v1-resource-dateslots-unset.md)
- [{#T}](./booking-v1-resource-slots-list.md)
