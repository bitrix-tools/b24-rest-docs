# Создать сделку по бронированию v 3.0 booking.booking.createdeal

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

Метод `booking.booking.createdeal` создает сделку CRM по бронированию и связывает их. Если бронирование уже связано со сделкой, метод отвечает ошибкой [BOOKING_1062](#deal-linked).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **bookingId***
[`integer`](../../data-types.md) | Идентификатор бронирования.

Идентификаторы бронирований можно получить методом [booking.booking.list](./booking-booking-list-rest-v3.md) ||
|| **categoryId**
[`integer`](../../data-types.md) | Идентификатор воронки сделок. `0` — общая воронка. Список воронок можно получить методом [crm.category.list](../../crm/universal/category/crm-category-list.md) с `entityTypeId = 2` ||
|#

Связь бронирования со сделкой можно проверить методом [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md): у связанного бронирования есть объект `crm` / `DEAL`. Чтобы создать новую сделку вместо прежней, сначала уберите связь методом [booking.booking.externaldata.unset](./external-data/booking-booking-externaldata-unset-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.booking.createdeal`

{% endnote %}

Примеры создают сделку в общей воронке по бронированию `105`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":105,"categoryId":0}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.createdeal
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":105,"categoryId":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.createdeal
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.createdeal',
        params: {
          bookingId: 105,
          categoryId: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result.id)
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
      async function callBookingCreatedeal() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.createdeal',
            params: {
              bookingId: 105,
              categoryId: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callBookingCreatedeal)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.createdeal"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "bookingId": 105,
                "categoryId": 0,
            },
            prefer_version=3,
        )
        print(response["result"]["id"])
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
                'booking.booking.createdeal',
                [
                    'bookingId' => 105,
                    'categoryId' => 0,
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
        'booking.booking.createdeal',
        {
            bookingId: 105,
            categoryId: 0,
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
        'booking.booking.createdeal',
        [
            'bookingId' => 105,
            'categoryId' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.createdeal", b24.Params{
    	"bookingId":  105,
    	"categoryId": 0,
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.createdeal: %w", err)
    }

    var out struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(out.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"bookingId": 105, "categoryId": 0});
    let result: Value = client.call_json("booking.booking.createdeal", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 10215
    },
    "time": {
        "start": 1797328569.712007,
        "finish": 1797328570.170591,
        "duration": 0.4585840702056885,
        "processing": 0.44414281845092773,
        "date_start": "2026-12-15T12:56:09+03:00",
        "date_finish": "2026-12-15T12:56:10+03:00",
        "operating_reset_at": 1797329160,
        "operating": 0.4437861442565918
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.id**
[`integer`](../../data-types.md) | Идентификатор созданной сделки ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BOOKING_1062",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Booking operation failed.",
                "field": 1062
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
|| `bookingId` | Обязательное поле `bookingId` не указано | Передайте `bookingId` ||
|#

#### Сделка уже связана {#deal-linked}

Код ошибки: `BOOKING_1062`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `1062` | Booking operation failed. | Бронирование уже связано со сделкой. Проверьте связь методом [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md) ||
|#

#### Воронка не найдена

Код ошибки: `BOOKING_CATEGORY_NOT_FOUND`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `CATEGORY_NOT_FOUND` | Booking operation failed. | Воронки с таким `categoryId` нет. Проверьте идентификатор методом [crm.category.list](../../crm/universal/category/crm-category-list.md) ||
|#

#### Бронирование не найдено {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Бронирования с таким `id` нет или оно удалено. Проверьте идентификатор методом [booking.booking.list](./booking-booking-list-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.booking.Createdeal` не найден | Напишите имя метода в нижнем регистре: `booking.booking.createdeal` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./external-data/booking-booking-externaldata-list-rest-v3.md)
- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./index.md)
