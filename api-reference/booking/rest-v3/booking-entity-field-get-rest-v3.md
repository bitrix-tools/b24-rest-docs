# Получить описание поля объекта онлайн-записи v 3.0 booking.<объект>.field.get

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

Метод `booking.<объект>.field.get` возвращает описание поля объекта онлайн-записи по имени. Имя метода зависит от объекта — выберите его по таблице ниже.

## Имя метода для объекта

#|
|| **Объект** | **Метод** | **Поля** ||
|| Бронирование | `booking.booking.field.get` | [Поля бронирования](./booking-booking-get-rest-v3.md#item) ||
|| Клиент бронирования | `booking.booking.client.field.get` | [Клиенты бронирования](./booking-booking-client-list-rest-v3.md) ||
|| Связанный объект бронирования | `booking.booking.externaldata.field.get` | [Связанные объекты бронирования](./booking-booking-externaldata-list-rest-v3.md) ||
|| Ресурс | `booking.resource.field.get` | [Поля ресурса](./booking-resource-get-rest-v3.md#item) ||
|| Интервал графика ресурса | `booking.resource.slots.field.get` | [Поля интервала](./booking-resource-slots-list-rest-v3.md#slot) ||
|| Исключение в графике ресурса | `booking.resource.dateslots.field.get` | [Поля исключения](./booking-resource-dateslots-list-rest-v3.md#dateslots) ||
|| Тип ресурса | `booking.resourcetype.field.get` | [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item) ||
|| Запись в листе ожидания | `booking.waitlist.field.get` | [Поля записи](./booking-waitlist-get-rest-v3.md#item) ||
|| Клиент записи в листе ожидания | `booking.waitlist.client.field.get` | [Клиенты записи](./booking-waitlist-client-list-rest-v3.md) ||
|| Связанный объект записи в листе ожидания | `booking.waitlist.externaldata.field.get` | [Связанные объекты записи](./booking-waitlist-externaldata-list-rest-v3.md) ||
|| Тип клиента | `booking.clienttype.field.get` | [Типы клиентов](./booking-clienttype-list-rest-v3.md) ||
|| Свободный интервал | `booking.availability.field.get` | [Поля интервала](./booking-availability-slots-rest-v3.md#slot) ||
|#

Имя метода пишется в нижнем регистре: `booking.resourcetype.field.get`, а не `booking.resourceType.field.get`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Имя поля, например `datePeriod`. Список имен возвращает метод [booking.<объект>.field.list](./booking-entity-field-list-rest-v3.md) ||
|| **select**
[`array`](../../data-types.md) | Список полей описания, которые нужно вернуть, например `["name", "type"]`. [Поля описания](./booking-entity-field-list-rest-v3.md#item).

По умолчанию метод возвращает все поля описания ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.booking.field.get`

{% endnote %}

Примеры получают описание поля `datePeriod` бронирования. Для другого объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"datePeriod"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"datePeriod","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.field.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        name: string
        type: string
        title: string
        description: string
        validationRules: unknown[]
        requiredGroups: string[]
        filterable: boolean
        sortable: boolean
        editable: boolean
        editableGroups: unknown[]
        multiple: boolean
        elementType: string | null
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.field.get',
        params: {
          name: 'datePeriod',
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
      async function callBookingFieldGet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.field.get',
            params: {
              name: 'datePeriod',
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

      document.addEventListener('DOMContentLoaded', callBookingFieldGet)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.field.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "name": "datePeriod",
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
                'booking.booking.field.get',
                [
                    'name' => 'datePeriod',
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
        'booking.booking.field.get',
        {
            name: 'datePeriod',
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
        'booking.booking.field.get',
        [
            'name' => 'datePeriod',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.field.get", b24.Params{
    	"name": "datePeriod",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.booking.field.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	Name            string            `json:"name"`
    	Type            string            `json:"type"`
    	Title           string            `json:"title"`
    	Description     string            `json:"description"`
    	ValidationRules []json.RawMessage `json:"validationRules"`
    	RequiredGroups  []string          `json:"requiredGroups"`
    	Filterable      bool              `json:"filterable"`
    	Sortable        bool              `json:"sortable"`
    	Editable        bool              `json:"editable"`
    	EditableGroups  []json.RawMessage `json:"editableGroups"`
    	Multiple        bool              `json:"multiple"`
    	ElementType     json.RawMessage   `json:"elementType"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "name": "datePeriod",
            "type": "object",
            "title": "datePeriod",
            "description": "from/to: ISO 8601 moments; timeZoneFrom/timeZoneTo: matching IANA timezone names.",
            "validationRules": [],
            "requiredGroups": [
                "add",
                "createFromWaitList"
            ],
            "filterable": false,
            "sortable": false,
            "editable": true,
            "editableGroups": [],
            "multiple": false,
            "elementType": null
        }
    },
    "time": {
        "start": 1797328622.701796,
        "finish": 1797328622.719371,
        "duration": 0.01757502555847168,
        "processing": 0.0021250247955322266,
        "date_start": "2026-12-15T12:57:02+03:00",
        "date_finish": "2026-12-15T12:57:02+03:00",
        "operating_reset_at": 1797329220,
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
[`object`](../../data-types.md) | Описание поля с полями из `select`. [Поля описания](./booking-entity-field-list-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **404**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION",
        "message": "Поле `foo` не найдено"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `name` | Обязательное поле `name` не указано | Передайте `name` ||
|#

#### Поле не найдено {#field-not-found}

Код ошибки: `BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Поле `foo` не найдено | Проверьте имя методом [booking.<объект>.field.list](./booking-entity-field-list-rest-v3.md) ||
|#

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `DtoFieldDto` | Проверьте имена в `select` по [таблице полей описания](./booking-entity-field-list-rest-v3.md#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.booking.field.Get` не найден | Напишите имя метода в нижнем регистре: `booking.booking.field.get` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-entity-field-list-rest-v3.md)
