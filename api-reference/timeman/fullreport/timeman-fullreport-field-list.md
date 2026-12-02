# Получить список полей рабочего отчета timeman.fullreport.field.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `timeman.fullreport.field.list` возвращает список доступных полей рабочего отчета.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Список полей описания, которые нужно вернуть в ответе.

Доступные поля:

- `name` — имя поля
- `type` — тип данных
- `title` — заголовок
- `description` — описание
- `validationRules` — правила валидации
- `requiredGroups` — группы обязательности
- `filterable` — признак доступности в фильтре
- `sortable` — признак доступности в сортировке
- `editable` — признак редактируемости
- `editableGroups` — группы операций, в которых поле редактируется
- `multiple` — признак множественного значения
- `elementType` — тип элемента для составных полей ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/timeman.fullreport.field.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","filterable","sortable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.fullreport.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","filterable","sortable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.fullreport.field.list
    ```

- JS (TS)

    Метода пока нет в списке методов REST 3.0, который знает `$b24.actions.v3.call.make` в `@bitrix24/b24jssdk` 1.x: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldItem = {
      name: string
      type: string
      title: string
      filterable: boolean
      sortable: boolean
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FullReportFieldListResult = {
      items: FieldItem[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FullReportFieldListResult>(
        'timeman.fullreport.field.list',
        {
          select: [
            'name',
            'type',
            'title',
            'filterable',
            'sortable',
          ],
        },
        Text.getUuidRfc4122()
      )

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Fields:', result.items)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    Метода пока нет в списке методов REST 3.0, который знает `$b24.actions.v3.call.make` в `@bitrix24/b24jssdk` 1.x. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchFullReportFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'timeman.fullreport.field.list',
            {
              select: [
                'name',
                'type',
                'title',
                'filterable',
                'sortable',
              ],
            },
            B24Js.Text.getUuidRfc4122()
          )

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Fields:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFullReportFields)
    </script>
    ```

- Python

    Метода пока нет в списке методов REST 3.0, который знает `b24pysdk`, и готовой обертки для него нет. Добавьте метод в список `Config().api_v3_methods` и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "timeman.fullreport.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "title", "filterable", "sortable"],
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["name"], item["type"], item["filterable"], item["sortable"])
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'timeman.fullreport.field.list',
                [
                    'select' => [
                        'name',
                        'type',
                        'title',
                        'filterable',
                        'sortable',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'timeman.fullreport.field.list',
        {
            select: [
                'name',
                'type',
                'title',
                'filterable',
                'sortable',
            ],
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'timeman.fullreport.field.list',
        [
            'select' => [
                'name',
                'type',
                'title',
                'filterable',
                'sortable',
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
    res, err := client.Core().Call(ctx, "timeman.fullreport.field.list", b24.Params{
    	"select": []string{"name", "type", "title", "filterable", "sortable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.fullreport.field.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	Name       string `json:"name"`
    	Type       string `json:"type"`
    	Title      string `json:"title"`
    	Filterable bool   `json:"filterable"`
    	Sortable   bool   `json:"sortable"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Name)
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
                "title": "ID отчета",
                "filterable": false,
                "sortable": true
            },
            {
                "name": "userId",
                "type": "int",
                "title": "ID сотрудника",
                "filterable": true,
                "sortable": false
            },
            {
                "name": "periodType",
                "type": "string",
                "title": "Тип периода",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "dateFrom",
                "type": "object",
                "title": "Начало периода",
                "filterable": true,
                "sortable": true
            },
            {
                "name": "dateTo",
                "type": "object",
                "title": "Конец периода",
                "filterable": true,
                "sortable": true
            },
            {
                "name": "text",
                "type": "string",
                "title": "Текст отчета",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "textPlain",
                "type": "string",
                "title": "Текст отчета без форматирования",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "generatedText",
                "type": "string",
                "title": "Сгенерированный текст",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "generatedBy",
                "type": "string",
                "title": "Источник сгенерированного текста",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "plans",
                "type": "string",
                "title": "Планы",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "assessment",
                "type": "object",
                "title": "Состояние проверки",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "assessedBy",
                "type": "int",
                "title": "ID проверяющего",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "assessedAt",
                "type": "object",
                "title": "Дата проверки",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "comments",
                "type": "object",
                "title": "Комментарии",
                "filterable": false,
                "sortable": false
            }
        ]
    },
    "time": {
        "start": 1796219182,
        "finish": 1796219182.488639,
        "duration": 0.48863911628723145,
        "processing": 0,
        "date_start": "2026-12-02T16:46:22+03:00",
        "date_finish": "2026-12-02T16:46:22+03:00",
        "operating_reset_at": 1796219760,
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
|| **items**
[`array`](../../data-types.md) | Массив объектов с [описанием полей](#field). Структура ответа зависит от `select` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект описания поля {#field}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../data-types.md) | Имя поля, например `dateFrom` ||
|| **type**
[`string`](../../data-types.md) | Тип данных: `int`, `string` или `object`. У `dateFrom`, `dateTo`, `assessedAt`, `assessment` и `comments` — `object`, а в ответе [timeman.fullreport.list](./timeman-fullreport-list.md) даты и `assessment` приходят строкой ||
|| **title**
[`string`](../../data-types.md) | Название поля на языке Битрикс24, например `Начало периода` ||
|| **description**
[`string`](../../data-types.md) | Описание поля: назначение, формат значения и условия фильтра ||
|| **validationRules**
[`array`](../../data-types.md) | Правила валидации значения. У полей отчета всегда пустой массив ||
|| **requiredGroups**
[`array`](../../data-types.md) | Группы обязательности. У полей отчета всегда `null` ||
|| **filterable**
[`boolean`](../../data-types.md) | Можно ли фильтровать по полю в методе [timeman.fullreport.list](./timeman-fullreport-list.md). Фильтруются `userId`, `dateFrom` и `dateTo` ||
|| **sortable**
[`boolean`](../../data-types.md) | Можно ли сортировать по полю. Сортируются `id`, `dateFrom` и `dateTo` ||
|| **editable**
[`boolean`](../../data-types.md) | Можно ли изменить значение поля. У полей отчета всегда `false` ||
|| **editableGroups**
[`array`](../../data-types.md) | Группы операций, в которых поле редактируется. У полей отчета всегда `null` ||
|| **multiple**
[`boolean`](../../data-types.md) | Может ли поле содержать несколько значений. `true` только у `comments` ||
|| **elementType**
[`string`](../../data-types.md) | Тип элемента для составных полей. У `comments` — `object`, у остальных `null` ||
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

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope. | Добавьте вебхуку или приложению scope `timeman` ||
|#

#### Ошибки в параметре select

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `foo` для сущности `DtoFieldDto` | Передайте только поля из списка: `name`, `type`, `title`, `description`, `validationRules`, `requiredGroups`, `filterable`, `sortable`, `editable`, `editableGroups`, `multiple`, `elementType` ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `["name"]` | Передайте `select` как массив строк, например `["name","type"]` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./timeman-fullreport-field-get.md)
- [{#T}](./timeman-fullreport-list.md)
- [{#T}](./index.md)
