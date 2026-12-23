# Удалить связь записи таймлайна с элементом CRM crm.timeline.bindings.unbind

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: `пользователь с правом на изменение элемента CRM, с которым связана запись`

Метод `crm.timeline.bindings.unbind` удаляет связь записи таймлайна с элементом CRM. После этого запись перестает показываться в таймлайне указанного элемента, но сама она не удаляется.

{% note info "" %}

Метод удаляет только одну связь — ту, которая точно совпала по `OWNER_ID`, `ENTITY_TYPE` и `ENTITY_ID`. Если такой связи нет, метод возвращает ошибку `Not found.`, поэтому перед удалением проверяйте связи методом [crm.timeline.bindings.list](./crm-timeline-bindings-list.md).

Удалить можно и ту связь, которая появилась автоматически, — тогда запись пропадет из таймлайна этого элемента.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Значения полей (подробное описание приведено [ниже](#parametr-fields)) для удаления связи записи таймлайна с элементом CRM в виде структуры:

```js
fields: {
    "OWNER_ID": 1110,
    "ENTITY_ID": 10,
    "ENTITY_TYPE": "deal",
},
```
 ||
|#

### Параметр fields {#parametr-fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **OWNER_ID***
[`integer`](../../../data-types.md) | Идентификатор записи таймлайна. Возьмите его из ответа метода [crm.timeline.comment.add](../comments/crm-timeline-comment-add.md) или [crm.timeline.logmessage.add](../logmessage/crm-timeline-logmessage-add.md) либо получите из списка методом [crm.timeline.comment.list](../comments/crm-timeline-comment-list.md) или [crm.timeline.logmessage.list](../logmessage/crm-timeline-logmessage-list.md) ||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Идентификатор элемента CRM, с которым связана запись таймлайна ||
|| **ENTITY_TYPE***
[`string`](../../../data-types.md) | Символьный код типа объекта CRM `entityTypeName`, с которым связана запись таймлайна. Регистр значения не важен. Возможные значения:
- `lead` — лид
- `deal` — сделка
- `contact` — контакт
- `company` — компания
- `quote` — предложение
- `smart_invoice` — счет
- `order` — заказ
- `activity` — дело
- `invoice` — счет в старом формате
- `order_payment` — оплата заказа
- `order_shipment` — отгрузка заказа
- `dynamic_<entityTypeId>` — элемент смарт-процесса, например `dynamic_128`

Как устроены символьные коды типов, описано в разделе [Тип объекта CRM](../../data-types.md#object_type). Подходят не все коды из этой таблицы: код реквизитов `requisite` метод не принимает.

Если код типа не поддерживается или смарт-процесса с таким `entityTypeId` в Битрикс24 нет, метод возвращает ошибку `ENTITY_TYPE is not defined or invalid.` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"OWNER_ID":1110,"ENTITY_ID":10,"ENTITY_TYPE":"deal"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.bindings.unbind
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"OWNER_ID":1110,"ENTITY_ID":10,"ENTITY_TYPE":"deal"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.bindings.unbind
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.timeline.bindings.unbind',
        params: {
          fields: {
            OWNER_ID: 1110,
            ENTITY_ID: 10,
            ENTITY_TYPE: 'deal',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Unbind result:', result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@2/dist/umd/index.min.js"></script>
    <script>
      async function unbindTimelineBinding() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.bindings.unbind',
            params: {
              fields: {
                OWNER_ID: 1110,
                ENTITY_ID: 10,
                ENTITY_TYPE: 'deal',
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
          console.info('Unbind result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', unbindTimelineBinding)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.bindings.unbind(
            fields={
                "OWNER_ID": 1110,
                "ENTITY_ID": 10,
                "ENTITY_TYPE": "deal",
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

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.timeline.bindings.unbind',
                [
                    'fields' => [
                        'OWNER_ID'    => 1110,
                        'ENTITY_ID'   => 10,
                        'ENTITY_TYPE' => 'deal',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error unbinding timeline: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.timeline.bindings.unbind",
        {
            fields: {
                "OWNER_ID": 1110,
                "ENTITY_ID": 10,
                "ENTITY_TYPE": "deal",
            },
        },
        result => {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.timeline.bindings.unbind',
        [
            'fields' => [
                'OWNER_ID' => 1110,
                'ENTITY_ID' => 10,
                'ENTITY_TYPE' => 'deal',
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
    res, err := client.Core().Call(ctx, "crm.timeline.bindings.unbind", b24.Params{
    	"fields": b24.Params{
    		"OWNER_ID":    1110,
    		"ENTITY_ID":   10,
    		"ENTITY_TYPE": "deal",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.timeline.bindings.unbind: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {"OWNER_ID": 1110, "ENTITY_ID": 10, "ENTITY_TYPE": "deal"}
    });
    let result: Value = client.call_json("crm.timeline.bindings.unbind", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1712132792.910734,
        "finish": 1712132793.530359,
        "duration": 0.6196250915527344,
        "processing": 0.032338857650756836,
        "date_start": "2024-04-03T10:26:32+02:00",
        "date_finish": "2024-04-03T10:26:33+02:00",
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
[`boolean`](../../../data-types.md) | Возвращает `true`, если связь удалена.

Возвращает `false`, если у пользователя нет права на изменение элемента CRM из `ENTITY_ID` или связь не удалось удалить. HTTP-статус ответа при этом остается `200`, объект `error` не возвращается ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "OWNER_ID is not defined or invalid."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | OWNER_ID is not defined or invalid. | Не передан обязательный параметр `OWNER_ID`, передано нечисловое значение или число меньше единицы ||
|| `400` | Пустое значение | ENTITY_ID is not defined or invalid. | Не передан обязательный параметр `ENTITY_ID`, передано нечисловое значение или число меньше единицы ||
|| `400` | Пустое значение | ENTITY_TYPE is not defined or invalid. | Не передан обязательный параметр `ENTITY_TYPE`, передан код типа, который метод не поддерживает, или смарт-процесса с таким `entityTypeId` нет ||
|| `400` | Пустое значение | Not found. | Связи с такими `OWNER_ID`, `ENTITY_TYPE` и `ENTITY_ID` нет ||
|| `400` | `ERROR_ARGUMENT` | Wrong params. | Параметр `fields` передан не объектом ||
|#

При отказе по правам метод возвращает `false`, а не ошибку.

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-timeline-bindings-bind.md)
- [{#T}](./crm-timeline-bindings-list.md)
- [{#T}](./crm-timeline-bindings-fields.md)
- [{#T}](./index.md)
