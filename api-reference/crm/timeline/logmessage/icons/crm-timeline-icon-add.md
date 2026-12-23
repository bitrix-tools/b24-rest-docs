# Добавить иконку crm.timeline.icon.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: `администратор`

Метод `crm.timeline.icon.add` добавляет новую иконку.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **code***
[`string`](../../../../data-types.md) | Уникальный код иконки (например, `custom-info`). Код не должен совпадать с кодом системной иконки ||
|| **fileContent***
[`string`](../../../../data-types.md) | Закодированное `base64` содержимое файла иконки.

Требования к файлу:

- Тип — png
- Размер — 24x24 пикселей
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"code":"custom-info","fileContent":"iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg=="}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.icon.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"code":"custom-info","fileContent":"iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg==","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.icon.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AddIconResult = {
      icon: {
        code: string
        isSystem: boolean
        fileUri: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AddIconResult>({
        method: 'crm.timeline.icon.add',
        params: {
          code: 'custom-info',
          fileContent: 'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg==',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.icon)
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
      async function addIcon() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.icon.add',
            params: {
              code: 'custom-info',
              fileContent: 'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg==',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.icon)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addIcon)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.icon.add(
            code="custom-info",
            file_content="iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg==",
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
                'crm.timeline.icon.add',
                [
                    'code'        => 'custom-info',
                    'fileContent' => 'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg==',
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding timeline icon: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.timeline.icon.add",
        {
            code: "custom-info",
            fileContent: "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg==",
        },
        result => {
            if (result.error())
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
        'crm.timeline.icon.add',
        [
            'code' => 'custom-info',
            'fileContent' => 'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg=='
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.timeline.icon.add", b24.Params{
        "code":        "custom-info",
        "fileContent": "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg==",
    })
    if err != nil {
    	return fmt.Errorf("crm.timeline.icon.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "icon".
    raw, ok := b24.Unwrap(res.Result, "icon")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа icon")
    }

    var item struct {
    	Code     string `json:"code"`
    	IsSystem bool   `json:"isSystem"`
    	FileUri  string `json:"fileUri"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Code, item.IsSystem)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "code": "custom-info",
        "fileContent": "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAJUlEQVR4nGNQK7n5n5aYYdSCUQtGLRi1YNSCUQtGLRi1YGhYAAB4NoDM8ji1dQAAAABJRU5ErkJggg=="
    });
    let result: Value = client.call_json("crm.timeline.icon.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "icon": {
            "code": "custom-info",
            "isSystem": false,
            "fileUri": "/upload/crm/13f/huhnvzds7ckoy6mk5mdze9pb7jqscpxi/e66fm2cbau9f8u32oe9jzx2qflqhj2vv"
        }
    },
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
[`object`](../../../../data-types.md) | Корневой элемент ответа.

Поле `result` содержит [объект с добавленной иконкой](#result) ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Поле**
`тип` | **Описание** ||
|| **icon**
[`object`](../../../../data-types.md) | Данные добавленной [иконки](#icon) ||
|#

#### Объект icon {#icon}

#|
|| **Поле**
`тип`  | **Описание** ||
|| **code**
[`string`](../../../../data-types.md) | Код иконки ||
|| **isSystem**
[`boolean`](../../../../data-types.md) | Признак системной иконки.

Может иметь значение:
- `true` — если иконка является стандартной (поставляется в продукте)
- `false` — если иконка добавлена пользователем

||
|| **fileUri**
[`string`](../../../../data-types.md) | Путь к файлу.

Для пользовательской иконки поле содержит путь к файлу изображения. Для системной иконки возвращается пустая строка ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Доступ запрещен"
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ACCESS_DENIED` | Доступ запрещен | Метод вызывает пользователь без прав администратора ||
|| `400` | `INVALID_ARG_VALUE` | Invalid image | В `fileContent` передано содержимое, которое не удалось распознать как изображение ||
|| `400` | `INVALID_ARG_VALUE` | Only png 24px on 24px is supported | Передан файл не в формате PNG или размер изображения отличается от 24x24 пикселей ||
|| `400` | `FILE_SAVE_ERROR` | File not saved | Не удалось сохранить файл иконки ||
|| `400` | `100` | Could not find value for parameter {code} | Не передан обязательный параметр `code` ||
|| `400` | `100` | Could not find value for parameter {fileContent} | Не передан обязательный параметр `fileContent` ||
|| `400` | `0` | Code must be unique | Иконка с указанным `code` уже существует ||
|| `400` | `0` | {code} is reserved word and cannot be used | Указанный `code` совпадает с кодом системной иконки ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-timeline-icon-get.md)
- [{#T}](./crm-timeline-icon-list.md)
- [{#T}](./crm-timeline-icon-delete.md)

