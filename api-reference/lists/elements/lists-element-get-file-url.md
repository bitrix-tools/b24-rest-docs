# Получить путь к файлу lists.element.get.file.url

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Чтение» для нужного списка

Метод `lists.element.get.file.url` возвращает ссылки для скачивания файлов из свойства элемента типа Файл или Файл (Диск).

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
- `lists_socnet` — списки рабочих групп и проектов, нужен параметр `SOCNET_GROUP_ID`

В коробочной версии можно также указать идентификатор произвольного существующего типа инфоблоков. `IBLOCK_ID` или `IBLOCK_CODE` должен указывать на инфоблок этого типа. Доступ к операции определяется стандартными правами пользователя на инфоблок, раздел или элемент ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Идентификатор инфоблока.

Идентификатор можно получить с помощью метода [lists.get](../lists/lists-get.md) ||
|| **IBLOCK_CODE***
[`string`](../../data-types.md) | Символьный код инфоблока.

Код можно получить с помощью метода [lists.get](../lists/lists-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `IBLOCK_ID` или `IBLOCK_CODE`

{% endnote %} ||
|| **ELEMENT_ID***
[`integer`](../../data-types.md) | Идентификатор элемента.

Идентификатор можно получить с помощью метода [lists.element.get](./lists-element-get.md) ||
|| **ELEMENT_CODE***
[`string`](../../data-types.md) | Символьный код элемента.

Если переданы `ELEMENT_ID` и `ELEMENT_CODE`, элемент должен совпасть по обоим значениям, иначе метод вернет ошибку `ERROR_ELEMENT_NOT_FOUND`.

Код можно получить с помощью метода [lists.element.get](./lists-element-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `ELEMENT_ID` или `ELEMENT_CODE`

{% endnote %} ||
|| **FIELD_ID***
[`integer`](../../data-types.md) | Числовой идентификатор свойства типа Файл или Файл (Диск) без префикса `PROPERTY_`, например `1005` для свойства `PROPERTY_1005`. Идентификаторы и типы свойств возвращает метод [lists.field.get](../fields/lists-field-get.md).

Метод не проверяет этот параметр: если его не передать, передать с префиксом `PROPERTY_` или указать свойство другого типа, метод вернет пустой массив без ошибки ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта. Обязателен для типа `lists_socnet`, в группе должен быть включен инструмент «Списки». Для типов `lists` и `bitrix_processes` не передавайте параметр, иначе метод вернет ошибку доступа. Для списков групп идентификатор группы также подставляется в ссылку на файл.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_ID":6999,"FIELD_ID":1005}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.get.file.url
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_ID":6999,"FIELD_ID":1005,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.get.file.url
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<string[]>({
        method: 'lists.element.get.file.url',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          ELEMENT_ID: 6999,
          FIELD_ID: 1005,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('File URLs:', result)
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
      async function getFileUrl() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.get.file.url',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              ELEMENT_ID: 6999,
              FIELD_ID: 1005,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('File URLs:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFileUrl)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.element.get.file.url(
            iblock_type_id="lists",
            iblock_id=47,
            element_id=6999,
            field_id=1005,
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
                'lists.element.get.file.url',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'ELEMENT_ID' => 6999,
                    'FIELD_ID' => 1005
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'URL файла: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching file URL: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.element.get.file.url',
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            ELEMENT_ID: 6999,
            FIELD_ID: 1005 // свойство типа Файл
        },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                const result = res.data();
                console.log('URL файла:', result);
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.get.file.url',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'ELEMENT_ID' => 6999,
            'FIELD_ID' => 1005
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "lists.element.get.file.url", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      47,
    	"ELEMENT_ID":     6999,
    	"FIELD_ID":       1005,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.element.get.file.url: %w", err)
    }

    var items []string
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("получено:", len(items))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 47,
        "ELEMENT_ID": 6999,
        "FIELD_ID": 1005
    });
    let result: Value = client.call_json("lists.element.get.file.url", &params).await?;
    ```

{% endlist %}

## Обработка ответа

### Пример ответа для свойства типа Файл

Ответ на запрос из примеров кода: `FIELD_ID` `1005` — свойство типа Файл.

HTTP-статус: **200**

```json
{
    "result": [
        "/company/lists/47/file/0/6999/PROPERTY_1005/32521/?ncc=y&download=y&_esd=dJk8GF49aN0Dc..."
    ],
    "time": {
        "start": 1763553912,
        "finish": 1763553912.124893,
        "duration": 0.1248929500579834,
        "processing": 0,
        "date_start": "2025-11-19T15:05:12+03:00",
        "date_finish": "2025-11-19T15:05:12+03:00",
        "operating_reset_at": 1763554512,
        "operating": 0
    }
}
```

### Пример ответа для свойства типа Файл (Диск)

Ответ для того же элемента с `FIELD_ID` `1007` — свойством типа Файл (Диск).

HTTP-статус: **200**

```json
{
    "result": [
        "/bitrix/tools/disk/uf.php?attachedId=103&action=download&ncc=1"
    ],
    "time": {
        "start": 1763554000,
        "finish": 1763554000.617248,
        "duration": 0.6172480583190918,
        "processing": 0,
        "date_start": "2025-11-19T15:06:40+03:00",
        "date_finish": "2025-11-19T15:06:40+03:00",
        "operating_reset_at": 1763554600,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив относительных ссылок для скачивания файлов, по одной на каждый файл свойства. Чтобы получить полный адрес, добавьте к ссылке адрес Битрикс24, например `https://example.bitrix24.ru`.

Формат ссылки зависит от типа свойства:
- Файл — `/company/lists/<IBLOCK_ID>/file/<раздел>/<ELEMENT_ID>/PROPERTY_<FIELD_ID>/<ID файла>/` с параметрами `?ncc=y&download=y&_esd=<подпись>`. Для списков групп и процессов ссылка начинается с адреса раздела списков группы или процессов
- Файл (Диск) — `/bitrix/tools/disk/uf.php?attachedId=<ID привязки>&action=download&ncc=1`

Ссылки работают для авторизованного пользователя Битрикс24 с доступом к элементу.

Пустой массив означает, что в свойстве нет файлов или `FIELD_ID` не указывает на свойство типа Файл или Файл (Диск) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_ELEMENT_NOT_FOUND",
    "error_description": "Element not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан параметр `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "ELEMENT_ID" is missing | Не передан ни `ELEMENT_ID`, ни `ELEMENT_CODE` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с указанным `IBLOCK_ID` или `IBLOCK_CODE` не найден ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка либо `SOCNET_GROUP_ID` передан для списка не типа `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет доступа к списку или права читать элемент ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе из `SOCNET_GROUP_ID` выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы из `SOCNET_GROUP_ID` или группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_ELEMENT_PARAM_VALUE` | Value of the "ELEMENT_CODE" is not correct | В `ELEMENT_CODE` передан массив или объект вместо строки ||
|| `400` | `ERROR_ELEMENT_NOT_FOUND` | Element not found | Элемент с указанным `ELEMENT_ID` или `ELEMENT_CODE` не найден ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-element-add.md)
- [{#T}](./lists-element-update.md)
- [{#T}](./lists-element-get.md)
- [{#T}](./lists-element-delete.md)
