# Объединить дубликаты crm.entity.mergeBatch

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Кто может выполнять метод: пользователь с правами на чтение и изменение главного элемента и на чтение и удаление остальных объединяемых элементов

Метод `crm.entity.mergeBatch` объединяет несколько элементов в один. 

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **params***
[`object`](../../data-types.md) | Объект с элементами для объединения [(подробное описание)](#params) ||
|#

### Параметр params {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId***
[`integer`](../../data-types.md) | Идентификатор [типа объекта CRM](../data-types.md#object_type). Возможные значения:
- `1` — [лид](../leads/index.md)
- `2` — [сделка](../deals/index.md)
- `3` — [контакт](../contacts/index.md)
- `4` — [компания](../companies/index.md)
- `7` — [предложение](../quote/index.md)
- `31` — [счет](../universal/invoice.md)
- идентификатор конкретного типа [смарт-процесса](../universal/index.md), например `128`. Узнать его можно методами [crm.enum.ownertype](../auxiliary/enum/crm-enum-owner-type.md) и [crm.type.list](../universal/user-defined-object-types/crm-type-list.md) ||
|| **entityIds***
[`integer[]`](../../data-types.md) | Массив идентификаторов элементов, которые необходимо объединить. Передавайте не менее двух различных идентификаторов существующих элементов ||
|#

### Особенности работы метода

Объединять можно только элементы одного типа: лид с лидом, контакт с контактом, элемент смарт-процесса с ID 128 c элементом смарт-процесса с ID 128.

Полное автоматическое объединение доступно в нескольких случаях: 
- элементы идентичны друг другу
- элементы не идентичны, но разница в значениях полей не требует ручной обработки. Например, в одном элементе поле заполнено, а в другом это же поле пустое — будет сохранено значение из заполненного поля

Ненайденные идентификаторы исключаются из объединения. Главным становится первый из оставшихся элементов: в него переносится информация из других элементов. Остальные найденные элементы будут удалены после успешного объединения.

Права проверяются по каждому элементу отдельно. Для главного элемента нужны права на чтение и изменение, для остальных — на чтение и удаление. Администратору права не проверяют.

#### Ручное объединение при конфликте

Если метод возвращает статус `CONFLICT`, продолжить объединение можно вручную в интерфейсе Битрикс24 по ссылке:

- Контакты: `/crm/contact/merge/?id=1,2,3`
- Компании: `/crm/company/merge/?id=1,2,3`
- Лиды: `/crm/lead/merge/?id=1,2,3`
- Сделки: `/crm/deal/merge/?id=1,2,3`
  
Параметр `id` содержит идентификаторы объединяемых элементов через запятую.  

- Счета: `/crm/type/31/merge/?id[]=1&id[]=2`
- Предложения: `/crm/type/7/merge/?id[]=1&id[]=2`
- Смарт-процессы: `/crm/type/128/merge/?id[]=1&id[]=2`

Параметр `id[]` содержит идентификаторы объединяемых элементов, переданные в виде повторяющегося параметра.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"params":{"entityTypeId":3,"entityIds":[100,101,102]}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.entity.mergeBatch
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"auth":"**put_access_token_here**","params":{"entityTypeId":3,"entityIds":[100,101,102]}}' \
         https://**put_your_bitrix24_address**/rest/crm.entity.mergeBatch
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MergeBatchResult = {
      STATUS: 'SUCCESS' | 'CONFLICT' | 'ERROR' | 'NOT_FOUND'
      ENTITY_IDS?: number[]
    }

    try {
      const response = await $b24.actions.v2.call.make<MergeBatchResult>({
        method: 'crm.entity.mergeBatch',
        params: {
          params: {
            entityTypeId: 3,
            entityIds: [100, 101, 102],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Merge status:', result.STATUS)
        if (result.STATUS === 'SUCCESS') {
          console.info('Entity IDs in merge request:', result.ENTITY_IDS)
        } else {
          console.warn('Merge not completed:', result.STATUS)
        }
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
      async function mergeEntities() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.entity.mergeBatch',
            params: {
              params: {
                entityTypeId: 3,
                entityIds: [100, 101, 102],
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
          console.info('Merge status:', result.STATUS)
          if (result.STATUS === 'SUCCESS') {
            console.info('Entity IDs in merge request:', result.ENTITY_IDS)
          } else {
            console.warn('Merge not completed:', result.STATUS)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', mergeEntities)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.entity.merge_batch(
            params={
                "entityTypeId": 3,
                "entityIds": [
                    100,
                    101,
                    102,
                ],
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
                'crm.entity.mergeBatch',
                [
                    'params' => [
                        'entityTypeId' => 3,
                        'entityIds'    => [100, 101, 102]
                    ]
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
        'crm.entity.mergeBatch',
        {
            params: {
                entityTypeId: 3,
                entityIds: [100, 101, 102]
            }
        },
        function(result) {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.entity.mergeBatch',
        [
            'params' => [
                'entityTypeId' => 3,
                'entityIds' => [100, 101, 102]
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
    res, err := client.Core().Call(ctx, "crm.entity.mergeBatch", b24.Params{
    	"params": b24.Params{
    		"entityTypeId": 3,
    		"entityIds":    []int{100, 101, 102},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.entity.mergeBatch: %w", err)
    }

    var item struct {
    	Status string `json:"STATUS"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Status)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"params": {"entityTypeId": 3, "entityIds": [100, 101, 102]}});
    let result: Value = client.call_json("crm.entity.mergeBatch", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "STATUS": "SUCCESS",
        "ENTITY_IDS": [101, 102]
    },
    "time": {
        "start": 1750754639.300838,
        "finish": 1750754641.350269,
        "duration": 2.049431085586548,
        "processing": 2.0271031856536865,
        "date_start": "2025-06-24T11:43:59+03:00",
        "date_finish": "2025-06-24T11:44:01+03:00",
        "operating_reset_at": 1750755239,
        "operating": 0
    }
}

```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Результат объединения [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **STATUS**
[`string`](../../data-types.md) | Статус выполнения операции. Возможные значения:
- `SUCCESS` — объединение прошло успешно
- `CONFLICT` — возник конфликт данных, автоматическое объединение невозможно
- `ERROR` — произошла [ошибка](#errors)
- `NOT_FOUND` — главный элемент не найден при повторной проверке перед объединением ||
|| **ENTITY_IDS**
[`integer[]`](../../data-types.md) | Идентификаторы найденных элементов, переданных для объединения с главным элементом. Повтор главного ID может попасть в `ENTITY_IDS` без удаления элемента; при `NOT_FOUND` поле отсутствует ||
|#

## Обработка ошибок

HTTP-статус: **400** 

```json
{
    "error": "0",
    "error_description": "The parameter entityTypeId is required."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок {#errors}

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | `Access denied.` | Пользователь не авторизован для работы с CRM ||
|| `400` | `0` | `The parameter entityTypeId is required.` | Не указан обязательный параметр `entityTypeId` ||
|| `400` | `0` | `The parameter entityIds does not contains valid elements.` | Передан пустой массив `entityIds` или среди переданных идентификаторов не найдены элементы для объединения ||
|| `400` | `0` | `The parameter entityIds must contains at least two elements.` | Для объединения требуется минимум два элемента ||
|| `400` | `OWNER_NOT_FOUND` | `Owner was not found` | Не найден тип объекта CRM с указанным `entityTypeId` ||
|| `400` | `0` | `Internal server error.` | Внутренняя ошибка, в том числе при неподдерживаемом типе объекта ||
|| `400` | `0` | Локализованное сообщение `CRM_FEATURE_RESTRICTION_ERROR` | Ограничение тарифа ||
|#

{% include [системные ошибки](./../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-duplicate-find-by-comm.md)
- [{#T}](./volatile-type/index.md)
- [{#T}](../rest-v3/items/crm-entity-duplicate-merge-rest-v3.md)
