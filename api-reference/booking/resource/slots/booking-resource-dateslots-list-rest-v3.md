# Получить исключения в графике ресурса v 3.0 booking.resource.dateslots.list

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

Метод `booking.resource.dateslots.list` возвращает исключения в графике ресурса за период: даты, когда ресурс работает не по недельному графику или не работает.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Идентификатор ресурса.

Идентификаторы ресурсов можно получить методом [booking.resource.list](../booking-resource-list-rest-v3.md) ||
|| **dateFrom***
[`string`](../../../data-types.md) | Начало периода в формате `Y-m-d`, например `2027-01-01` ||
|| **dateTo***
[`string`](../../../data-types.md) | Конец периода в формате `Y-m-d`. Период включает обе даты и не длиннее 62 календарных дней ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть, например `["date"]`. [Поля исключения](#dateslots).

По умолчанию метод возвращает все поля ||
|#

Метод возвращает только даты с исключениями. Даты, на которые действует недельный график, в ответ не попадают.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resource.dateslots.list`

{% endnote %}

Примеры получают исключения ресурса `99` за январь 2027 года.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dateFrom":"2027-01-01","dateTo":"2027-01-31"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.dateslots.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dateFrom":"2027-01-01","dateTo":"2027-01-31","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.dateslots.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      items: Array<{
        date: string
        slots: Array<{
          from: number
          to: number
        }>
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resource.dateslots.list',
        params: {
          resourceId: 99,
          dateFrom: '2027-01-01',
          dateTo: '2027-01-31',
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { items } = response.getData()!.result
        console.info(items)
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
      async function callResourceDateslotsList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.dateslots.list',
            params: {
              resourceId: 99,
              dateFrom: '2027-01-01',
              dateTo: '2027-01-31',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { items } = response.getData().result
          console.info(items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourceDateslotsList)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.dateslots.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "resourceId": 99,
                "dateFrom": "2027-01-01",
                "dateTo": "2027-01-31",
            },
            prefer_version=3,
        )
        print(response["result"]["items"])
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
                'booking.resource.dateslots.list',
                [
                    'resourceId' => 99,
                    'dateFrom' => '2027-01-01',
                    'dateTo' => '2027-01-31',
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
        'booking.resource.dateslots.list',
        {
            resourceId: 99,
            dateFrom: '2027-01-01',
            dateTo: '2027-01-31',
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
        'booking.resource.dateslots.list',
        [
            'resourceId' => 99,
            'dateFrom' => '2027-01-01',
            'dateTo' => '2027-01-31',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.resource.dateslots.list", b24.Params{
    	"resourceId": 99,
    	"dateFrom":   "2027-01-01",
    	"dateTo":     "2027-01-31",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.resource.dateslots.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	Date  string     `json:"date"`
    	Slots []struct {
    		From int `json:"from"`
    		To   int `json:"to"`
    	} `json:"slots"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Printf("%+v\n", it)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "resourceId": 99,
        "dateFrom": "2027-01-01",
        "dateTo": "2027-01-31"
    });
    let result: Value = client.call_json("booking.resource.dateslots.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "date": "2027-01-11",
                "slots": [
                    {
                        "from": 600,
                        "to": 720
                    }
                ]
            },
            {
                "date": "2027-01-12",
                "slots": []
            }
        ]
    },
    "time": {
        "start": 1797328465.327561,
        "finish": 1797328465.361004,
        "duration": 0.03344321250915527,
        "processing": 0.018146038055419922,
        "date_start": "2026-12-15T12:54:25+03:00",
        "date_finish": "2026-12-15T12:54:25+03:00",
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
|| **result.items**
[`array`](../../../data-types.md) | Исключения по датам. [Поля исключения](#dateslots) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля исключения {#dateslots}

#|
|| **Название**
`тип` | **Описание** ||
|| **date**
[`string`](../../../data-types.md) | Дата в формате `Y-m-d` ||
|| **slots**
[`array`](../../../data-types.md) | Рабочие интервалы на дату: `from` и `to` в минутах от начала суток. Пустой массив — дата нерабочая ||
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
                "message": "The period exceeds 62 calendar days.",
                "field": "dateTo"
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
|| `dateTo` | The period exceeds 62 calendar days. | Сократите период до 62 дней ||
|| `dateFrom` | An ordered calendar period in Y-m-d format is required. | Передайте даты в формате `Y-m-d`, `dateFrom` не позже `dateTo` ||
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
|| `-` | Метод `booking.resource.dateslots.List` не найден | Напишите имя метода в нижнем регистре: `booking.resource.dateslots.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resource-dateslots-set-rest-v3.md)
- [{#T}](./booking-resource-dateslots-unset-rest-v3.md)
- [{#T}](./booking-resource-slots-list-rest-v3.md)
- [{#T}](./index.md)
