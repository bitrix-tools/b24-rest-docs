# Получить счетчики дел v 3.0 crm.<тип>.activitycounter.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр элементов CRM этого типа. Счетчики дел сотрудников — администратор или пользователь с правом на просмотр всех элементов типа

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activitycounter.list` возвращает счетчики дел текущего пользователя — те же, что показывает панель над списком элементов: сколько у пользователя входящих дел, запланированных и других. Тип объекта задает сегмент `<тип>` в имени метода.

Счетчики помогают показать в приложении, сколько дел ждет пользователя, не перебирая сами дела. Чтобы получить элементы с такими делами, используйте фильтр представления «Дела» в методе [crm.<тип>.list](../items/crm-entity-list-rest-v3.md).

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activitycounter.list` ||
|| Лид | `crm.lead.activitycounter.list` ||
|| Контакт | `crm.contact.activitycounter.list` ||
|| Компания | `crm.company.activitycounter.list` ||
|| Предложение | `crm.quote.activitycounter.list` ||
|| Счет | `crm.smartinvoice.activitycounter.list` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activitycounter.list`, например `crm.smartprocess1038.activitycounter.list` ||
|#

Метод есть только у смарт-процессов с включенными счетчиками — с настройкой `isCountersEnabled: true` в методе [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md). Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

У моей компании метода нет. Имя метода пишется в нижнем регистре: `crm.deal.activitycounter.list`, а не `crm.deal.activityCounter.list`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **filter**
[`array`](../../../data-types.md) | Фильтр в формате REST 3.0: массив условий вида `["поле", "=", "значение"]`. Принимает только условия по `categoryId` и `activityViewUserScope`. [Описание параметра](#filter) ||
|#

Параметры `select` и `pagination` метод пропускает и всегда возвращает все счетчики со всеми полями. Сортировки нет: параметр `order` вызывает [ошибку валидации](#validation).

### Параметр filter {#filter}

#|
|| **Поле** | **Описание** ||
|| **categoryId** | Идентификатор воронки, по которой нужны счетчики, например `["categoryId","=",0]`. Условие работает у сделок, контактов, компаний и смарт-процессов с воронками, у предложений и счетов вызывает ошибку. У смарт-процесса `0` — воронка по умолчанию.

Если условия нет, метод возвращает счетчики списка без выбранной воронки: у сделок и смарт-процессов с воронками — по всем воронкам, у контактов и компаний — по воронке `0`. Идентификаторы воронок можно получить методом [crm.<тип>.category.list](../categories/crm-entity-category-list-rest-v3.md) ||
|| **activityViewUserScope** | Чьи дела считать:

- `my` — дела элементов текущего пользователя
- `others` — дела элементов других сотрудников

По умолчанию: `my` ||
|#

Каждое условие передается один раз с оператором `=`. Другие операторы, неизвестная воронка и другие значения `activityViewUserScope` вызывают [ошибку фильтра](#filter-error).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activitycounter.list`

{% endnote %}

