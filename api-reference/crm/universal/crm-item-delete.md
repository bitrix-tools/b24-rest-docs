# Удалить элемент crm.item.delete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Кто может выполнять метод: любой пользователь с правом «удаление» элементов объекта CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.delete](../rest-v3/items/crm-entity-delete-rest-v3.md). Для документов CRM и документов КЭДО аналога в REST 3.0 пока нет, для них используйте этот метод.

{% endnote %}

Метод `crm.item.delete` удаляет элемент объекта CRM по идентификатору элемента и идентификатору типа объекта.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId***
[`integer`](../../data-types.md) | Идентификатор [системного](../data-types.md#object_type) или [пользовательского типа](./user-defined-object-types/index.md), чей элемент мы хотим удалить.

Поддерживаемые системные типы: лид — `1`, сделка — `2`, контакт — `3`, компания — `4`, предложение — `7`, счет — `31`, документ CRM — `36`, документ КЭДО — `39`. Для остальных типов, например для старого счета `5`, метод возвращает ошибку `ENTITY_TYPE_NOT_SUPPORTED`. Все типы приведены в [справочнике типов объектов CRM](../data-types.md#object_type). Идентификатор `entityTypeId` смарт-процесса можно узнать методом [crm.type.list](./user-defined-object-types/crm-type-list.md) ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор элемента, который нужно удалить.

Можно получить методом [`crm.item.list`](./crm-item-list.md) или при создании элемента [`crm.item.add`](./crm-item-add.md) ||
|#


## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Удалить элемент с `id = 1` смарт-процесса с `entityTypeId = 1268`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":1268,"id":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":1268,"id":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.delete
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<never[]>({
        method: 'crm.item.delete',
        params: {
          entityTypeId: 1268,
          id: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Item deleted successfully', result)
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
      async function deleteItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.delete',
            params: {
              entityTypeId: 1268,
              id: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Item deleted successfully', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.delete(
            entity_type_id=1268,
            bitrix_id=1,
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
                'crm.item.delete',
                [
                    'entityTypeId' => 1268,
                    'id'           => 1,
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
            'crm.item.delete',
            {
                entityTypeId: 1268,
                id: 1,
            },
            (result) => {
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.delete',
        [
            'entityTypeId' => 1268,
            'id' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.item.delete", b24.Params{
    	"entityTypeId": 1268,
    	"id":           1,
    })
    if err != nil {
    	return fmt.Errorf("crm.item.delete: %w", err)
    }

    // Ответ — список; разберите его в структуру под форму ответа ниже.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"entityTypeId": 1268, "id": 1});
    let result: Value = client.call_json("crm.item.delete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [],
    "time": {
        "start": 1721657688.755373,
        "finish": 1721657689.65017,
        "duration": 0.8947970867156982,
        "processing": 0.6092040538787842,
        "date_start": "2024-07-22T16:14:48+02:00",
        "date_finish": "2024-07-22T16:14:49+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Корневой элемент ответа.

Возвращает пустой массив `[]` в случае успеха ||
|| **time**
[`time`](../../data-types.md) | Информация о времени выполнения запроса ||
|#


## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "NOT_FOUND",
    "error_description": "Элемент не найден"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `allowed_only_intranet_user` | Действие разрешено только интранет-пользователям | Пользователь не является интранет-пользователем ||
|| `400` | `ENTITY_TYPE_NOT_SUPPORTED` | Сущность CRM Счёт (старая версия) не поддерживается | Передан `entityTypeId` типа, с которым методы `crm.item.*` не работают. Название типа в тексте ошибки зависит от `entityTypeId`, для несуществующего типа оно пустое ||
|| `400` | `NOT_FOUND` | Смарт-процесс не найден | Смарт-процесса с переданным `entityTypeId` нет ||
|| `400` | `NOT_FOUND` | Элемент не найден | Элемент с переданным `id` типа `entityTypeId` не существует ||
|| `400` | `ACCESS_DENIED` | Доступ запрещен | У пользователя нет прав на удаление элемента ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан обязательный параметр `id` или `entityTypeId`. Имя параметра указано в фигурных скобках ||
|#

{% include [системные ошибки](./../../../_includes/system-errors.md) %}


## Продолжите изучение

- [{#T}](crm-item-add.md)
- [{#T}](crm-item-update.md)
- [{#T}](crm-item-get.md)
- [{#T}](crm-item-list.md)
- [{#T}](crm-item-fields.md)
- [{#T}](./object-fields.md)
