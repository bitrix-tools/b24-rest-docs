# Получить данные универсального списка или массив списков lists.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Чтение» для списков

Метод `lists.get` возвращает универсальный список или массив списков.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Идентификатор типа инфоблока.

Стандартные типы:
- `lists` — универсальные списки
- `bitrix_processes` — процессы
- `lists_socnet` — списки групп

В коробочной версии можно также указать идентификатор произвольного существующего типа инфоблоков. `IBLOCK_ID` или `IBLOCK_CODE` должен указывать на инфоблок этого типа. Доступ к операции определяется стандартными правами пользователя на инфоблок, раздел или элемент

Произвольный тип поддерживается только при передаче `IBLOCK_ID` или `IBLOCK_CODE`. Без этих параметров метод возвращает списки только для типов, поддерживаемых или зарегистрированных в модуле «Универсальные списки»

Идентификатор можно получить с помощью метода [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Идентификатор инфоблока ||
|| **IBLOCK_CODE** 
[`string`](../../data-types.md) | Cимвольный код инфоблока

{% note info "" %}

При запросе без `IBLOCK_ID` или `IBLOCK_CODE` возвращаются все списки указанного типа, доступные пользователю

{% endnote %} ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор группы. Обязателен для списков групп, иначе произойдет ошибка доступа.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md)
||
|| **IBLOCK_ORDER**
[`object`](../../data-types.md) | Объект для сортировки полей списка в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Направление сортировки может принимать значения:
- `asc` — по возрастанию
- `desc` — по убыванию 
  
Допустимые поля:
- `ID` - идентификатор списка
- `IBLOCK_TYPE` - тип инфоблока
- `NAME` - название списка
- `CODE` - символьный код списка
- `SORT` - сортировка
- `TIMESTAMP_X` - время последнего изменения

Значение по умолчанию — `decs`
||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, необходимо передавать значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N - 1) * 50`, где `N` — номер нужной страницы ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists_socnet","SOCNET_GROUP_ID":33,"IBLOCK_ORDER":{"SORT":"asc","NAME":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists_socnet","SOCNET_GROUP_ID":33,"IBLOCK_ORDER":{"SORT":"asc","NAME":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each list item returned in result[]
    type ListItem = {
      ID: string
      TIMESTAMP_X: string
      IBLOCK_TYPE_ID: string
      LID: string
      CODE: string | null
      API_CODE: string | null
      NAME: string
      ACTIVE: string
      SORT: string
      SOCNET_GROUP_ID: string | null
    }

    try {
      // lists.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<ListItem[]>({
        method: 'lists.get',
        params: {
          IBLOCK_TYPE_ID: 'lists_socnet',
          SOCNET_GROUP_ID: 33,
          IBLOCK_ORDER: {
            SORT: 'asc',
            NAME: 'asc',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Fetched lists:', result.length, result[0]?.NAME)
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
      async function fetchLists() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // lists.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'lists.get',
            params: {
              IBLOCK_TYPE_ID: 'lists_socnet',
              SOCNET_GROUP_ID: 33,
              IBLOCK_ORDER: {
                SORT: 'asc',
                NAME: 'asc',
              },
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
          console.info('Fetched lists:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchLists)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.get(
            iblock_type_id="lists_socnet",
            socnet_group_id=33,
            iblock_order={
                "SORT": "asc",
                "NAME": "asc",
            },
            start=0,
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
- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'lists.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists_socnet',
                    'SOCNET_GROUP_ID' => 33,
                    'IBLOCK_ORDER' => [
                        'SORT' => 'asc',
                        'NAME' => 'asc'
                    ],
                    'start' => 0
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching lists: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'lists.get',
      {
         IBLOCK_TYPE_ID: 'lists_socnet',
         SOCNET_GROUP_ID: 33,
         IBLOCK_ORDER: {
           SORT: 'asc',
           NAME: 'asc'
         }
      },
         function(result) {
             if (result.error()) {
                console.error(result.error());
             } else {
                console.log(result.data());

                if (result.more()) {
                   result.next();
                }
             }
         }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.get',
        [
            'IBLOCK_TYPE_ID' => 'lists_socnet',
            'SOCNET_GROUP_ID' => 33,
            'IBLOCK_ORDER' => [
                'SORT' => 'asc',
                'NAME' => 'asc'
            ],
            'start' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "lists.get", b24.Params{
    	"IBLOCK_TYPE_ID":  "lists_socnet",
    	"SOCNET_GROUP_ID": 33,
    	"IBLOCK_ORDER": b24.Params{
    		"SORT": "asc",
    		"NAME": "asc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.get: %w", err)
    }

    var items []struct {
    	ID           b24.ID `json:"ID"`
    	TimestampX   string `json:"TIMESTAMP_X"`
    	IblockTypeID string `json:"IBLOCK_TYPE_ID"`
    	Lid          string `json:"LID"`
    	Name         string `json:"NAME"`
    	Active       string `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.TimestampX)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
        "ID": "89",
        "TIMESTAMP_X": "05/17/2023 04:09:23 pm",
        "IBLOCK_TYPE_ID": "lists_socnet",
        "LID": "s1",
        "CODE": null,
        "API_CODE": null,
        "NAME": "Список группы",
        "ACTIVE": "Y",
        "SORT": "500",
        "LIST_PAGE_URL": null,
        "DETAIL_PAGE_URL": null,
        "SECTION_PAGE_URL": null,
        "CANONICAL_PAGE_URL": null,
        "PICTURE": null,
        "DESCRIPTION": "",
        "DESCRIPTION_TYPE": "text",
        "RSS_TTL": "24",
        "RSS_ACTIVE": "Y",
        "RSS_FILE_ACTIVE": "N",
        "RSS_FILE_LIMIT": null,
        "RSS_FILE_DAYS": null,
        "RSS_YANDEX_ACTIVE": "N",
        "XML_ID": null,
        "TMP_ID": null,
        "INDEX_ELEMENT": "Y",
        "INDEX_SECTION": "N",
        "WORKFLOW": "N",
        "BIZPROC": "Y",
        "SECTION_CHOOSER": "L",
        "LIST_MODE": null,
        "RIGHTS_MODE": "E",
        "SECTION_PROPERTY": null,
        "PROPERTY_INDEX": null,
        "VERSION": "1",
        "LAST_CONV_ELEMENT": "0",
        "SOCNET_GROUP_ID": "33",
        "EDIT_FILE_BEFORE": null,
        "EDIT_FILE_AFTER": null,
        "SECTIONS_NAME": "Разделы",
        "SECTION_NAME": "Раздел",
        "ELEMENTS_NAME": "Элементы",
        "ELEMENT_NAME": "Элемент",
        "REST_ON": "N",
        "FULLTEXT_INDEX": "N",
        "EXTERNAL_ID": null,
        "LANG_DIR": "/",
        "SERVER_NAME": null
        }
    ],
    "total": 1,
    "time": {
        "start": 1764694297,
        "finish": 1764694298.018582,
        "duration": 1.0185821056365967,
        "processing": 1,
        "date_start": "2025-12-02T15:51:37+03:00",
        "date_finish": "2025-12-02T15:51:38+03:00",
        "operating_reset_at": 1764694897,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Данные списка или массив списков.

Пустой массив означает, что списки не найдены ||
|| **total**
[`integer`](../../data-types.md) | Общее количество списков ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#


## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description":"Required parameter `X` is missing"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter `X` is missing | Обязательный параметр не передан ||
|| `ACCESS_DENIED` | Access denied | Недостаточно прав для чтения списка ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./lists-add.md)
- [{#T}](./lists-update.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
