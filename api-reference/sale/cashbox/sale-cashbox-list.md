# Получить список настроенных касс sale.cashbox.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`cashbox`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.cashbox.list` возвращает список касс.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **SELECT**
[`array`](../../data-types.md) | Массив полей, которые нужно вернуть. Доступные поля:
- `ID` — идентификатор кассы
- `NAME` — название
- `OFD` — код ОФД
- `EMAIL` — email для уведомлений
- `DATE_CREATE` — дата создания
- `DATE_LAST_CHECK` — дата последнего чека
- `NUMBER_KKM` — внешний идентификатор кассы
- `KKM_ID` — код модели ККМ
- `ACTIVE` — активность
- `SORT` — сортировка
- `USE_OFFLINE` — офлайн-касса
- `ENABLED` — доступность

Другое поле вызывает ошибку. Если параметр не передан, возвращаются все поля. Если передан пустой массив, элементы приходят в виде `{"1": "1"}` ||
|| **FILTER**
[`object`](../../data-types.md) | Объект для фильтрации в формате `{"поле_1": "значение_1", ..., "поле_N": "значение_N"}`. Доступные поля те же, что в `SELECT`.

При указании нескольких полей используется логика `AND`.

Ключу можно задать дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `@` — IN, в качестве значения передается массив
- `!@` — NOT IN, в качестве значения передается массив
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск ищет подстроку в любой позиции строки
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, начинающиеся с «мол»
    - `"%мол"` — ищет значения, заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где «мол» может быть в любой позиции
- `%=` — LIKE (аналогично `=%`)
- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск идет с обеих сторон
- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, не начинающиеся с «мол»
    - `"%мол"` — ищет значения, не заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где подстроки «мол» нет в любой позиции
- `!%=` — NOT LIKE (аналогично `!=%`)
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно
||
|| **ORDER**
[`object`](../../data-types.md) | Объект для сортировки в формате `{"поле_1": "направление_1", ..., "поле_N": "направление_N"}`. Доступные поля те же, что в `SELECT`.

Возможные значения направления:
- `asc` — по возрастанию
- `desc` — по убыванию

Другое значение вызывает ошибку `ERROR_ARGUMENT` ||
|#

{% note info "" %}

