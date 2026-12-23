# Получить данные универсального списка или массив списков lists.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Чтение» для списков

Метод `lists.get` возвращает один универсальный список по идентификатору или коду либо все списки указанного типа постранично.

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
- `lists_socnet` — списки рабочих групп и проектов

Без `IBLOCK_ID` и `IBLOCK_CODE` метод принимает только типы, которые зарегистрированы в модуле «Универсальные списки». В коробочной версии с `IBLOCK_ID` или `IBLOCK_CODE` можно указать произвольный существующий тип инфоблоков, тогда доступ определяется правами пользователя на инфоблок.

Тип существующего списка можно получить методом [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Идентификатор списка. Если передан, метод возвращает только этот список.

Идентификатор можно получить из результата метода [lists.add](./lists-add.md) или из ответа `lists.get` без `IBLOCK_ID` ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Символьный код списка. Если передан, метод возвращает только списки с этим кодом.

Если не переданы ни `IBLOCK_ID`, ни `IBLOCK_CODE`, метод возвращает все списки указанного типа, доступные пользователю ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта. Обязателен для типа `lists_socnet`. Для других типов не передавайте параметр, иначе метод вернет ошибку доступа.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|| **IBLOCK_ORDER**
[`object`](../../data-types.md) | Сортировка списков в формате `{"поле": "направление"}`, например `{"SORT": "asc", "NAME": "asc"}`.

Допустимые поля:
- `ID` — идентификатор списка
- `IBLOCK_TYPE` — тип инфоблока
- `NAME` — название списка
- `ACTIVE` — активность
- `CODE` — символьный код списка
- `SORT` — индекс сортировки
- `ELEMENT_CNT` — количество элементов
- `TIMESTAMP_X` — дата последнего изменения

Направление сортировки:
- `asc` — по возрастанию
- `desc` — по убыванию

Направление указывайте строчными буквами. Пары с другим полем или направлением метод пропускает без ошибки.

По умолчанию — `{"ID": "desc"}`. Если `ID` нет среди переданных полей, метод добавляет сортировку `ID` по убыванию последней ||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, необходимо передавать значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N - 1) * 50`, где `N` — номер нужной страницы ||
|#

{% note info "" %}

Метод возвращает только активные списки, у которых `ACTIVE` = `Y`. Список, деактивированный методом [lists.update](./lists-update.md), не попадает в выборку даже при запросе по `IBLOCK_ID`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ORDER":{"SORT":"asc","NAME":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ORDER":{"SORT":"asc","NAME":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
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
          IBLOCK_TYPE_ID: 'lists',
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
              IBLOCK_TYPE_ID: 'lists',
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

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.get(
            iblock_type_id="lists",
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

    Пример `as_list`: получение всех страниц одним списком

    ```python
    bitrix_response = client.lists.get(
        iblock_type_id="lists",
        iblock_order={
            "SORT": "asc",
            "NAME": "asc",
        },
    ).as_list().response

    for list_item in bitrix_response.result:
        print(list_item["ID"], list_item["NAME"])
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'lists.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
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
         IBLOCK_TYPE_ID: 'lists',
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
            'IBLOCK_TYPE_ID' => 'lists',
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
    	"IBLOCK_TYPE_ID": "lists",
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

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ORDER": {"SORT": "asc", "NAME": "asc"},
        "start": 0
    });
    let result: Value = client.call_json("lists.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "253",
            "TIMESTAMP_X": "12/08/2026 06:56:55 pm",
            "IBLOCK_TYPE_ID": "lists",
            "LID": "s1",
            "CODE": "contracts",
            "API_CODE": null,
            "NAME": "Договоры",
            "ACTIVE": "Y",
            "SORT": "300",
            "LIST_PAGE_URL": null,
            "DETAIL_PAGE_URL": null,
            "SECTION_PAGE_URL": null,
            "CANONICAL_PAGE_URL": null,
            "PICTURE": null,
            "DESCRIPTION": "Реестр договоров с контрагентами",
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
            "SOCNET_GROUP_ID": null,
            "EDIT_FILE_BEFORE": null,
            "EDIT_FILE_AFTER": null,
            "SECTIONS_NAME": "Разделы",
            "SECTION_NAME": "Раздел",
            "ELEMENTS_NAME": "Договоры",
            "ELEMENT_NAME": "Договор",
            "REST_ON": "N",
            "FULLTEXT_INDEX": "N",
            "EXTERNAL_ID": null,
            "LANG_DIR": "/",
            "SERVER_NAME": null
        }
    ],
    "total": 1,
    "time": {
        "start": 1796745423,
        "finish": 1796745423.143397,
        "duration": 0.14339709281921387,
        "processing": 0,
        "date_start": "2026-12-08T18:57:03+03:00",
        "date_finish": "2026-12-08T18:57:03+03:00",
        "operating_reset_at": 1796746023,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив списков. Каждый элемент — объект с полями списка [(подробное описание)](#result).

При запросе по `IBLOCK_ID` или `IBLOCK_CODE` массив содержит найденный список. Пустой массив означает, что списки не найдены, список неактивен или для группы из `SOCNET_GROUP_ID` списков нет ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для получения следующей страницы. Возвращается, если списков больше 50 ||
|| **total**
[`integer`](../../data-types.md) | Общее количество списков, подходящих под запрос. Если списков нет, поле не возвращается ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива result {#result}

Метод возвращает поля инфоблока, в котором хранится список. Все значения передаются строками или `null`, числа — тоже строками, например `"253"`. Флаги принимают значения `Y` — да, `N` — нет.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор списка. Используйте его в параметре `IBLOCK_ID` методов `lists.*` ||
|| **TIMESTAMP_X**
[`string`](../../data-types.md) | Дата и время последнего изменения настроек списка в формате даты Битрикс24, например `12/08/2026 06:56:55 pm` ||
|| **IBLOCK_TYPE_ID**
[`string`](../../data-types.md) | Идентификатор типа инфоблока: `lists`, `bitrix_processes`, `lists_socnet` ||
|| **LID**
[`string`](../../data-types.md) | Идентификатор сайта, к которому привязан список, например `s1` ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код списка. Используйте его в параметре `IBLOCK_CODE`. `null`, если код не задан ||
|| **API_CODE**
[`string`](../../data-types.md) | Символьный код инфоблока для API модуля «Информационные блоки». `null`, если не задан ||
|| **NAME**
[`string`](../../data-types.md) | Название списка ||
|| **ACTIVE**
[`string`](../../data-types.md) | Активность списка. Метод возвращает только активные списки, поэтому значение всегда `Y` ||
|| **SORT**
[`string`](../../data-types.md) | Индекс сортировки, по умолчанию `500` ||
|| **LIST_PAGE_URL**
[`string`](../../data-types.md) | Шаблон адреса страницы списка на сайте. Для универсальных списков обычно `null` ||
|| **DETAIL_PAGE_URL**
[`string`](../../data-types.md) | Шаблон адреса детальной страницы элемента. Для универсальных списков обычно `null` ||
|| **SECTION_PAGE_URL**
[`string`](../../data-types.md) | Шаблон адреса страницы раздела. Для универсальных списков обычно `null` ||
|| **CANONICAL_PAGE_URL**
[`string`](../../data-types.md) | Шаблон канонического адреса элемента. Для универсальных списков обычно `null` ||
|| **PICTURE**
[`string`](../../data-types.md) | Идентификатор файла картинки списка. `null`, если картинка не загружена ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание списка ||
|| **DESCRIPTION_TYPE**
[`string`](../../data-types.md) | Формат описания: `text` — текст, `html` — HTML ||
|| **RSS_TTL**
[`string`](../../data-types.md) | Настройка RSS-экспорта инфоблока: время жизни канала в часах. В универсальных списках не используется ||
|| **RSS_ACTIVE**
[`string`](../../data-types.md) | Настройка RSS-экспорта: разрешен ли экспорт в RSS. В универсальных списках не используется ||
|| **RSS_FILE_ACTIVE**
[`string`](../../data-types.md) | Настройка RSS-экспорта: выгружать ли RSS в файл. В универсальных списках не используется ||
|| **RSS_FILE_LIMIT**
[`string`](../../data-types.md) | Настройка RSS-экспорта: количество элементов в файле. В универсальных списках не используется ||
|| **RSS_FILE_DAYS**
[`string`](../../data-types.md) | Настройка RSS-экспорта: за сколько дней выгружать элементы. В универсальных списках не используется ||
|| **RSS_YANDEX_ACTIVE**
[`string`](../../data-types.md) | Настройка RSS-экспорта в формате Яндекса. В универсальных списках не используется ||
|| **XML_ID**
[`string`](../../data-types.md) | Внешний код списка. `null`, если не задан ||
|| **TMP_ID**
[`string`](../../data-types.md) | Служебный временный идентификатор ||
|| **INDEX_ELEMENT**
[`string`](../../data-types.md) | Индексировать ли элементы списка для поиска ||
|| **INDEX_SECTION**
[`string`](../../data-types.md) | Индексировать ли разделы списка для поиска ||
|| **WORKFLOW**
[`string`](../../data-types.md) | Включен ли документооборот модуля «Информационные блоки». Методы `lists.add` и `lists.update` всегда устанавливают `N` ||
|| **BIZPROC**
[`string`](../../data-types.md) | Включены ли бизнес-процессы для элементов списка ||
|| **SECTION_CHOOSER**
[`string`](../../data-types.md) | Способ выбора раздела в форме элемента:
- `L` — список
- `D` — выпадающие списки
- `P` — окно поиска ||
|| **LIST_MODE**
[`string`](../../data-types.md) | Режим показа разделов и элементов в административном разделе: `S` — раздельно, `C` — вместе. `null` — по настройкам модуля ||
|| **RIGHTS_MODE**
[`string`](../../data-types.md) | Режим прав доступа: `E` — расширенный, `S` — простой. Списки, созданные через `lists.add`, используют `E` ||
|| **SECTION_PROPERTY**
[`string`](../../data-types.md) | Используются ли привязки свойств к разделам. `null`, если не настроено ||
|| **PROPERTY_INDEX**
[`string`](../../data-types.md) | Состояние фасетного индекса: `N` — выключен, `Y` — включен, `I` — требует пересоздания. `null`, если не настроено ||
|| **VERSION**
[`string`](../../data-types.md) | Способ хранения значений полей: `1` — в общей таблице, `2` — в отдельной таблице списка ||
|| **LAST_CONV_ELEMENT**
[`string`](../../data-types.md) | Служебное поле: последний элемент, обработанный при смене способа хранения ||
|| **SOCNET_GROUP_ID**
[`string`](../../data-types.md) | Идентификатор рабочей группы или проекта для списков типа `lists_socnet`. `null` для остальных списков ||
|| **EDIT_FILE_BEFORE**
[`string`](../../data-types.md) | Путь к файлу, который подключается перед сохранением элемента в административном разделе. `null`, если не задан ||
|| **EDIT_FILE_AFTER**
[`string`](../../data-types.md) | Путь к файлу собственной формы редактирования элемента в административном разделе. `null`, если не задан ||
|| **SECTIONS_NAME**
[`string`](../../data-types.md) | Подпись для разделов во множественном числе ||
|| **SECTION_NAME**
[`string`](../../data-types.md) | Подпись для одного раздела ||
|| **ELEMENTS_NAME**
[`string`](../../data-types.md) | Подпись для элементов во множественном числе ||
|| **ELEMENT_NAME**
[`string`](../../data-types.md) | Подпись для одного элемента ||
|| **REST_ON**
[`string`](../../data-types.md) | Открыт ли доступ к элементам списка через методы REST 3.0 [iblock.element.*](../../iblock/index.md) ||
|| **FULLTEXT_INDEX**
[`string`](../../data-types.md) | Включен ли полнотекстовый индекс для элементов ||
|| **EXTERNAL_ID**
[`string`](../../data-types.md) | Внешний код списка, совпадает с `XML_ID` ||
|| **LANG_DIR**
[`string`](../../data-types.md) | Папка сайта, к которому привязан список, например `/` ||
|| **SERVER_NAME**
[`string`](../../data-types.md) | Доменное имя сайта, к которому привязан список. `null`, если не задано ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Нет прав для просмотра и редактирования списка."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | Возможные причины:
- не передан `IBLOCK_TYPE_ID` или передан тип, который не зарегистрирован в модуле «Универсальные списки»
- список с переданным `IBLOCK_ID` не существует или относится к другому типу
- для типа `lists_socnet` не передан `SOCNET_GROUP_ID`
- `SOCNET_GROUP_ID` передан для типа `lists` или `bitrix_processes`
- у пользователя нет права на чтение списка ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | Передан `IBLOCK_ID`, а в группе из `SOCNET_GROUP_ID` выключен инструмент «Списки». Без `IBLOCK_ID` в этом случае метод возвращает ошибку «Нет прав для просмотра и редактирования списка.» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы из `SOCNET_GROUP_ID` или группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-add.md)
- [{#T}](./lists-update.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
- [{#T}](../fields/lists-field-get.md)
- [{#T}](../elements/lists-element-get.md)
