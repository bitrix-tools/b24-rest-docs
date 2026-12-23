# Получить список нумераторов v 3.0 crm.document.template.numerator.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.document.template.numerator.list` возвращает нумераторы шаблонов документов с фильтром, сортировкой и постраничной навигацией. В список попадают все нумераторы документов CRM, в том числе созданные в интерфейсе.

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть, например `["id","name","template"]`. Доступные поля описаны в разделе [Поля нумератора](./crm-document-template-numerator-get-rest-v3.md#item) метода [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md).

Если параметр не передан, метод возвращает только `id` ||
|| **filter**
[`array`](../../../data-types.md) | Условия отбора в формате REST 3.0, например `[["template","=","{NUMBER}"]]`. [Описание параметра](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "направление"}`, например `{"id": "DESC"}`. Сортировать можно по тем же полям, что фильтровать.

Возможные значения направления:

- `ASC` — по возрастанию
- `DESC` — по убыванию ||
|| **pagination**
[`object`](../../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination) ||
|#

### Параметр filter {#filter}

Фильтровать можно только по полям из таблицы. Операторы и группы условий описаны в [обзоре REST 3.0](../../../rest-v3.md#filter). Оператора `like` нет: название ищется только целиком.

#|
|| **Поле**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор нумератора ||
|| **name**
[`string`](../../../data-types.md) | Название нумератора ||
|| **template**
[`string`](../../../data-types.md) | Шаблон номера с метками, например `{NUMBER}` ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Дата и время создания ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Дата и время последнего изменения ||
|| **createdById**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который создал нумератор ||
|| **updatedById**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который последним изменил нумератор ||
|#

Поля `settings`, `createdBy` и `updatedBy` в фильтре недоступны.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество нумераторов на странице. Ноль и отрицательное значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1` ||
|| **offset**
[`integer`](../../../data-types.md) | Количество нумераторов, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Ответ не содержит общего количества нумераторов. Посчитать их можно методом [crm.document.template.numerator.aggregate](./crm-document-template-numerator-aggregate-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.document.template.numerator.list`

{% endnote %}

Примеры получают первые три нумератора с шаблоном `{NUMBER}`, отсортированные по `id`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["template","=","{NUMBER}"]],"select":["id","name","template"],"order":{"id":"ASC"},"pagination":{"limit":3}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["template","=","{NUMBER}"]],"select":["id","name","template"],"order":{"id":"ASC"},"pagination":{"limit":3},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorListResult = {
      items: {
        id: number
        name: string
        template: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorListResult>({
        method: 'crm.document.template.numerator.list',
        params: {
          filter: [
            ['template', '=', '{NUMBER}'],
          ],
          select: ['id', 'name', 'template'],
          order: {
            id: 'ASC',
          },
          pagination: {
            limit: 3,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.name, item.template))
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
      async function listNumerators() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.list',
            params: {
              filter: [
                ['template', '=', '{NUMBER}'],
              ],
              select: ['id', 'name', 'template'],
              order: {
                id: 'ASC',
              },
              pagination: {
                limit: 3,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.name, item.template))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listNumerators)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["template", "=", "{NUMBER}"],
                ],
                "select": ["id", "name", "template"],
                "order": {
                    "id": "ASC",
                },
                "pagination": {
                    "limit": 3,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["name"], item["template"])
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
                'crm.document.template.numerator.list',
                [
                    'filter' => [
                        ['template', '=', '{NUMBER}'],
                    ],
                    'select' => ['id', 'name', 'template'],
                    'order' => [
                        'id' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 3,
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
        'crm.document.template.numerator.list',
        {
            filter: [
                ['template', '=', '{NUMBER}'],
            ],
            select: ['id', 'name', 'template'],
            order: {
                id: 'ASC',
            },
            pagination: {
                limit: 3,
            },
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
        'crm.document.template.numerator.list',
        [
            'filter' => [
                ['template', '=', '{NUMBER}'],
            ],
            'select' => ['id', 'name', 'template'],
            'order' => [
                'id' => 'ASC',
            ],
            'pagination' => [
                'limit' => 3,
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
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.list", b24.Params{
    	"filter": []any{
    		[]string{"template", "=", "{NUMBER}"},
    	},
    	"select": []string{"id", "name", "template"},
    	"order": b24.Params{
    		"id": "ASC",
    	},
    	"pagination": b24.Params{
    		"limit": 3,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID       int    `json:"id"`
    	Name     string `json:"name"`
    	Template string `json:"template"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name, it.Template)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["template", "=", "{NUMBER}"]],
        "select": ["id", "name", "template"],
        "order": {"id": "ASC"},
        "pagination": {"limit": 3}
    });
    let result: Value = client.call_json("crm.document.template.numerator.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 3,
                "name": "Акт (Россия)",
                "template": "{NUMBER}"
            },
            {
                "id": 5,
                "name": "Универсальный передаточный документ (Россия)",
                "template": "{NUMBER}"
            },
            {
                "id": 11,
                "name": "Счет-фактура (Россия)",
                "template": "{NUMBER}"
            }
        ]
    },
    "time": {
        "start": 1797332421.126717,
        "finish": 1797332421.183925,
        "duration": 0.05720782279968262,
        "processing": 0.019570112228393555,
        "date_start": "2026-12-15T14:00:21+03:00",
        "date_finish": "2026-12-15T14:00:21+03:00",
        "operating_reset_at": 1797332880,
        "operating": 0.1501309871673584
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
[`object[]`](../../../data-types.md) | Нумераторы с полями из `select`. [Описание полей](./crm-document-template-numerator-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION",
        "message": "Неизвестный оператор фильтра `like`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `settings` | В DTO `NumeratorDto` в поле `settings` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте и сортируйте только по полям из описания параметра `filter` ||
|#

#### Неизвестный оператор фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестный оператор фильтра `like` | Используйте операторы REST 3.0, например `=`, `in`. Операторов `like` и `%` нет ||
|#

#### Ошибка постраничной навигации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте в `limit` положительное число ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `NumeratorDto` | Проверьте имена полей в `select`, `filter` и `order` по разделу [Поля нумератора](./crm-document-template-numerator-get-rest-v3.md#item) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Выполните метод от имени пользователя с правом на изменение шаблонов генератора документов ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.document.template.numerator.List` не найден | Напишите имя метода в нижнем регистре: `crm.document.template.numerator.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
- [{#T}](./crm-document-template-numerator-aggregate-rest-v3.md)
- [{#T}](./crm-document-template-numerator-add-rest-v3.md)
