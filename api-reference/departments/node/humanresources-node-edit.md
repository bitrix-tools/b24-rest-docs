# Обновить отдел humanresources.node.edit

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Редактирование отделов» или «Редактирование команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.edit` обновляет название, описание и цвет отдела или команды. Перенести отдел или команду на новое место в структуре компании можно методом [humanresources.node.move](./humanresources-node-move.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор отдела или команды.

Идентификатор можно получить методом [humanresources.node.list](./humanresources-node-list.md) ||
|| **name**
[`string`](../../data-types.md) | Новое название отдела или команды. Пустая строка название не изменит ||
|| **description**
[`string`](../../data-types.md) | Новое описание отдела или команды. Пустая строка удалит описание ||
|| **colorName**
[`string`](../../data-types.md) | Новый цвет команды.

Возможные значения:

- `blue` — синий
- `green` — зеленый
- `cyan` — голубой
- `orange` — оранжевый
- `purple` — фиолетовый
- `pink` — розовый

Метод не проверяет значение: другую строку он сохранит без ошибки. Пустая строка удалит цвет ||
|#

{% note info "" %}

Передайте хотя бы одно поле для изменения: `name`, `description` или `colorName`

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.edit`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":44,"name":"Отдел продаж B2B","description":"Работает с корпоративными клиентами"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.edit
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":44,"name":"Отдел продаж B2B","description":"Работает с корпоративными клиентами","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.edit
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeEditResult = {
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
      const response = await $b24.actions.v3.call.make<NodeEditResult>({
        method: 'humanresources.node.edit',
        params: {
          id: 44,
          name: 'B2B Sales Department',
          description: 'Works with corporate clients',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated node:', result.id, result.name, result.type)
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
      async function editNode() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.edit',
            params: {
              id: 44,
              name: 'B2B Sales Department',
              description: 'Works with corporate clients',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated node:', result.id, result.name, result.type)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', editNode)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.node.edit(
            bitrix_id=44,
            name='Отдел продаж B2B',
            description='Работает с корпоративными клиентами',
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
                'humanresources.node.edit',
                [
                    'id' => 44,
                    'name' => 'Отдел продаж B2B',
                    'description' => 'Работает с корпоративными клиентами',
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating department: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.edit',
        {
            id: 44,
            name: 'Отдел продаж B2B',
            description: 'Работает с корпоративными клиентами'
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
        'humanresources.node.edit',
        [
            'id' => 44,
            'name' => 'Отдел продаж B2B',
            'description' => 'Работает с корпоративными клиентами'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.edit", b24.Params{
    	"id":          44,
    	"name":        "Отдел продаж B2B",
    	"description": "Работает с корпоративными клиентами",
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.edit: %w", err)
    }

    var item struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	ParentID    b24.ID `json:"parentId"`
    	Description string `json:"description"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 44,
        "name": "Отдел продаж B2B",
        "description": "Работает с корпоративными клиентами"
    });
    let result: Value = client.call_json("humanresources.node.edit", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 44,
        "name": "Отдел продаж B2B",
        "type": "DEPARTMENT",
        "structureId": 1,
        "parentId": 1,
        "description": "Работает с корпоративными клиентами",
        "accessCode": "SN44",
        "userCount": 18,
        "colorName": null,
        "xmlId": null,
        "createdAt": "2026-05-30T09:20:15+03:00",
        "updatedAt": "2026-06-02T12:40:18+03:00"
    },
    "time": {
        "start": 1780393218,
        "finish": 1780393218.504217,
        "duration": 0.5042169094085693,
        "processing": 0.47100210189819336,
        "date_start": "2026-06-02T12:40:18+03:00",
        "date_finish": "2026-06-02T12:40:18+03:00",
        "operating_reset_at": 1780393818,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными обновленного отдела или команды ||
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
[`string`](../../data-types.md) | Код, которым отдел или команду обозначают при выдаче прав доступа, например `D1` или `SN44` ||
|| **userCount**
[`integer`](../../data-types.md) | Количество пользователей в отделе или команде без учета дочерних ||
|| **colorName**
[`string`](../../data-types.md) | Цвет команды. Если не задан — `null` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор отдела или команды. Если не задан — `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Дата и время создания отдела или команды. Метод может вернуть `null` вместо даты ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Дата и время последнего обновления отдела или команды. Метод может вернуть `null` вместо даты ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "At least one of \"name\", \"description\", \"colorName\" must be provided.",
                "field": "MISSING_FIELDS"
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
|| `MISSING_ID` | Parameter "id" is required. | Передайте идентификатор отдела или команды ||
|| `MISSING_FIELDS` | At least one of "name", "description", "colorName" must be provided. | Передайте `name`, `description` или `colorName` ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что у пользователя есть право редактировать указанный отдел или команду ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Проверьте scope `humanresources` ||
|#

#### Ошибки нахождения данных

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `#ID#` не найдена | Отдела или команды с таким `id` нет. Проверьте идентификатор методом [humanresources.node.list](./humanresources-node-list.md). Если в тексте ошибки ID = `0`, в `id` передан ноль или не число ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-get.md)
- [{#T}](./humanresources-node-move.md)
- [{#T}](./humanresources-node-add.md)
- [{#T}](./index.md)
