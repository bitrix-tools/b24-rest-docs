# Добавить связь дела с элементом CRM crm.activity.binding.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом редактирования элемента CRM, к которому привязывают дело, и с правом чтения хотя бы одного элемента, к которому дело уже привязано

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.activity.binding.bind](../../../rest-v3/activities/crm-activity-binding-bind-rest-v3.md).

{% endnote %}

Метод `crm.activity.binding.add` добавляет связь дела с элементом CRM. После этого дело появится в таймлайне элемента.

В REST 3.0 связь добавляет метод [crm.activity.binding.bind](../../../rest-v3/activities/crm-activity-binding-bind-rest-v3.md): элемент передают одним объектом `parent`, а в ответе приходят связи дела.

{% note warning "Лимит" %}

По умолчанию одно дело можно привязать не больше чем к 100 элементам CRM. Если добавить связь сверх лимита, метод вернет `true`, но удалит связь с тем элементом, у которого наименьший идентификатор. Дело пропадет из таймлайна этого элемента. Удаленной может оказаться и только что добавленная связь.

Перед добавлением проверьте число связей дела методом [crm.activity.binding.list](./crm-activity-binding-list.md). Метод покажет только связи с элементами, которые пользователь может читать, поэтому число связей в его ответе может быть меньше фактического. После добавления убедитесь тем же методом, что новая связь есть в списке.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **activityId***
[`integer`](../../../../data-types.md) | Целочисленный идентификатор дела в таймлайне, например `999`.

Получить идентификатор можно методом [crm.activity.list](../activity-base/crm-activity-list.md) ||
|| **entityTypeId***
[`integer`](../../../../data-types.md) | [Целочисленный идентификатор типа объекта CRM](../../../data-types.md#object_type), к которому нужно привязать дело, например `2` для сделки ||
|| **entityId***
[`integer`](../../../../data-types.md) | Целочисленный идентификатор элемента CRM, к которому нужно привязать дело, например `1`.

Получить идентификатор можно методом [crm.item.list](../../../universal/crm-item-list.md) ||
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
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.activity.binding.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"activityId":999, "entityTypeId":2, "entityId": 1, "auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.activity.binding.add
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
        method: 'crm.activity.binding.add',
        params: {
          activityId: 999,
          entityTypeId: 2,
          entityId: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Binding added:', result)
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
      async function addActivityBinding() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.activity.binding.add',
            params: {
              activityId: 999,
              entityTypeId: 2,
              entityId: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Binding added:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addActivityBinding)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.activity.binding.add(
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
                'crm.activity.binding.add',
                [
                    'activityId'   => 999, // ID дела
                    'entityTypeId' => 2, // ID типа объекта CRM
                    'entityId'     => 1 // ID элемента CRM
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
        echo 'Error adding activity binding: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'crm.activity.binding.add',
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
        'crm.activity.binding.add',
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
    res, err := client.Core().Call(ctx, "crm.activity.binding.add", b24.Params{
    	"activityId":   999,
    	"entityTypeId": 2,
    	"entityId":     1,
    })
    if err != nil {
    	return fmt.Errorf("crm.activity.binding.add: %w", err)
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
    let result: Value = client.call_json("crm.activity.binding.add", &params).await?;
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
[`boolean`](../../../../data-types.md) | Результат операции. Возвращает `true`, если Битрикс24 обновил связи дела. При превышении лимита `true` не гарантирует, что новая связь сохранилась ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "NOT_FOUND",
    "error_description": "Элемент не найден"
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {entityId} | Не передан обязательный параметр `activityId`, `entityTypeId` или `entityId`. В описании указано имя параметра ||
|| `400` | `100` | Invalid value {abc} to match with parameter {activityId}. Should be value of type int. | Значение параметра не целое число. В описании указано имя параметра ||
|| `400` | `NOT_FOUND` | Элемент не найден | Дело с идентификатором `activityId` не найдено. Ошибка возникает и для несуществующего элемента CRM ||
|| `400` | `ACCESS_DENIED` | Доступ запрещен | У пользователя нет права редактирования элемента CRM или он не может читать ни одного элемента, к которому дело уже привязано ||
|| `400` | `ACTIVITY_IS_ALREADY_BOUND` | Дело уже привязано к этой сущности | Дело уже привязано к этому элементу CRM ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-activity-binding-move.md)
- [{#T}](./crm-activity-binding-list.md)
- [{#T}](./crm-activity-binding-delete.md)
- [{#T}](../../../../../tutorials/crm/how-to-edit-crm-objects/how-to-move-activity-between-objects.md)
- [{#T}](../../../rest-v3/activities/crm-activity-binding-bind-rest-v3.md)
- [{#T}](./index.md)
