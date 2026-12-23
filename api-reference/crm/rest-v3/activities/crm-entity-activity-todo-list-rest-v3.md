# Получить список дел To-do элемента v 3.0 crm.<тип>.activity.todo.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр элемента CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.todo.list` возвращает дела To-do одного элемента CRM. Тип объекта задает сегмент `<тип>` в имени метода, элемент — условие по `ownerId` в фильтре.

В список попадают только дела To-do: дела других видов метод пропускает, и они не занимают место на странице. Все дела элемента возвращает метод [crm.<тип>.activity.list](./crm-entity-activity-list-rest-v3.md).

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.todo.list` ||
|| Лид | `crm.lead.activity.todo.list` ||
|| Контакт | `crm.contact.activity.todo.list` ||
|| Компания | `crm.company.activity.todo.list` ||
|| Контакт поставщика | `crm.contractorcontact.activity.todo.list` ||
|| Контакт для подписи | `crm.documentcontact.activity.todo.list` ||
|| Компания-поставщик | `crm.contractorcompany.activity.todo.list` ||
|| Счет | `crm.smartinvoice.activity.todo.list` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.todo.list`, например `crm.smartprocess1038.activity.todo.list` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

У предложений, документов CRM, моей компании и документов КЭДО методов дел To-do нет. Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.todo.list`, а не `crm.smartInvoice.activity.todo.list`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`array`](../../../data-types.md) | Фильтр в формате REST 3.0: массив условий вида `["поле", "оператор", "значение"]`. Обязательно условие `["ownerId","=",<идентификатор элемента>]`, например `[["ownerId","=",10223],["isCompleted","=",false]]`. [Описание параметра](#filter) ||
|| **select**
[`array`](../../../data-types.md) | Список полей дела, которые нужно вернуть, например `["id","subject","deadlineTime"]`. Доступные поля описаны в разделе [Поля дела To-do](./crm-entity-activity-todo-get-rest-v3.md#item) метода `crm.<тип>.activity.todo.get`.

По умолчанию: все поля дела ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. Сортировать можно по полям `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, `deadlineTime`.

Возможные значения направления:

