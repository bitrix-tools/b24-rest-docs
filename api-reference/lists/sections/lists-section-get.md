# Получить параметры раздела или список разделов универсального списка lists.section.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Чтение» для нужного списка

Метод `lists.section.get` возвращает раздел или список разделов. 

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

В коробочной версии можно также указать идентификатор произвольного существующего типа инфоблоков. `IBLOCK_ID` или `IBLOCK_CODE` должен указывать на инфоблок этого типа. Доступ к операции определяется стандартными правами пользователя на инфоблок, раздел или элемент ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Идентификатор инфоблока.

Идентификатор можно получить с помощью метода [lists.get](../lists/lists-get.md) ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Символьный код инфоблока.

Код можно получить с помощью метода [lists.get](../lists/lists-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `IBLOCK_ID` или `IBLOCK_CODE`. Если не передан ни один, метод вернет пустой массив без ошибки

{% endnote %} ||
|| **FILTER**
[`object`](../../data-types.md) | Объект для фильтрации разделов `{"field_1": "value_1", ... "field_N": "value_N"}`. Фильтруемое поле может принимать значения:

- `ID` — идентификатор раздела  
- `CODE` — символьный код раздела  
- `XML_ID` — внешний идентификатор (XML ID)
- `EXTERNAL_ID` — внешний идентификатор раздела
- `NAME` — название раздела. Для поиска по части названия используйте маску `%` в значении, например `"%маркетинг%"`
- `SECTION_ID` — идентификатор родительского раздела. Возвращает только прямые подразделы, `0` — разделы верхнего уровня
- `ACTIVE` — признак активности
- `GLOBAL_ACTIVE` — глобальная активность
- `IBLOCK_ACTIVE` — признак активности инфоблока
- `IBLOCK_NAME` — название инфоблока
- `IBLOCK_TYPE` — идентификатор типа инфоблока
- `IBLOCK_XML_ID` — внешний идентификатор инфоблока (XML ID)
- `IBLOCK_EXTERNAL_ID` — внешний идентификатор инфоблока
- `DEPTH_LEVEL` — уровень вложенности
- `LEFT_MARGIN` — левая граница дерева
- `RIGHT_MARGIN` — правая граница дерева
- `LEFT_BORDER` — левая граница
- `RIGHT_BORDER` — правая граница
- `TIMESTAMP_X` — время последнего изменения
- `DATE_CREATE` — дата создания раздела  
- `CREATED_BY` — идентификатор пользователя, создавшего раздел  
- `MODIFIED_BY` — идентификатор пользователя, изменившего раздел  

Префиксы операций перед названием поля, например `!ID`, `>=ID` или `%NAME`, не поддерживаются: такие ключи молча игнорируются, и метод возвращает разделы без учета этого условия.

По умолчанию записи не фильтруются ||
|| **SELECT**
[`array`](../../data-types.md) | Массив с полями для выборки. Доступные поля:
- `ID` — идентификатор раздела
- `CODE` — символьный код раздела
- `XML_ID` — внешний идентификатор (XML ID)
- `EXTERNAL_ID` — внешний идентификатор раздела
- `IBLOCK_SECTION_ID` — идентификатор родительского раздела
- `TIMESTAMP_X` — время последнего изменения
- `SORT` — сортировка
- `NAME` — название раздела
- `ACTIVE` — признак активности
- `GLOBAL_ACTIVE` — глобальная активность
- `PICTURE` — картинка (устаревшее)
- `DESCRIPTION` — описание (устаревшее)
- `DESCRIPTION_TYPE` — тип описания (устаревшее)
- `LEFT_MARGIN` — левая граница дерева
- `RIGHT_MARGIN` — правая граница дерева
- `DEPTH_LEVEL` — уровень вложенности
- `SEARCHABLE_CONTENT` — поисковый контент
- `SECTION_PAGE_URL` — URL страницы (устаревшее)
- `MODIFIED_BY` — идентификатор пользователя, изменившего раздел
- `DATE_CREATE` — дата создания раздела
- `CREATED_BY` — идентификатор пользователя, создавшего раздел
- `DETAIL_PICTURE` — детальная картинка (устаревшее)
  
Если `SELECT` не передан, возвращаются все поля раздела, в том числе не перечисленные выше, например `IBLOCK_ID`, `SOCNET_GROUP_ID`, `LIST_PAGE_URL` ||
|| **start**
[`integer`](../../data-types.md) | Параметр для постраничной навигации. Метод возвращает до 50 разделов за запрос. Чтобы получить следующую страницу, передайте значение `next` из предыдущего ответа.

Формула для расчета значения `start`: `start = (N - 1) * 50`, где `N` — номер нужной страницы ||
|#

{% note info "" %}

Чтобы получить данные одного раздела, укажите его идентификатор в FILTER. Без фильтра метод вернет список всех разделов

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"FILTER":{"ACTIVE":"Y","NAME":"%маркетинг%"},"SELECT":["ID","CODE","XML_ID","EXTERNAL_ID","IBLOCK_SECTION_ID","TIMESTAMP_X","SORT","NAME","ACTIVE","GLOBAL_ACTIVE","LEFT_MARGIN","RIGHT_MARGIN","DEPTH_LEVEL","SEARCHABLE_CONTENT","MODIFIED_BY","DATE_CREATE","CREATED_BY"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.section.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"FILTER":{"ACTIVE":"Y","NAME":"%маркетинг%"},"SELECT":["ID","CODE","XML_ID","EXTERNAL_ID","IBLOCK_SECTION_ID","TIMESTAMP_X","SORT","NAME","ACTIVE","GLOBAL_ACTIVE","LEFT_MARGIN","RIGHT_MARGIN","DEPTH_LEVEL","SEARCHABLE_CONTENT","MODIFIED_BY","DATE_CREATE","CREATED_BY"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.section.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each SectionItem returned in result[]
    type SectionItem = {
      ID: string
      CODE: string
      XML_ID: string
      EXTERNAL_ID: string
      IBLOCK_SECTION_ID: string | null
      TIMESTAMP_X: string
      SORT: string
      NAME: string
      ACTIVE: string
      GLOBAL_ACTIVE: string
      LEFT_MARGIN: string
      RIGHT_MARGIN: string
      DEPTH_LEVEL: string
      SEARCHABLE_CONTENT: string
      MODIFIED_BY: string
      DATE_CREATE: string
      CREATED_BY: string
    }

    try {
      const response = await $b24.actions.v2.call.make<SectionItem[]>({
        method: 'lists.section.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 95,
          FILTER: {
            ACTIVE: 'Y',
            NAME: '%marketing%',
          },
          SELECT: [
            'ID',
            'CODE',
            'XML_ID',
            'EXTERNAL_ID',
            'IBLOCK_SECTION_ID',
            'TIMESTAMP_X',
            'SORT',
            'NAME',
            'ACTIVE',
            'GLOBAL_ACTIVE',
            'LEFT_MARGIN',
            'RIGHT_MARGIN',
            'DEPTH_LEVEL',
            'SEARCHABLE_CONTENT',
            'MODIFIED_BY',
            'DATE_CREATE',
            'CREATED_BY',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Retrieved sections:', result.length, result[0]?.NAME)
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
      async function getListSections() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.section.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 95,
              FILTER: {
                ACTIVE: 'Y',
                NAME: '%marketing%',
              },
              SELECT: [
                'ID',
                'CODE',
                'XML_ID',
                'EXTERNAL_ID',
                'IBLOCK_SECTION_ID',
                'TIMESTAMP_X',
                'SORT',
                'NAME',
                'ACTIVE',
                'GLOBAL_ACTIVE',
                'LEFT_MARGIN',
                'RIGHT_MARGIN',
                'DEPTH_LEVEL',
                'SEARCHABLE_CONTENT',
                'MODIFIED_BY',
                'DATE_CREATE',
                'CREATED_BY',
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Retrieved sections:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getListSections)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    filter = {
        "ACTIVE": "Y",
        "NAME": "%маркетинг%",
    }

    select = [
        "ID",
        "CODE",
        "XML_ID",
        "EXTERNAL_ID",
        "IBLOCK_SECTION_ID",
        "TIMESTAMP_X",
        "SORT",
        "NAME",
        "ACTIVE",
        "GLOBAL_ACTIVE",
        "LEFT_MARGIN",
        "RIGHT_MARGIN",
        "DEPTH_LEVEL",
        "SEARCHABLE_CONTENT",
        "MODIFIED_BY",
        "DATE_CREATE",
        "CREATED_BY",
    ]

    try:
        bitrix_response = client.lists.section.get(
            iblock_type_id='lists',
            iblock_id=95,
            filter=filter,
            select=select,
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
                'lists.section.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 95,
                    'FILTER' => [
                        'ACTIVE' => 'Y',
                        'NAME' => '%маркетинг%',
                    ],
                    'SELECT' => [
                        'ID',
                        'CODE',
                        'XML_ID',
                        'EXTERNAL_ID',
                        'IBLOCK_SECTION_ID',
                        'TIMESTAMP_X',
                        'SORT',
                        'NAME',
                        'ACTIVE',
                        'GLOBAL_ACTIVE',
                        'LEFT_MARGIN',
                        'RIGHT_MARGIN',
                        'DEPTH_LEVEL',
                        'SEARCHABLE_CONTENT',
                        'MODIFIED_BY',
                        'DATE_CREATE',
                        'CREATED_BY',
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error retrieving section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
    'lists.section.get',
    {
        IBLOCK_TYPE_ID: 'lists',
        IBLOCK_ID: 95,
        
        FILTER: {
            'ACTIVE': 'Y',
            'NAME': '%маркетинг%',
        },

        SELECT: [
            'ID',
            'CODE',
            'XML_ID',
            'EXTERNAL_ID',
            'IBLOCK_SECTION_ID',
            'TIMESTAMP_X',
            'SORT',
            'NAME',
            'ACTIVE',
            'GLOBAL_ACTIVE',
            'LEFT_MARGIN',
            'RIGHT_MARGIN',
            'DEPTH_LEVEL',
            'SEARCHABLE_CONTENT',
            'MODIFIED_BY',
            'DATE_CREATE',
            'CREATED_BY',
        ]
    },
    function(result) {
        if (result.error()) {
            console.error(result.error());
        } else {
            console.log(result.data());
        }
    }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.section.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 95,
            'FILTER' => [
                'ACTIVE' => 'Y',
                'NAME' => '%маркетинг%',
            ],
            'SELECT' => [
                'ID',
                'CODE',
                'XML_ID',
                'EXTERNAL_ID',
                'IBLOCK_SECTION_ID',
                'TIMESTAMP_X',
                'SORT',
                'NAME',
                'ACTIVE',
                'GLOBAL_ACTIVE',
                'LEFT_MARGIN',
                'RIGHT_MARGIN',
                'DEPTH_LEVEL',
                'SEARCHABLE_CONTENT',
                'MODIFIED_BY',
                'DATE_CREATE',
                'CREATED_BY',
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "lists.section.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      95,
    	"FILTER": b24.Params{
    		"ACTIVE": "Y",
    		"NAME":   "%маркетинг%",
    	},
    	"SELECT": []string{"ID", "CODE", "XML_ID", "EXTERNAL_ID", "IBLOCK_SECTION_ID", "TIMESTAMP_X", "SORT", "NAME", "ACTIVE", "GLOBAL_ACTIVE", "LEFT_MARGIN", "RIGHT_MARGIN", "DEPTH_LEVEL", "SEARCHABLE_CONTENT", "MODIFIED_BY", "DATE_CREATE", "CREATED_BY"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.section.get: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	Code       string `json:"CODE"`
    	XMLID      string `json:"XML_ID"`
    	ExternalID string `json:"EXTERNAL_ID"`
    	TimestampX string `json:"TIMESTAMP_X"`
    	Sort       string `json:"SORT"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Code)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 95,
        "FILTER": {
            "ACTIVE": "Y",
            "NAME": "%маркетинг%"
        },
        "SELECT": [
            "ID",
            "CODE",
            "XML_ID",
            "EXTERNAL_ID",
            "IBLOCK_SECTION_ID",
            "TIMESTAMP_X",
            "SORT",
            "NAME",
            "ACTIVE",
            "GLOBAL_ACTIVE",
            "LEFT_MARGIN",
            "RIGHT_MARGIN",
            "DEPTH_LEVEL",
            "SEARCHABLE_CONTENT",
            "MODIFIED_BY",
            "DATE_CREATE",
            "CREATED_BY"
        ]
    });
    let result: Value = client.call_json("lists.section.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "169",
            "CODE": "marketing_documents",
            "XML_ID": "ext_marketing_docs_002",
            "EXTERNAL_ID": "ext_marketing_docs_002",
            "IBLOCK_SECTION_ID": null,
            "TIMESTAMP_X": "10/27/2025 12:00:30 pm",
            "SORT": "600",
            "NAME": "Обновленные документы маркетинга",
            "ACTIVE": "Y",
            "GLOBAL_ACTIVE": "Y",
            "LEFT_MARGIN": "17",
            "RIGHT_MARGIN": "18",
            "DEPTH_LEVEL": "1",
            "SEARCHABLE_CONTENT": "ОБНОВЛЕННЫЕ ДОКУМЕНТЫ МАРКЕТИНГА\r\n",
            "MODIFIED_BY": "1269",
            "DATE_CREATE": "10/27/2025 11:36:56 am",
            "CREATED_BY": "1269"
        }
    ],
    "total": 1,
    "time": {
        "start": 1761556287,
        "finish": 1761556287.844517,
        "duration": 0.8445169925689697,
        "processing": 0,
        "date_start": "2025-10-27T12:11:27+03:00",
        "date_finish": "2025-10-27T12:11:27+03:00",
        "operating_reset_at": 1761556887,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив разделов. Состав полей каждого раздела задается параметром `SELECT`, перечень полей — в описании этого параметра. Без `SELECT` возвращаются все поля.

Пустой массив означает, что в списке нет разделов, либо разделы не соответствуют фильтру, либо не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE`.

Числовые значения возвращаются строками. У разделов верхнего уровня `IBLOCK_SECTION_ID` равен `null` ||
|| **total**
[`integer`](../../data-types.md) | Общее количество разделов, найденных по фильтру ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для получения следующей страницы. Возвращается, если найдено больше разделов, чем в текущем ответе ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Неверный тип информационного блока."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не передан, не существует или не совпадает с типом списка ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права на чтение разделов списка ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./lists-section-add.md)
- [{#T}](./lists-section-update.md)
- [{#T}](./lists-section-delete.md)
