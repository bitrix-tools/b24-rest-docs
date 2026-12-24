# Обновить статус sale.status.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `sale.status.update` обновляет статус заказа или доставки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_status.id`](../data-types.md#sale_status) | Символьный идентификатор статуса. Получить идентификаторы можно методом [sale.status.list](./sale-status-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для обновления статуса [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../../data-types.md) | Тип статуса:
- `O` — статус заказа
- `D` — статус доставки

Параметр обязателен, даже если тип не меняется. В этом случае передайте текущий тип статуса ||
|| **notify**
[`string`](../../data-types.md) | Индикатор того, нужно ли отправлять почтовое уведомление пользователю, когда заказ или доставка переходят в этот статус.

Возможные значения:
- `Y` — оповещать
- `N` — не оповещать
 ||
|| **sort**
[`integer`](../../data-types.md) | Сортировка ||
|| **color**
[`string`](../../data-types.md) | HEX-код цвета статуса (например, `#FF0000`) ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний код статуса.

Может использоваться для синхронизации со статусом заказа или доставки по идентификатору во внешней системе
||
|#

Поля, которые не переданы в `fields`, сохраняют прежние значения. Идентификатор статуса изменить нельзя.

Пример ниже меняет тип статуса с `O` на `D`. Сменить тип можно, только если статус не используется:

- статус заказа `O` — нет заказов с этим статусом
- статус доставки `D` — нет отгрузок с этим статусом

У системных статусов `N`, `F`, `DN` и `DF` тип сменить нельзя.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"MS","fields":{"type":"D","notify":"N","sort":100,"color":"#00FF00","xmlId":"updatedXmlId"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.status.update
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"MS","fields":{"type":"D","notify":"N","sort":100,"color":"#00FF00","xmlId":"updatedXmlId"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.status.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StatusUpdateResult = {
      status: {
        color: string | null
        id: string
        notify: string
        sort: number | null
        type: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<StatusUpdateResult>({
        method: 'sale.status.update',
        params: {
          id: 'MS',
          fields: {
            type: 'D',
            notify: 'N',
            sort: 100,
            color: '#00FF00',
            xmlId: 'updatedXmlId',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.status)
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
      async function updateStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.status.update',
            params: {
              id: 'MS',
              fields: {
                type: 'D',
                notify: 'N',
                sort: 100,
                color: '#00FF00',
                xmlId: 'updatedXmlId',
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
          console.info(result.status)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateStatus)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "type": "D",
        "notify": "N",
        "sort": 100,
        "color": "#00FF00",
        "xmlId": "updatedXmlId",
    }

    try:
        bitrix_response = client.sale.status.update(
            bitrix_id='MS',
            fields=fields,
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
                'sale.status.update',
                [
                    'id' => 'MS',
                    'fields' => [
                        'type'   => 'D',
                        'notify' => 'N',
                        'sort'   => 100,
                        'color'  => '#00FF00',
                        'xmlId'  => 'updatedXmlId',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Нужная вам логика обработки данных
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating sale status: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.status.update', {
            id: 'MS',
            fields: {
                type: 'D',
                notify: 'N',
                sort: 100,
                color: '#00FF00',
                xmlId: 'updatedXmlId',
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call('sale.status.update', [
        'id' => 'MS',
        'fields' => [
            'type' => 'D',
            'notify' => 'N',
            'sort' => 100,
            'color' => '#00FF00',
            'xmlId' => 'updatedXmlId',
        ]
    ]);

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.status.update", b24.Params{
    	"id": "MS",
    	"fields": b24.Params{
    		"type":   "D",
    		"notify": "N",
    		"sort":   100,
    		"color":  "#00FF00",
    		"xmlId":  "updatedXmlId",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.status.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "status".
    raw, ok := b24.Unwrap(res.Result, "status")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа status")
    }

    var item struct {
    	Color  string `json:"color"`
    	ID     string `json:"id"`
    	Notify string `json:"notify"`
    	Sort   int    `json:"sort"`
    	Type   string `json:"type"`
    	XmlID  string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Color, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": "MS",
        "fields": {
            "type": "D",
            "notify": "N",
            "sort": 100,
            "color": "#00FF00",
            "xmlId": "updatedXmlId"
        }
    });
    let result: Value = client.call_json("sale.status.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "status":{
            "color":"#00FF00",
            "id":"MS",
            "notify":"N",
            "sort":100,
            "type":"D",
            "xmlId":"updatedXmlId"
        }
    },
    "time":{
        "start":1712142575.655577,
        "finish":1712142575.940234,
        "duration":0.28465700149536133,
        "processing":0.02240896224975586,
        "date_start":"2024-04-03T14:09:35+03:00",
        "date_finish":"2024-04-03T14:09:35+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **status**
[`sale_status`](../data-types.md#sale_status) | Объект с информацией об обновленном статусе. Вложен в `result` ||
|| **time**
[`time`](../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"0",
    "error_description":"Required fields: type"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `201340400001` | status is not exists | Статус с переданным идентификатором не найден ||
|| `400` | `200040300020` | Access Denied | Нет права на запись в модуль магазина ||
|| `400` | `201350000003` | Не известный тип статуса | В `type` передано значение, кроме `O` и `D` ||
|| `400` | `201350000006` | Ошибка смены типа статуса. Тип не может быть сменен | Попытка сменить тип [системного статуса](./index.md):

- статусы `F` и `N` всегда имеют тип `O`
- статусы `DF` и `DN` всегда имеют тип `D`
||
|| `400` | `201350000007` | Ошибка смены типа статуса. Для данного типа есть связанные заказы | Попытка сменить тип статуса заказа, который установлен у заказов ||
|| `400` | `201350000008` | Ошибка смены типа статуса. Для данного типа есть связанные отгрузки | Попытка сменить тип статуса доставки, который установлен у отгрузок ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `0` | Required fields: type | Не передано обязательное поле `type` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-status-add.md)
- [{#T}](./sale-status-get.md)
- [{#T}](./sale-status-list.md)
- [{#T}](./sale-status-delete.md)
- [{#T}](./sale-status-get-fields.md)
