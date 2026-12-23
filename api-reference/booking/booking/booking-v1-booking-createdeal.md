# Создать сделку по бронированию booking.v1.booking.createDeal

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.booking.createDeal` создает сделку CRM и привязывает ее к бронированию. Например, после записи клиента на консультацию приложение может создать сделку, чтобы менеджер вел продажу в CRM. Чтобы привязать к бронированию существующую сделку, используйте метод [booking.v1.booking.externalData.set](./external-data/booking-v1-booking-externaldata-set.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **bookingId***
[`integer`](../../data-types.md) | Идентификатор бронирования.

Идентификаторы бронирований возвращает метод [booking.v1.booking.list](./booking-v1-booking-list.md) ||
|| **categoryId**
[`integer`](../../data-types.md) | Идентификатор воронки сделок. `0` — общая воронка.

Если параметр не передан, метод берет воронку из поля `dealCategoryId` ресурса бронирования, а если она там не задана — воронку по умолчанию.

Список воронок можно получить методом [crm.category.list](../../crm/universal/category/crm-category-list.md) с `entityTypeId = 2` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Примеры создают сделку в общей воронке по бронированию `25`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":25,"categoryId":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.createDeal
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":25,"categoryId":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.createDeal
    ```

- JS (TS)

    ```ts
    // Сниппет — ES-модуль: для top-level await нужен type="module" или сборщик
    // $b24 — уже инициализированный экземпляр SDK, смотрите руководство по началу работы с SDK
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'booking.v1.booking.createDeal',
        params: {
          bookingId: 25,
          categoryId: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // Данные доступны только при успешном ответе
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Deal ID:', result)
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
      async function bookingCreatedeal() {
        try {
          // Инициализируем SDK внутри фрейма Битрикс24
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.createDeal',
            params: {
              bookingId: 25,
              categoryId: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // Данные доступны только при успешном ответе
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Deal ID:', result)
        } catch (error) {
          // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bookingCreatedeal)
    </script>
    ```

- Python

    У метода пока нет готовой обертки в `b24pysdk`. Вызовите его через `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.booking.createDeal",
            params={
                "bookingId": 25,
                "categoryId": 0,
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
                'booking.v1.booking.createDeal',
                [
                    'bookingId'  => 25,
                    'categoryId' => 0,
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
        "booking.v1.booking.createDeal",
        {
            bookingId: 25,
            categoryId: 0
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
        'booking.v1.booking.createDeal',
        [
            'bookingId'  => 25,
            'categoryId' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.booking.createDeal", b24.Params{
    	"bookingId":  25,
    	"categoryId": 0,
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.createDeal: %w", err)
    }

    var dealID int64
    if err := json.Unmarshal(res.Result, &dealID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("создана сделка:", dealID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"bookingId": 25, "categoryId": 0});
    let result: Value = client.call_json("booking.v1.booking.createDeal", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 10213,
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
[`integer`](../../data-types.md) | Идентификатор созданной сделки. Данные сделки можно получить методом [crm.item.get](../../crm/universal/crm-item-get.md) с `entityTypeId = 2` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "1062",
    "error_description": "Deal is already linked to the booking"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `422` | `Invalid value of the bookingId field` | Не передан `bookingId`, или передано значение, которое не является положительным целым числом ||
|| `422` | `Invalid value of the categoryId field` | В `categoryId` передано не целое число ||
|| `1021` | `Booking not found` | Бронирование с указанным `bookingId` не найдено ||
|| `1061` | `Deal category not found` | Воронка с указанным `categoryId` не найдена. Метод не создает сделку ||
|| `1062` | `Deal is already linked to the booking` | К бронированию уже привязана сделка. Метод не создает вторую сделку. Сделка привязана автоматически, если ресурс создает сделки сам — за это отвечает поле `isDealCreationEnabled` метода [booking.v1.resource.update](../resource/booking-v1-resource-update.md). Проверить привязку можно методом [booking.v1.booking.externalData.list](./external-data/booking-v1-booking-externaldata-list.md) ||
|| `403` | `can not create deal` | У пользователя нет права создавать сделки или права на выбранную воронку ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-booking-get.md)
- [{#T}](./external-data/booking-v1-booking-externaldata-list.md)
- [{#T}](./external-data/booking-v1-booking-externaldata-set.md)
- [{#T}](../resource/booking-v1-resource-update.md)
