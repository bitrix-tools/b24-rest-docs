# Удалить связь дела с элементом CRM crm.activity.binding.delete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом редактирования элемента CRM, от которого отвязывают дело

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.activity.binding.unbind](../../../rest-v3/activities/crm-activity-binding-unbind-rest-v3.md).

{% endnote %}

Метод `crm.activity.binding.delete` удаляет связь дела с элементом CRM. Дело пропадет из таймлайна этого элемента.

Если дело привязано только к одному элементу, удалить эту связь нельзя. Перенести единственную связь на элемент того же типа можно методом [crm.activity.binding.move](./crm-activity-binding-move.md). Чтобы перенести дело на элемент другого типа, сначала привяжите его к новому элементу методом [crm.activity.binding.add](./crm-activity-binding-add.md), потом удалите старую связь.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **activityId***
[`integer`](../../../../data-types.md) | Целочисленный идентификатор дела в таймлайне, например `999`.

Получить идентификатор можно методом [crm.activity.list](../activity-base/crm-activity-list.md) ||
|| **entityTypeId***
[`integer`](../../../../data-types.md) | [Целочисленный идентификатор типа объекта CRM](../../../data-types.md#object_type), от которого нужно отвязать дело, например `2` для сделки ||
|| **entityId***
[`integer`](../../../../data-types.md) | Целочисленный идентификатор элемента CRM, от которого нужно отвязать дело, например `1`.

Получить идентификатор можно методом [crm.activity.binding.list](./crm-activity-binding-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"activityId":999, "entityTypeId":2, "entityId": 1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.activity.binding.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"activityId":999, "entityTypeId":2, "entityId": 1, "auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.activity.binding.delete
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
        method: 'crm.activity.binding.delete',
        params: {
          activityId: 999, // activity ID
          entityTypeId: 2, // CRM object type ID
          entityId: 1, // CRM element ID
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Binding deleted:', result)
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
      async function deleteActivityBinding() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.activity.binding.delete',
            params: {
              activityId: 999, // activity ID
              entityTypeId: 2, // CRM object type ID
              entityId: 1, // CRM element ID
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Binding deleted:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteActivityBinding)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.activity.binding.delete(
            activity_id=999,
            entity_type_id=2,
            entity_id=1,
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
                'crm.activity.binding.delete',
                [
                    'activityId'   => 999, // ID дела
                    'entityTypeId' => 2, // ID типа объекта CRM
                    'entityId'     => 1 // ID элемента CRM
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Результат: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Ошибка: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'crm.activity.binding.delete',
        {
            activityId: 999, // ID дела
            entityTypeId: 2, // ID типа объекта CRM
            entityId: 1 // ID элемента CRM
        },
        function(result) {
            if (result.error()) {
                console.error('Ошибка:', result.error());
            } else {
                console.log('Результат:', result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.activity.binding.delete',
        [
            'activityId' => 999, // ID дела
            'entityTypeId' => 2, // ID типа объекта CRM
            'entityId' => 1 // ID элемента CRM
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.activity.binding.delete", b24.Params{
    	"activityId":   999,
    	"entityTypeId": 2,
    	"entityId":     1,
    })
    if err != nil {
    	return fmt.Errorf("crm.activity.binding.delete: %w", err)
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
    let params = json!({"activityId": 999, "entityTypeId": 2, "entityId": 1});
    let result: Value = client.call_json("crm.activity.binding.delete", &params).await?;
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
        "operating_reset_at": 1712133392,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../../data-types.md) | Результат операции. Возвращает `true`, если связь удалена ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "LAST_BINDING_CANNOT_BE_DELETED",
    "error_description": "Нельзя удалять единственную привязку дела к сущности"
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {entityId} | Не передан обязательный параметр `activityId`, `entityTypeId` или `entityId`. В описании указано имя параметра ||
|| `400` | `100` | Invalid value {abc} to match with parameter {activityId}. Should be value of type int. | Значение параметра не целое число. В описании указано имя параметра ||
|| `400` | `NOT_FOUND` | Элемент не найден | Дело с идентификатором `activityId` не найдено ||
|| `400` | `ACCESS_DENIED` | Доступ запрещен | У пользователя нет права редактирования элемента CRM ||
|| `400` | `BINDING_NOT_FOUND` | Дело не привязано к этой сущности | Дело не привязано к указанному элементу CRM ||
|| `400` | `LAST_BINDING_CANNOT_BE_DELETED` | Нельзя удалять единственную привязку дела к сущности | Связь с указанным элементом — единственная у дела ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-activity-binding-add.md)
- [{#T}](./crm-activity-binding-move.md)
- [{#T}](./crm-activity-binding-list.md)
- [{#T}](../../../../../tutorials/crm/how-to-edit-crm-objects/how-to-move-activity-between-objects.md)
- [{#T}](./index.md)