Примеры получают счетчики дел других сотрудников в общей воронке сделок с идентификатором `0`. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["categoryId","=",0],["activityViewUserScope","=","others"]]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activitycounter.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["categoryId","=",0],["activityViewUserScope","=","others"]],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activitycounter.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ActivityCounterListResult = {
      items: {
        type: string
        name: string
        value: number
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ActivityCounterListResult>({
        method: 'crm.deal.activitycounter.list',
        params: {
          filter: [
            ['categoryId', '=', 0],
            ['activityViewUserScope', '=', 'others'],
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.type, item.name, item.value))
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
      async function listCounters() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activitycounter.list',
            params: {
              filter: [
                ['categoryId', '=', 0],
                ['activityViewUserScope', '=', 'others'],
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.type, item.name, item.value))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCounters)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activitycounter.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["categoryId", "=", 0],
                    ["activityViewUserScope", "=", "others"],
                ],
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["type"], item["name"], item["value"])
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
                'crm.deal.activitycounter.list',
                [
                    'filter' => [
                        ['categoryId', '=', 0],
                        ['activityViewUserScope', '=', 'others'],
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
        'crm.deal.activitycounter.list',
        {
            filter: [
                ['categoryId', '=', 0],
                ['activityViewUserScope', '=', 'others'],
            ],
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
        'crm.deal.activitycounter.list',
        [
            'filter' => [
                ['categoryId', '=', 0],
                ['activityViewUserScope', '=', 'others'],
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
    res, err := client.Core().Call(ctx, "crm.deal.activitycounter.list", b24.Params{
    	"filter": []any{
    		[]any{"categoryId", "=", 0},
    		[]string{"activityViewUserScope", "=", "others"},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activitycounter.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	Type  string `json:"type"`
    	Name  string `json:"name"`
    	Value int    `json:"value"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Type, it.Name, it.Value)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [
            ["categoryId", "=", 0],
            ["activityViewUserScope", "=", "others"]
        ]
    });
    let result: Value = client.call_json("crm.deal.activitycounter.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "type": "INCOMING_CHANNEL",
                "name": "Входящие дела сотрудников",
                "value": 0
            },
            {
                "type": "CURRENT",
                "name": "Запланированные дела сотрудников",
                "value": 69
            }
        ]
    },
    "time": {
        "start": 1797331939.68778,
        "finish": 1797331939.71856,
        "duration": 0.03078007698059082,
        "processing": 0.008224964141845703,
        "date_start": "2026-12-15T13:52:19+03:00",
        "date_finish": "2026-12-15T13:52:19+03:00",
        "operating_reset_at": 1797332100,
        "operating": 1.3045239448547363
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
[`object[]`](../../../data-types.md) | Счетчики в том порядке, в котором их показывает панель над списком. [Описание счетчика](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Счетчик {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **type**
[`string`](../../../data-types.md) | Код счетчика.

Возможные значения:

- `INCOMING_CHANNEL` — входящие
- `CURRENT` — запланированные
- `PENDING` — на сегодня
- `OVERDUE` — просроченные
- `IDLE` — элементы без дел
- `READY_TODO` — дела, которые пора выполнять

Состав счетчиков совпадает с панелью над списком элементов, поэтому в ответе может быть не каждый код ||
|| **name**
[`string`](../../../data-types.md) | Название счетчика на языке ответа. С фильтром `activityViewUserScope` = `others` названия меняются, например «Входящие дела сотрудников» ||
|| **value**
[`integer`](../../../data-types.md) | Значение счетчика ||
|#

Коды `INCOMING_CHANNEL`, `PENDING`, `OVERDUE`, `IDLE` и `READY_TODO` совпадают со значениями условия `activityCounterType` в фильтре метода [crm.<тип>.list](../items/crm-entity-list-rest-v3.md). У счетчика `CURRENT` такого условия нет.

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Не удается распознать выражение фильтра `[\"categoryId\",\"=\",99999]`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибка фильтра {#filter-error}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `["categoryId","=",99999]` | Передайте `categoryId` существующей воронки с оператором `=`, а в `activityViewUserScope` — `my` или `others`. У предложений и счетов не передавайте `categoryId` ||
|#

#### Ошибки валидации запроса {#validation}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `categoryId` | В поле `categoryId` требуется тип данных `int` для такого запроса | Передайте идентификатор воронки числом ||
|| `type` | В DTO `ActivityCounterDto` в поле `type` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по `categoryId` и `activityViewUserScope` ||
|| `type` | В DTO `ActivityCounterDto` в поле `type` требуется наличие атрибута `Sortable` для такого запроса | Уберите параметр `order`: метод возвращает счетчики в порядке панели ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Выполните метод от имени пользователя с правом на просмотр элементов воронки. Для `activityViewUserScope` = `others` нужны права администратора или право на просмотр всех элементов типа ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activityCounter.list` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.activitycounter.list`. У смарт-процесса проверьте настройку `isCountersEnabled` методом [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-list-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](../items/crm-entity-list-rest-v3.md)
- [{#T}](../settings/crm-settings-get-rest-v3.md)
