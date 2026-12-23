# Получить список записей стоп-листа CRM v 3.0 crm.blacklist.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр стоп-листа. Права описаны в [обзоре методов](./index.md#permissions)

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.blacklist.list` возвращает телефоны и адреса электронной почты из стоп-листа CRM. Записи можно отобрать по типу, по части телефона, адреса или комментария и по дате добавления.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Поля записи, которые нужно вернуть, например `["id", "value"]`. [Поля записи](#item).

Если параметр не передан, метод возвращает все поля ||
|| **filter**
[`array`](../../../data-types.md) | Условия отбора в формате `[["поле", "оператор", "значение"]]`. Условия объединяются через И. [Описание параметра](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "ASC"}` или `{"поле": "DESC"}`. Сортировать можно по `id` и `createdTime`.

Если параметр не передан, порядок записей не гарантирован ||
|| **pagination**
[`object`](../../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination)

Если параметр не передан, метод возвращает первые 50 записей ||
|#

### Параметр filter {#filter}

#|
|| **Поле** | **Операторы** | **Пример** ||
|| `type` | `=`, `in` | `["type", "=", "PHONE"]`, `["type", "in", ["PHONE", "EMAIL"]]` ||
|| `value` | `like` | `["value", "like", "%partner-shop.ru%"]` ||
|| `comment` | `like` | `["comment", "like", "%не присылать%"]` ||
|| `createdTime` | `>`, `>=`, `<`, `<=`, `between` | `["createdTime", ">=", "2026-12-01T00:00:00+03:00"]` ||
|#

Правила фильтра:

- `like` ищет часть значения: текст передается между знаками `%`, например `%partner-shop%`. Знаки `%` и `_` внутри текста экранируйте обратной косой чертой
- по каждому из полей `type`, `value` и `comment` можно передать одно условие
- дату передавайте в формате `ГГГГ-ММ-ДДTчч:мм:сс+чч:мм`
- отрицание и логика ИЛИ не поддерживаются
- фильтровать по `id` нельзя

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество записей на странице. При значении больше `100` метод вернет не больше 100 записей. Ноль и отрицательное значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1`. Смещение вычисляется как `(page - 1) × limit` ||
|| **offset**
[`integer`](../../../data-types.md) | Количество записей, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Ответ не содержит общего количества записей. Если на странице вернулось меньше записей, чем указано в `limit`, это последняя страница.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.blacklist.list`

{% endnote %}