- `asc` — по возрастанию
- `desc` — по убыванию ||
|| **pagination**
[`object`](../../../data-types.md) | Объект постраничной навигации. [Описание параметра](#pagination) ||
|#

### Параметр filter {#filter}

Условие по `ownerId` задает элемент, дела которого нужно получить. Передайте его один раз, на верхнем уровне фильтра, с оператором `=`. Если элемента нет у этого типа объекта или у вас нет права на его просмотр, метод отвечает ошибкой [«Элемент не найден»](#not-found), а не пустым списком.

Остальные условия объединяются с ним по И. Фильтровать можно по `id`, `providerId`, `isCompleted`, `assignedById`, `createdTime`, `updatedTime`, `startTime`, `deadlineTime`. Поддерживаются операторы и группы условий REST 3.0, синтаксис — в [обзоре REST 3.0](../../../rest-v3.md#filter). Группа условий записывается с ключом `"type": "filter"`: `{"type":"filter","logic":"or","conditions":[...]}`.

Поля To-do — `colorId`, `pingOffsets`, `clients`, `address`, `link`, `calendar` — в фильтре и сортировке не участвуют.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество дел на странице. Ноль и отрицательное значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1` ||
|| **offset**
[`integer`](../../../data-types.md) | Количество дел, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Ответ не содержит общего количества дел: если на странице вернулось меньше дел, чем указано в `limit`, это последняя страница.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.todo.list`

{% endnote %}

Примеры получают до 20 незавершенных дел To-do сделки `10223`, отсортированных по крайнему сроку. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",10223],["isCompleted","=",false]],"select":["id","subject","deadlineTime"],"order":{"deadlineTime":"ASC"},"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",10223],["isCompleted","=",false]],"select":["id","subject","deadlineTime"],"order":{"deadlineTime":"ASC"},"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoListResult = {
      items: {
        id: number
        subject: string
        deadlineTime: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoListResult>({
        method: 'crm.deal.activity.todo.list',
        params: {
          filter: [
            ['ownerId', '=', 10223],
            ['isCompleted', '=', false],
          ],
          select: ['id', 'subject', 'deadlineTime'],
          order: {
            deadlineTime: 'ASC',
          },
          pagination: {
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.subject, item.deadlineTime))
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
      async function listTodos() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.list',
            params: {
              filter: [
                ['ownerId', '=', 10223],
                ['isCompleted', '=', false],
              ],
              select: ['id', 'subject', 'deadlineTime'],
              order: {
                deadlineTime: 'ASC',
              },
              pagination: {
                limit: 20,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.subject, item.deadlineTime))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listTodos)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["ownerId", "=", 10223],
                    ["isCompleted", "=", False],
                ],
                "select": ["id", "subject", "deadlineTime"],
                "order": {
                    "deadlineTime": "ASC",
                },
                "pagination": {
                    "limit": 20,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["subject"], item["deadlineTime"])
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
                'crm.deal.activity.todo.list',
                [
                    'filter' => [
                        ['ownerId', '=', 10223],
                        ['isCompleted', '=', false],
                    ],
                    'select' => ['id', 'subject', 'deadlineTime'],
                    'order' => [
                        'deadlineTime' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 20,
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
        'crm.deal.activity.todo.list',
        {
            filter: [
                ['ownerId', '=', 10223],
                ['isCompleted', '=', false],
            ],
            select: ['id', 'subject', 'deadlineTime'],
            order: {
                deadlineTime: 'ASC',
            },
            pagination: {
                limit: 20,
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
        'crm.deal.activity.todo.list',
        [
            'filter' => [
                ['ownerId', '=', 10223],
                ['isCompleted', '=', false],
            ],
            'select' => ['id', 'subject', 'deadlineTime'],
            'order' => [
                'deadlineTime' => 'ASC',
            ],
            'pagination' => [
                'limit' => 20,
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
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.list", b24.Params{
    	"filter": []any{
    		[]any{"ownerId", "=", 10223},
    		[]any{"isCompleted", "=", false},
    	},
    	"select": []string{"id", "subject", "deadlineTime"},
    	"order": b24.Params{
    		"deadlineTime": "ASC",
    	},
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID           int    `json:"id"`
    	Subject      string `json:"subject"`
    	DeadlineTime string `json:"deadlineTime"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Subject, it.DeadlineTime)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["ownerId", "=", 10223], ["isCompleted", "=", false]],
        "select": ["id", "subject", "deadlineTime"],
        "order": {"deadlineTime": "ASC"},
        "pagination": {"limit": 20}
    });
    let result: Value = client.call_json("crm.deal.activity.todo.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "subject": "Отправить договор",
                "deadlineTime": "2026-12-21T11:00:00+03:00",
                "id": 8879
            },
            {
                "subject": "Позвонить клиенту",
                "deadlineTime": "2026-12-23T11:00:00+03:00",
                "id": 8885
            }
        ]
    },
    "time": {
        "start": 1797331730.165546,
        "finish": 1797331730.207553,
        "duration": 0.0420069694519043,
        "processing": 0.022900819778442383,
        "date_start": "2026-12-15T13:48:50+03:00",
        "date_finish": "2026-12-15T13:48:50+03:00",
        "operating_reset_at": 1797332280,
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
[`object[]`](../../../data-types.md) | Дела To-do элемента с полями из `select`. [Описание полей](./crm-entity-activity-todo-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации фильтров объекта запроса",
        "validation": [
            {
                "message": "Требуется указать фильтр по обязательному полю `ownerId`",
                "field": "filter.ownerId"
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
|| `filter` | Обязательное поле `filter` не указано | Передайте `filter` с условием по `ownerId` ||
|| `colorId` | В DTO `TodoActivityDto` в поле `colorId` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям из [описания параметра](#filter) ||
|| `subject` | В DTO `TodoActivityDto` в поле `subject` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, `deadlineTime` ||
|#

#### Ошибки валидации фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.ownerId` | Требуется указать фильтр по обязательному полю `ownerId` | Добавьте в `filter` условие `["ownerId","=",<идентификатор элемента>]` ||
|#

#### Ошибка фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `["ownerId",">",10223]` | Передайте условие по `ownerId` с оператором `=` на верхнем уровне фильтра ||
|#

#### Ошибка постраничной навигации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте `limit` больше нуля и `offset` не меньше нуля ||
|#

#### Элемент не найден {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Проверьте `ownerId` и имя метода. Элемента нет у этого типа объекта или у вас нет права на его просмотр ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `TodoActivityDto` | Проверьте имена полей в `select`, `filter` и `order` по разделу [Поля дела To-do](./crm-entity-activity-todo-get-rest-v3.md#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.todo.List` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.activity.todo.list`. Проверьте тип объекта по таблице в начале страницы ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-get-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-add-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-update-rest-v3.md)
- [{#T}](./crm-entity-activity-list-rest-v3.md)
