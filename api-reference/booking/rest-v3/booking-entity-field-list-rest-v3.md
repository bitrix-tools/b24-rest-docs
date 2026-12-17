# Получить список полей объекта онлайн-записи v 3.0 booking.<объект>.field.list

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

Метод `booking.<объект>.field.list` возвращает список доступных полей объекта онлайн-записи с их признаками: можно ли передать поле при создании и изменении, фильтровать и сортировать по нему. Имя метода зависит от объекта — выберите его по таблице ниже.

## Имя метода для объекта

#|
|| **Объект** | **Метод** | **Поля** ||
|| Бронирование | `booking.booking.field.list` | [Поля бронирования](./booking-booking-get-rest-v3.md#item) ||
|| Клиент бронирования | `booking.booking.client.field.list` | [Клиенты бронирования](./booking-booking-client-list-rest-v3.md) ||
|| Связанный объект бронирования | `booking.booking.externaldata.field.list` | [Связанные объекты бронирования](./booking-booking-externaldata-list-rest-v3.md) ||
|| Ресурс | `booking.resource.field.list` | [Поля ресурса](./booking-resource-get-rest-v3.md#item) ||
|| Интервал графика ресурса | `booking.resource.slots.field.list` | [Поля интервала](./booking-resource-slots-list-rest-v3.md#slot) ||
|| Исключение в графике ресурса | `booking.resource.dateslots.field.list` | [Поля исключения](./booking-resource-dateslots-list-rest-v3.md#dateslots) ||
|| Тип ресурса | `booking.resourcetype.field.list` | [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item) ||
|| Запись в листе ожидания | `booking.waitlist.field.list` | [Поля записи](./booking-waitlist-get-rest-v3.md#item) ||
|| Клиент записи в листе ожидания | `booking.waitlist.client.field.list` | [Клиенты записи](./booking-waitlist-client-list-rest-v3.md) ||
|| Связанный объект записи в листе ожидания | `booking.waitlist.externaldata.field.list` | [Связанные объекты записи](./booking-waitlist-externaldata-list-rest-v3.md) ||
|| Тип клиента | `booking.clienttype.field.list` | [Типы клиентов](./booking-clienttype-list-rest-v3.md) ||
|| Свободный интервал | `booking.availability.field.list` | [Поля интервала](./booking-availability-slots-rest-v3.md#slot) ||
|#

Имя метода пишется в нижнем регистре: `booking.resourcetype.field.list`, а не `booking.resourceType.field.list`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Список полей описания, которые нужно вернуть, например `["name", "type", "editable"]`. [Поля описания](#item).

По умолчанию метод возвращает все поля описания ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.waitlist.field.list`

{% endnote %}

Примеры получают имена, типы и признак редактирования полей записи в листе ожидания. Для другого объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","editable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","editable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.field.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      items: Array<{
        name: string
        type: string
        editable: boolean
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.waitlist.field.list',
        params: {
          select: ['name', 'type', 'editable'],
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
      async function callWaitlistFieldList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.waitlist.field.list',
            params: {
              select: ['name', 'type', 'editable'],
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

      document.addEventListener('DOMContentLoaded', callWaitlistFieldList)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.waitlist.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "editable"],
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
                'booking.waitlist.field.list',
                [
                    'select' => ['name', 'type', 'editable'],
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
        'booking.waitlist.field.list',
        {
            select: ['name', 'type', 'editable'],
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
        'booking.waitlist.field.list',
        [
            'select' => ['name', 'type', 'editable'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.waitlist.field.list", b24.Params{
    	"select": []string{"name", "type", "editable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.waitlist.field.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	Name     string `json:"name"`
    	Type     string `json:"type"`
    	Editable bool   `json:"editable"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Printf("%+v\n", it)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "id",
                "type": "int",
                "editable": false
            },
            {
                "name": "note",
                "type": "string",
                "editable": true
            }
        ]
    },
    "time": {
        "start": 1797328624.193166,
        "finish": 1797328624.210811,
        "duration": 0.017644882202148438,
        "processing": 0.0017609596252441406,
        "date_start": "2026-12-15T12:57:04+03:00",
        "date_finish": "2026-12-15T12:57:04+03:00",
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
|| **result.items**
[`array`](../../data-types.md) | Описания полей с полями из `select`. [Поля описания](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля описания {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../data-types.md) | Имя поля ||
|| **type**
[`string`](../../data-types.md) | Тип данных, например `int`, `string`, `bool`, `array`, `object` ||
|| **title**
[`string`](../../data-types.md) | Заголовок поля ||
|| **description**
[`string`](../../data-types.md) | Описание поля. `null`, если описания нет ||
|| **validationRules**
[`array`](../../data-types.md) | Правила проверки значения ||
|| **requiredGroups**
[`array`](../../data-types.md) | Операции, в которых поле обязательно, например `add`. `null`, если поле необязательное ||
|| **filterable**
[`boolean`](../../data-types.md) | Можно ли фильтровать по полю ||
|| **sortable**
[`boolean`](../../data-types.md) | Можно ли сортировать по полю ||
|| **editable**
[`boolean`](../../data-types.md) | Можно ли передать поле при создании или изменении ||
|| **editableGroups**
[`array`](../../data-types.md) | Операции, в которых поле можно передать, например `["add", "update"]` ||
|| **multiple**
[`boolean`](../../data-types.md) | Множественное ли поле ||
|| **elementType**
[`string`](../../data-types.md) | Тип элемента составного поля. `null` для простых полей ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Неизвестное поле `foo` для сущности `DtoFieldDto`"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `DtoFieldDto` | Проверьте имена в `select` по [таблице полей описания](#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.waitlist.field.List` не найден | Напишите имя метода в нижнем регистре: `booking.waitlist.field.list` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-entity-field-get-rest-v3.md)
