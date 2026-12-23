# Удалить универсальный список lists.delete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24, пользователь с правом управлять списками этого типа или с правом «Полный доступ» к списку

Метод `lists.delete` удаляет универсальный список вместе с его элементами, разделами и полями.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Идентификатор типа инфоблока, к которому относится список.

Стандартные типы:
- `lists` — универсальные списки
- `bitrix_processes` — процессы
- `lists_socnet` — списки рабочих групп и проектов

Тип должен совпадать с типом списка. В коробочной версии можно указать произвольный существующий тип инфоблоков, тогда доступ определяется правами пользователя на инфоблок.

Тип списка можно получить методом [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Идентификатор списка. Обязателен, если не передан `IBLOCK_CODE`.

Идентификатор можно получить из результата метода [lists.add](./lists-add.md) или методом [lists.get](./lists-get.md) ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Символьный код списка. Обязателен, если не передан `IBLOCK_ID`.

Код можно получить методом [lists.get](./lists-get.md).

Если переданы оба параметра, они должны относиться к одному списку ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта, к которой относится список типа `lists_socnet`. Если передать другую группу, метод вернет ошибку доступа.

Для типов `lists` и `bitrix_processes` не передавайте параметр.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|#

{% note warning "" %}

Удаление необратимо. Метод выполняет удаление в транзакции, но при удалении списка удаляются служебные таблицы его данных, и это фиксирует изменения в базе. Поэтому если при удалении возникла ошибка, часть данных списка может быть уже удалена.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.delete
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
        method: 'lists.delete',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 253,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('List deleted successfully:', result)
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
      async function deleteList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.delete',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 253,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('List deleted successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.delete(
            iblock_type_id="lists",
            iblock_id=253,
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
                'lists.delete',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 253
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error deleting list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'lists.delete',
      {
         IBLOCK_TYPE_ID: 'lists',
         IBLOCK_ID: 253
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
        'lists.delete',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 253
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "lists.delete", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      253,
    })
    if err != nil {
    	return fmt.Errorf("lists.delete: %w", err)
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
    let params = json!({"IBLOCK_TYPE_ID": "lists", "IBLOCK_ID": 253});
    let result: Value = client.call_json("lists.delete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1796745511,
        "finish": 1796745512.059698,
        "duration": 1.0596981048583984,
        "processing": 1,
        "date_start": "2026-12-08T18:58:31+03:00",
        "date_finish": "2026-12-08T18:58:32+03:00",
        "operating_reset_at": 1796746111,
        "operating": 0.12390303611755371
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если список удален. После удаления [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) возвращает для этого `IBLOCK_ID` значение `null` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_IBLOCK_NOT_FOUND",
    "error_description": "Iblock not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с таким `IBLOCK_ID` или `IBLOCK_CODE` не найден, уже удален или `IBLOCK_ID` и `IBLOCK_CODE` относятся к разным спискам ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка либо `SOCNET_GROUP_ID` передан для списка не типа `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права удалять список или в `SOCNET_GROUP_ID` передана не та группа, к которой относится список ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе из `SOCNET_GROUP_ID` выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_NOT_FOUND` | Unknown error | Удаление не выполнено, например его отменил обработчик события модуля «Информационные блоки» ||
|| `400` | `0` | Internal error deleting list. Try deleting again. | Ошибка базы данных при удалении списка. Повторите запрос ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-add.md)
- [{#T}](./lists-update.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-get-iblock-type-id.md)