Примеры получают адреса электронной почты домена `partner-shop.ru`, новые записи первыми.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","type","value","comment","createdTime"],"filter":[["type","=","EMAIL"],["value","like","%partner-shop.ru%"]],"order":{"id":"DESC"},"pagination":{"limit":50}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.blacklist.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","type","value","comment","createdTime"],"filter":[["type","=","EMAIL"],["value","like","%partner-shop.ru%"]],"order":{"id":"DESC"},"pagination":{"limit":50},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.blacklist.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type BlacklistEntry = {
      id: number
      type: 'PHONE' | 'EMAIL'
      value: string
      comment: string | null
      createdTime: string
    }

    type BlacklistListResult = {
      items: BlacklistEntry[]
    }

    try {
      const response = await $b24.actions.v3.call.make<BlacklistListResult>({
        method: 'crm.blacklist.list',
        params: {
          select: ['id', 'type', 'value', 'comment', 'createdTime'],
          filter: [
            ['type', '=', 'EMAIL'],
            ['value', 'like', '%partner-shop.ru%'],
          ],
          order: {
            id: 'DESC',
          },
          pagination: {
            limit: 50,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((entry) => console.info(entry.id, entry.type, entry.value))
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
      async function listEntries() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.blacklist.list',
            params: {
              select: ['id', 'type', 'value', 'comment', 'createdTime'],
              filter: [
                ['type', '=', 'EMAIL'],
                ['value', 'like', '%partner-shop.ru%'],
              ],
              order: {
                id: 'DESC',
              },
              pagination: {
                limit: 50,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((entry) => console.info(entry.id, entry.type, entry.value))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listEntries)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.blacklist.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "type", "value", "comment", "createdTime"],
                "filter": [
                    ["type", "=", "EMAIL"],
                    ["value", "like", "%partner-shop.ru%"],
                ],
                "order": {
                    "id": "DESC",
                },
                "pagination": {
                    "limit": 50,
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        for entry in result["items"]:
            print(entry["id"], entry["type"], entry["value"])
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
                'crm.blacklist.list',
                [
                    'select' => ['id', 'type', 'value', 'comment', 'createdTime'],
                    'filter' => [
                        ['type', '=', 'EMAIL'],
                        ['value', 'like', '%partner-shop.ru%'],
                    ],
                    'order' => [
                        'id' => 'DESC',
                    ],
                    'pagination' => [
                        'limit' => 50,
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
        'crm.blacklist.list',
        {
            select: ['id', 'type', 'value', 'comment', 'createdTime'],
            filter: [
                ['type', '=', 'EMAIL'],
                ['value', 'like', '%partner-shop.ru%'],
            ],
            order: {
                id: 'DESC',
            },
            pagination: {
                limit: 50,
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
        'crm.blacklist.list',
        [
            'select' => ['id', 'type', 'value', 'comment', 'createdTime'],
            'filter' => [
                ['type', '=', 'EMAIL'],
                ['value', 'like', '%partner-shop.ru%'],
            ],
            'order' => [
                'id' => 'DESC',
            ],
            'pagination' => [
                'limit' => 50,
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
    res, err := client.Core().Call(ctx, "crm.blacklist.list", b24.Params{
    	"select": []string{"id", "type", "value", "comment", "createdTime"},
    	"filter": []any{
    		[]any{"type", "=", "EMAIL"},
    		[]any{"value", "like", "%partner-shop.ru%"},
    	},
    	"order": b24.Params{
    		"id": "DESC",
    	},
    	"pagination": b24.Params{
    		"limit": 50,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.blacklist.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		ID          int     `json:"id"`
    		Type        string  `json:"type"`
    		Value       string  `json:"value"`
    		Comment     *string `json:"comment"`
    		CreatedTime string  `json:"createdTime"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, e := range out.Items {
    	fmt.Println(e.ID, e.Type, e.Value)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": ["id", "type", "value", "comment", "createdTime"],
        "filter": [
            ["type", "=", "EMAIL"],
            ["value", "like", "%partner-shop.ru%"]
        ],
        "order": {"id": "DESC"},
        "pagination": {"limit": 50}
    });
    let result: Value = client.call_json("crm.blacklist.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 29,
                "type": "EMAIL",
                "value": "sales@partner-shop.ru",
                "comment": null,
                "createdTime": "2026-12-17T14:36:06+03:00"
            },
            {
                "id": 27,
                "type": "EMAIL",
                "value": "news@partner-shop.ru",
                "comment": "Клиент попросил не присылать письма",
                "createdTime": "2026-12-17T14:36:06+03:00"
            }
        ]
    },
    "time": {
        "start": 1797507375.720324,
        "finish": 1797507375.737828,
        "duration": 0.017503976821899414,
        "processing": 0.0031800270080566406,
        "date_start": "2026-12-17T14:36:15+03:00",
        "date_finish": "2026-12-17T14:36:15+03:00",
        "operating_reset_at": 1797507960,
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
[`object[]`](../../../data-types.md) | Массив записей стоп-листа. [Поля записи](#item). Если записей нет, массив пустой ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля записи {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор записи ||
|| **type**
[`string`](../../../data-types.md) | Тип значения: `PHONE` — телефон, `EMAIL` — адрес электронной почты ||
|| **value**
[`string`](../../../data-types.md) | Телефон или адрес в едином виде: адрес в нижнем регистре, телефон в международном формате ||
|| **comment**
[`string`](../../../data-types.md) | Комментарий. Если комментария нет — `null` ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Дата и время добавления записи ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Не удается распознать выражение фильтра `Specify one like \"%text%\" filter for \"value\".`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `Specify one like "%text%" filter for "value".` | Для `value` и `comment` используйте оператор `like` и текст между знаками `%`. Передайте не больше одного условия на поле ||
|| `-` | Не удается распознать выражение фильтра `The "value" filter takes like "%text%" with no unescaped % or _ inside the text.` | Экранируйте `%` и `_` внутри текста обратной косой чертой ||
|| `-` | Не удается распознать выражение фильтра `Specify the "type" filter only once.` | Передайте одно условие по `type`. Чтобы отобрать оба типа, используйте `in` ||
|| `-` | Не удается распознать выражение фильтра `Use = or in with one or two distinct stop list types (PHONE, EMAIL).` | Для `type` используйте `=` или `in` со значениями `PHONE` и `EMAIL` ||
|| `-` | Не удается распознать выражение фильтра `Use >, >=, <, <= or between with DATE_ATOM values for "createdTime".` | Передайте дату в формате `ГГГГ-ММ-ДДTчч:мм:сс+чч:мм` и один из операторов `>`, `>=`, `<`, `<=`, `between` ||
|| `-` | Не удается распознать выражение фильтра `Only AND filters without negation are supported.` | Уберите из фильтра логику ИЛИ и отрицание ||
|| `-` | Не удается распознать выражение фильтра `This field is not filterable.` | Фильтруйте только по `type`, `value`, `comment` и `createdTime` ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `order` | Use id or createdTime ordered ASC or DESC. | Сортируйте по `id` или `createdTime` с направлением `ASC` или `DESC` ||
|| `id` | В DTO `BlacklistEntryDto` в поле `id` требуется наличие атрибута `Filterable` для такого запроса | Уберите `id` из фильтра ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `BlacklistEntryDto` | Проверьте имена в `select` по [таблице полей записи](#item) ||
|#

#### Ошибка формата select

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение select `1` | Передайте в `select` массив имен полей строками, например `["id","value"]` ||
|#

#### Ошибка постраничной навигации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте в `limit` положительное число, в `offset` — неотрицательное ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на просмотр стоп-листа. Выполните метод от имени пользователя с этим правом ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.Blacklist.list` не найден | Напишите имя метода в нижнем регистре: `crm.blacklist.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-blacklist-add-rest-v3.md)
- [{#T}](./crm-blacklist-delete-rest-v3.md)
- [{#T}](./crm-blacklist-exclude-entity-rest-v3.md)
- [{#T}](./crm-blacklist-field-list-rest-v3.md)
- [{#T}](./crm-blacklist-field-get-rest-v3.md)
