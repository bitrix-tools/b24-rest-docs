# Получить список шаблонов регулярных элементов v 3.0 crm.<тип>.recurring.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр элементов этого типа объекта CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.recurring.list` возвращает шаблоны регулярных элементов одного типа объекта с фильтром, сортировкой и постраничной навигацией. Тип объекта задает сегмент `<тип>` в имени метода.

В список попадают только шаблоны. Элементы, созданные по шаблонам, возвращает метод [crm.<тип>.list](../items/crm-entity-list-rest-v3.md).

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.recurring.list` ||
|| Счет | `crm.smartinvoice.recurring.list` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.recurring.list`, например `crm.smartprocess185.recurring.list` ||
|#

Методы есть только у смарт-процессов с настройкой `isRecurringEnabled: true`. Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.recurring.list`, а не `crm.smartInvoice.recurring.list`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть, например `["id","isActive","nextExecutionDate"]`. Доступны поля элемента и поля шаблона, описанные в разделе [Поля шаблона](./crm-entity-recurring-get-rest-v3.md#template-fields) метода `crm.<тип>.recurring.get`.

Если параметр не передан, метод возвращает все поля ||
|| **filter**
[`array`](../../../data-types.md) | Условия отбора в формате REST 3.0, например `[["isActive","=",true]]`. [Описание параметра](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "направление"}`, например `{"nextExecutionDate": "ASC"}`. Сортировать можно по тем же полям, что фильтровать.

Возможные значения направления:

- `ASC` — по возрастанию
- `DESC` — по убыванию ||
|| **pagination**
[`object`](../../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination) ||
|#

### Параметр filter {#filter}

Фильтровать можно только по полям из таблицы. Операторы и группы условий описаны в [обзоре REST 3.0](../../../rest-v3.md#filter). Во всех условиях `in` вместе можно передать не больше 1000 значений.

#|
|| **Поле**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор шаблона ||
|| **isActive**
[`boolean`](../../../data-types.md) | `true` — расписание работает, `false` — шаблон приостановлен ||
|| **nextExecutionDate**
[`date`](../../../data-types.md) | Дата, когда Битрикс24 создаст следующий элемент ||
|| **createdCount**
[`integer`](../../../data-types.md) | Сколько элементов создано по шаблону ||
|| **startDate**
[`date`](../../../data-types.md) | Дата начала повторов или опорная дата разового создания ||
|| **limitDate**
[`date`](../../../data-types.md) | Дата окончания повторов или рассчитанная дата разового создания ||
|| **repeatLimit**
[`integer`](../../../data-types.md) | Сколько элементов создать, если расписание ограничено количеством ||
|#

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество шаблонов на странице. Значения больше `100` уменьшаются до `100`. Ноль и отрицательное значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1` ||
|| **offset**
[`integer`](../../../data-types.md) | Количество шаблонов, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Поля элемента, например `title` или `opportunity`, в фильтре и сортировке не участвуют.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.recurring.list`

{% endnote %}

Примеры получают три последних приостановленных шаблона регулярных сделок. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["isActive","=",false]],"select":["id","isActive","nextExecutionDate","createdCount"],"order":{"id":"DESC"},"pagination":{"limit":3}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["isActive","=",false]],"select":["id","isActive","nextExecutionDate","createdCount"],"order":{"id":"DESC"},"pagination":{"limit":3},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringListResult = {
      items: {
        id: number
        isActive: boolean
        nextExecutionDate: string | null
        createdCount: number
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringListResult>({
        method: 'crm.deal.recurring.list',
        params: {
          filter: [
            ['isActive', '=', false],
          ],
          select: ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
          order: {
            id: 'DESC',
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
        items.forEach(item => console.info(item.id, item.createdCount))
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
      async function listRecurringTemplates() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.list',
            params: {
              filter: [
                ['isActive', '=', false],
              ],
              select: ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
              order: {
                id: 'DESC',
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
          items.forEach(item => console.info(item.id, item.createdCount))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listRecurringTemplates)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["isActive", "=", False],
                ],
                "select": ["id", "isActive", "nextExecutionDate", "createdCount"],
                "order": {
                    "id": "DESC",
                },
                "pagination": {
                    "limit": 3,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["createdCount"])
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
                'crm.deal.recurring.list',
                [
                    'filter' => [
                        ['isActive', '=', false],
                    ],
                    'select' => ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
                    'order' => [
                        'id' => 'DESC',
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
        'crm.deal.recurring.list',
        {
            filter: [
                ['isActive', '=', false],
            ],
            select: ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
            order: {
                id: 'DESC',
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
        'crm.deal.recurring.list',
        [
            'filter' => [
                ['isActive', '=', false],
            ],
            'select' => ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
            'order' => [
                'id' => 'DESC',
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.list", b24.Params{
    	"filter": []any{
    		[]any{"isActive", "=", false},
    	},
    	"select": []string{"id", "isActive", "nextExecutionDate", "createdCount"},
    	"order": b24.Params{
    		"id": "DESC",
    	},
    	"pagination": b24.Params{
    		"limit": 3,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID                int     `json:"id"`
    	IsActive          bool    `json:"isActive"`
    	NextExecutionDate *string `json:"nextExecutionDate"`
    	CreatedCount      int     `json:"createdCount"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.CreatedCount)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["isActive", "=", false]],
        "select": ["id", "isActive", "nextExecutionDate", "createdCount"],
        "order": {"id": "DESC"},
        "pagination": {"limit": 3}
    });
    let result: Value = client.call_json("crm.deal.recurring.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 10235,
                "isActive": false,
                "nextExecutionDate": null,
                "createdCount": 2
            },
            {
                "id": 10231,
                "isActive": false,
                "nextExecutionDate": null,
                "createdCount": 1
            },
            {
                "id": 7579,
                "isActive": false,
                "nextExecutionDate": null,
                "createdCount": 1
            }
        ]
    },
    "time": {
        "start": 1797332708.621594,
        "finish": 1797332708.808768,
        "duration": 0.18717408180236816,
        "processing": 0.08468389511108398,
        "date_start": "2026-12-15T14:05:08+03:00",
        "date_finish": "2026-12-15T14:05:08+03:00",
        "operating_reset_at": 1797333300,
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
[`object[]`](../../../data-types.md) | Шаблоны с полями из `select`. [Описание полей](./crm-entity-recurring-get-rest-v3.md#template-fields) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "В DTO `RecurringTemplateEntityTypeDealDto` в поле `title` требуется наличие атрибута `Filterable` для такого запроса",
                "field": "title"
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
|| `title` | В DTO `RecurringTemplateEntityTypeDealDto` в поле `title` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям из описания параметра `filter` ||
|| `title` | В DTO `RecurringTemplateEntityTypeDealDto` в поле `title` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по полям из описания параметра `order` ||
|#

#### Ошибка фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `Filter collection operand limit exceeded.` | Передайте в условиях `in` не больше 1000 значений вместе ||
|#

#### Ошибка постраничной навигации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте в `limit` положительное число ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.recurring.List` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.recurring.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-get-rest-v3.md)
- [{#T}](./crm-entity-recurring-add-rest-v3.md)
- [{#T}](../items/crm-entity-list-rest-v3.md)
