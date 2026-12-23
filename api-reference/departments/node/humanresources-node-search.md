# Найти отделы humanresources.node.search

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр отделов» или «Просмотр команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.search` ищет отделы или команды по части названия. Регистр букв не важен.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../../data-types.md) | Тип элемента структуры.

Возможные значения:

- `DEPARTMENT` — отдел
- `TEAM` — команда ||
|| **name***
[`string`](../../data-types.md) | Название отдела или команды либо любая его часть ||
|| **parentId**
[`integer`](../../data-types.md) | Идентификатор отдела или команды, где нужно искать. Без него метод ищет по всей структуре компании. В поиск попадают сам отдел или команда и дочерние на всех уровнях. Если отдела или команды с таким `id` нет, метод вернет пустой список.

Идентификатор можно получить методом [humanresources.node.list](./humanresources-node-list.md) ||
|| **pagination**
[`object`](../../data-types.md) | Ограничение количества результатов. [Описание объекта](#pagination) ||
|#

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Сколько записей вернуть. По умолчанию `50`, максимум `200` ||
|#

Получить следующую страницу нельзя: с параметрами `page` и `offset` метод вернет те же записи.

Если записей пришло столько же, сколько указано в `limit`, результатов может быть больше. Увеличьте `limit` до `200`, уточните `name` или задайте `parentId`.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.search`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Продажи","parentId":1,"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.search
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Продажи","parentId":1,"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.search
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeSearchResult = {
      items: NodeItem[]
    }
    type NodeItem = {
      id: number
      name: string
      type: string
      structureId: number
      parentId: number
      description: string
      accessCode: string
      userCount: number
      colorName: string | null
      xmlId: string | null
      createdAt: ISODate | null
      updatedAt: ISODate | null
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeSearchResult>({
        method: 'humanresources.node.search',
        params: {
          type: 'DEPARTMENT',
          name: 'Sales',
          parentId: 1,
          pagination: {
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Found departments:', result.items.length, result.items)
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
      async function searchNodes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.search',
            params: {
              type: 'DEPARTMENT',
              name: 'Sales',
              parentId: 1,
              pagination: {
                limit: 20,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Found departments:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchNodes)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    pagination = {
        "limit": 20,
    }

    try:
        bitrix_response = client.humanresources.node.search(
            type='DEPARTMENT',
            name='Продажи',
            parent_id=1,
            pagination=pagination,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.search',
                [
                    'type' => 'DEPARTMENT',
                    'name' => 'Продажи',
                    'parentId' => 1,
                    'pagination' => [
                        'limit' => 20,
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error searching departments: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.search',
        {
            type: 'DEPARTMENT',
            name: 'Продажи',
            parentId: 1,
            pagination: {
                limit: 20
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.search',
        [
            'type' => 'DEPARTMENT',
            'name' => 'Продажи',
            'parentId' => 1,
            'pagination' => [
                'limit' => 20
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.search", b24.Params{
    	"type":     "DEPARTMENT",
    	"name":     "Продажи",
    	"parentId": 1,
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.search: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	ParentID    b24.ID `json:"parentId"`
    	Description string `json:"description"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "type": "DEPARTMENT",
        "name": "Продажи",
        "parentId": 1,
        "pagination": {"limit": 20}
    });
    let result: Value = client.call_json("humanresources.node.search", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 12,
                "name": "Продажи B2B",
                "type": "DEPARTMENT",
                "structureId": 1,
                "parentId": 1,
                "description": "Работа с корпоративными клиентами",
                "accessCode": "SN12",
                "userCount": 9,
                "colorName": null,
                "xmlId": null,
                "createdAt": null,
                "updatedAt": null
            }
        ]
    },
    "time": {
        "start": 1780399800,
        "finish": 1780399800.314519,
        "duration": 0.31451892852783203,
        "processing": 0.2811400890350342,
        "date_start": "2026-06-02T14:30:00+03:00",
        "date_finish": "2026-06-02T14:30:00+03:00",
        "operating_reset_at": 1780400400,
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
[`array`](../../data-types.md) | Найденные отделы или команды, которые пользователь может просматривать [(подробное описание)](#items). Если ничего не найдено — `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор отдела или команды ||
|| **name**
[`string`](../../data-types.md) | Название отдела или команды ||
|| **type**
[`string`](../../data-types.md) | Тип элемента структуры: `DEPARTMENT` — отдел, `TEAM` — команда ||
|| **structureId**
[`integer`](../../data-types.md) | Идентификатор структуры компании ||
|| **parentId**
[`integer`](../../data-types.md) | Идентификатор родительского отдела или команды. У корневого отдела — `0` ||
|| **description**
[`string`](../../data-types.md) | Описание отдела или команды. Если не задано — пустая строка ||
|| **accessCode**
[`string`](../../data-types.md) | Код, которым отдел или команду обозначают при выдаче прав доступа, например `D1` или `SN12` ||
|| **userCount**
[`integer`](../../data-types.md) | Количество пользователей в отделе или команде без учета дочерних ||
|| **colorName**
[`string`](../../data-types.md) | Цвет команды. Если не задан — `null` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор. Метод всегда возвращает `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Дата и время создания. Метод всегда возвращает `null` ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Дата и время последнего обновления. Метод всегда возвращает `null` ||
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
                "message": "Parameter \"name\" is required.",
                "field": "MISSING_NAME"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В ключе `field` объекта `validation` приходит код причины, а не имя параметра.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_NAME` | Parameter "name" is required. | Передайте в `name` непустую строку ||
|| `MISSING_TYPE` | Parameter "type" is required. | Передайте `type` со значением `DEPARTMENT` или `TEAM` ||
|| `INVALID_TYPE` | Invalid "type" value. Allowed: DEPARTMENT, TEAM. | Используйте `DEPARTMENT` для отдела или `TEAM` для команды ||
|#

#### Ошибки пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `limit` | Не удается распознать параметр пагинации `#PAGE#` | Передайте в `limit` число от `1` до `200` ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Проверьте scope `humanresources` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-list.md)
- [{#T}](./humanresources-node-children.md)
- [{#T}](./index.md)
