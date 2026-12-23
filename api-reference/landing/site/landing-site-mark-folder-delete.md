# Пометить папку как удаленную landing.site.markFolderDelete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «удаление» сайта, к которому относится папка

Метод `landing.site.markFolderDelete` переносит папку и ее страницы в корзину.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md) ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор папки.

Идентификатор папки можно получить методом [landing.site.getFolders](./landing-site-get-folders.md) ||
|| **mark**
[`boolean`](../../data-types.md) | Направление операции:
- `true` — перенести папку в корзину
- `false` — восстановить папку из корзины, как метод [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md)

По умолчанию `true` ||
|#

Что происходит при удалении:

- папка получает `DELETED: "Y"` и пропадает из ответа [landing.site.getFolders](./landing-site-get-folders.md) без фильтра по `DELETED`
- страницы в папке и во всех вложенных папках получают `DELETED: "Y"` и снимаются с публикации
- вложенные папки не помечаются удаленными и остаются в ответе `landing.site.getFolders` с `DELETED: "N"`
- повторный вызов для папки в корзине возвращает `true`

Папка и ее страницы хранятся в корзине по умолчанию 30 дней, если в настройках не задан другой срок, затем удаляются автоматически. Восстановить их можно методом [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md).

{% note warning "" %}

Если в папке или во вложенных папках есть страницы с включаемыми областями, метод вернет ошибку `FOLDER_CONTAINS_AREAS`. Перенесите такие страницы из папки или удалите их, затем повторите вызов.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 737
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.markFolderDelete"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 737,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.markFolderDelete"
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
        method: 'landing.site.markFolderDelete',
        params: {
          id: 737,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Folder marked as deleted:', result)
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
      async function markFolderDelete() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.markFolderDelete',
            params: {
              id: 737,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Folder marked as deleted:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', markFolderDelete)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.mark_folder_delete(
            bitrix_id=737,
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
                'landing.site.markFolderDelete',
                [
                    'id' => 737,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error marking folder as deleted: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.markFolderDelete',
        {
            id: 737
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'landing.site.markFolderDelete',
        [
            'id' => 737,
        ]
    );

    if (isset($result['error']))
    {
        echo 'Ошибка: ' . $result['error_description'];
    }
    else
    {
        echo '<pre>';
        print_r($result['result']);
        echo '</pre>';
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "landing.site.markFolderDelete", b24.Params{
    	"id": 737,
    })
    if err != nil {
    	return fmt.Errorf("landing.site.markFolderDelete: %w", err)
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
    let params = json!({"id": 737});
    let result: Value = client.call_json("landing.site.markFolderDelete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773282915,
        "finish": 1773282915.508578,
        "duration": 0.5085780620574951,
        "processing": 0,
        "date_start": "2026-03-12T05:35:15+03:00",
        "date_finish": "2026-03-12T05:35:15+03:00",
        "operating_reset_at": 1773283515,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если папка успешно помечена как удаленная ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "FOLDER_CONTAINS_AREAS",
    "error_description": "Папка содержит включаемые области и не может быть удалена."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: id | Не передан параметр `id` ||
|| `400` | `TYPE_ERROR` | Неверный тип одного из аргументов вызова. | В `id` передано не число ||
|| `400` | `ACCESS_DENIED` | Папка не найдена или доступ к ней запрещен. | Папки с `id` нет или у пользователя нет права «удаление» сайта папки ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `FOLDER_CONTAINS_AREAS` | Папка содержит включаемые области и не может быть удалена. | В папке или во вложенных папках есть страницы с включаемыми областями ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add-folder.md)
- [{#T}](./landing-site-update-folder.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)