Метод возвращает все кассы без постраничной навигации, включая кассы, подключенные не через REST.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"SELECT":["ID","NAME"],"FILTER":{"=NAME":"Моя Rest-касса",">ID":9},"ORDER":{"ID":"DESC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.cashbox.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"SELECT":["ID","NAME"],"FILTER":{"=NAME":"Моя Rest-касса",">ID":9},"ORDER":{"ID":"DESC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.cashbox.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each cashbox item returned in result[]
    type CashboxItem = {
      ID: string
      NAME: string
      OFD: string
      EMAIL: string
      DATE_CREATE: ISODate | null
      DATE_LAST_CHECK: ISODate | null
      NUMBER_KKM: string
      KKM_ID: string | null
      ACTIVE: string
      SORT: string
      USE_OFFLINE: string
      ENABLED: string
    }

    try {
      // sale.cashbox.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CashboxItem[]>({
        method: 'sale.cashbox.list',
        params: {
          SELECT: ['ID', 'NAME'],
          FILTER: { '=NAME': 'My Rest Cashbox', '>ID': 9 },
          ORDER: { ID: 'DESC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Cashboxes:', result.length, result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchCashboxList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.cashbox.list',
            params: {
              SELECT: ['ID', 'NAME'],
              FILTER: { '=NAME': 'My Rest Cashbox', '>ID': 9 },
              ORDER: { ID: 'DESC' },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Cashboxes:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchCashboxList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.cashbox.list(
            select=[
                "ID",
                "NAME",
            ],
            filter={
                "=NAME": "Моя Rest-касса",
                ">ID": 9,
            },
            order={
                "ID": "DESC",
            },
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

    Пример `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.cashbox.list(
            select=[
                "ID",
                "NAME",
            ],
            filter={
                "=NAME": "Моя Rest-касса",
                ">ID": 9,
            },
            order={
                "ID": "DESC",
            },
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

    Пример `as_list_fast`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.cashbox.list(
            select=[
                "ID",
                "NAME",
            ],
            filter={
                "=NAME": "Моя Rest-касса",
                ">ID": 9,
            },
            order={
                "ID": "DESC",
            },
        ).as_list_fast(descending=True).response
        result = bitrix_response.result
        for item in result:
            print(item)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'sale.cashbox.list',
                [
                    'SELECT' => ['ID', 'NAME'],
                    'FILTER' => ['=NAME' => 'Моя Rest-касса', '>ID' => 9],
                    'ORDER'  => ['ID' => 'DESC'],
                ]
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

    ```js
    BX24.callMethod(
        "sale.cashbox.list",
        {
            "SELECT": ["ID", "NAME"],
            "FILTER": {"=NAME": "Моя Rest-касса", ">ID": 9},
            "ORDER": {"ID": "DESC"},
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.cashbox.list',
        [
            'SELECT' => ['ID', 'NAME'],
            'FILTER' => ['=NAME' => 'Моя Rest-касса', '>ID' => 9],
            'ORDER' => ['ID' => 'DESC']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.cashbox.list", b24.Params{
    	"SELECT": []string{"ID", "NAME"},
    	"FILTER": b24.Params{
    		"=NAME": "Моя Rest-касса",
    		">ID":   9,
    	},
    	"ORDER": b24.Params{
    		"ID": "DESC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.cashbox.list: %w", err)
    }

    var items []struct {
    	ID        b24.ID `json:"ID"`
    	Name      string `json:"NAME"`
    	Ofd       string `json:"OFD"`
    	Email     string `json:"EMAIL"`
    	NumberKkm string `json:"NUMBER_KKM"`
    	Active    string `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name)
    }

    // Total и Next заполняют списочные методы; для полного
    // обхода списка есть client.Core().Pages и Scan.
    if res.Total != nil {
    	fmt.Println("всего:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "SELECT": ["ID", "NAME"],
        "FILTER": {"=NAME": "Моя Rest-касса", ">ID": 9},
        "ORDER": {"ID": "DESC"}
    });
    let page = client.call("sale.cashbox.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "1",
            "NAME": "REST Cashbox",
            "OFD": "bx_firstofd",
            "EMAIL": "admin@example.com",
            "DATE_CREATE": {},
            "DATE_LAST_CHECK": null,
            "NUMBER_KKM": "",
            "KKM_ID": "",
            "ACTIVE": "Y",
            "SORT": "100",
            "USE_OFFLINE": "N",
            "ENABLED": "Y"
        }
    ],
    "time": {
        "start": 1712135957.057659,
        "finish": 1712135957.407821,
        "duration": 0.3501620292663574,
        "processing": 0.011919021606445312,
        "date_start": "2024-04-03T11:19:17+02:00",
        "date_finish": "2024-04-03T11:19:17+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../../data-types.md) | Массив касс [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент result {#result}

Элемент содержит поля из `SELECT`. Без `SELECT` возвращаются все поля.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор кассы ||
|| **NAME**
[`string`](../../data-types.md) | Название ||
|| **OFD**
[`string`](../../data-types.md) | Код ОФД, например `bx_firstofd`. Пустая строка или `null`, если ОФД не выбран ||
|| **EMAIL**
[`string`](../../data-types.md) | Email для уведомлений об ошибках печати ||
|| **DATE_CREATE**
[`object`](../../data-types.md) | Дата создания. Возвращается пустым объектом `{}`, значение даты в ответ не попадает ||
|| **DATE_LAST_CHECK**
[`string`](../../data-types.md) | Дата последнего чека или `null` ||
|| **NUMBER_KKM**
[`string`](../../data-types.md) | Внешний идентификатор кассы ||
|| **KKM_ID**
[`string`](../../data-types.md) | Код модели ККМ ||
|| **ACTIVE**
[`string`](../../data-types.md) | Активность: `Y` — активна, `N` — неактивна ||
|| **SORT**
[`string`](../../data-types.md) | Сортировка ||
|| **USE_OFFLINE**
[`string`](../../data-types.md) | Офлайн-касса: `Y` — да, `N` — нет ||
|| **ENABLED**
[`string`](../../data-types.md) | Доступность кассы: `Y` — да, `N` — нет ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "BAD_FIELD not allowed for select"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | BAD_FIELD not allowed for select | В `SELECT` передано недоступное поле ||
|| `400` | Пустое значение | BAD_FIELD not allowed for filter | В `FILTER` передано недоступное поле ||
|| `400` | Пустое значение | BAD_FIELD not allowed for order | В `ORDER` передано недоступное поле ||
|| `400` | `ERROR_ARGUMENT` | Invalid order "BAD" | В `ORDER` передано направление, отличное от `asc` и `desc` ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-cashbox-handler-add.md)
- [{#T}](./sale-cashbox-handler-update.md)
- [{#T}](./sale-cashbox-handler-list.md)
- [{#T}](./sale-cashbox-handler-delete.md)
- [{#T}](./sale-cashbox-add.md)
- [{#T}](./sale-cashbox-update.md)
- [{#T}](./sale-cashbox-delete.md)
- [{#T}](./sale-cashbox-check-apply.md)
