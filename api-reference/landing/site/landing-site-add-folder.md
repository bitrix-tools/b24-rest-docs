# Добавить папку в сайт landing.site.addFolder

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «редактирование» сайта

Метод `landing.site.addFolder` создает папку в указанном сайте и возвращает идентификатор созданной папки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md) ||
|| **siteId***
[`integer`](../../data-types.md) | Идентификатор сайта, в котором нужно создать папку.

Идентификатор сайта можно получить с помощью метода [landing.site.getList](./landing-site-get-list.md) или из результата метода [landing.site.add](./landing-site-add.md) ||
|| **fields***
[`object`](../../data-types.md) | Набор полей создаваемой папки [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE***
[`string`](../../data-types.md) | Название папки. Значение длиннее `255` символов обрезается без ошибки ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код папки для адреса страницы, например `catalog`. Значение длиннее `255` символов обрезается без ошибки.

Код должен быть уникальным среди папок с тем же `PARENT_ID` в этом сайте. Нельзя использовать символ `/`, одинарные, двойные и обратные кавычки, `$`, `\`, `<`, `>`, круглые и фигурные скобки, управляющие символы.

Если не передан или пустой, код создается из `TITLE` транслитерацией: пробелы и знаки препинания удаляются, например `Новая папка` → `novayapapka`. Если после транслитерации код пустой, создается случайная строка из `12` символов ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Идентификатор родительской папки этого же сайта. Получить его можно методом [landing.site.getFolders](./landing-site-get-folders.md).

Если значение `0`, `null` или параметр не передан, папка создается в корне сайта ||
|| **ACTIVE**
[`string`](../../data-types.md) | Признак публикации папки:
- `Y` — опубликована
- `N` — не опубликована

По умолчанию `N`. Любое значение, кроме `Y`, сохраняется как `N` ||
|#

{% note warning "" %}

Метод не проверяет, что папка из `PARENT_ID` существует и относится к этому сайту. Передавайте идентификатор из ответа [landing.site.getFolders](./landing-site-get-folders.md) для того же `siteId`.

{% endnote %}

{% note tip "" %}

`ACTIVE: "Y"` публикует только создаваемую папку. Чтобы опубликовать папку вместе с родительскими, вызовите [landing.site.publicationFolder](./landing-site-publication-folder.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "fields": {
          "TITLE": "Новая папка",
          "CODE": "new-folder",
          "ACTIVE": "Y",
          "PARENT_ID": 736
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.addFolder"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "fields": {
          "TITLE": "Новая папка",
          "CODE": "new-folder",
          "ACTIVE": "Y",
          "PARENT_ID": 736
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.addFolder"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'landing.site.addFolder',
        params: {
          siteId: 1817,
          fields: {
            TITLE: 'Новая папка',
            CODE: 'new-folder',
            ACTIVE: 'Y',
            PARENT_ID: 736,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created folder ID:', result)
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
      async function addFolder() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.addFolder',
            params: {
              siteId: 1817,
              fields: {
                TITLE: 'Новая папка',
                CODE: 'new-folder',
                ACTIVE: 'Y',
                PARENT_ID: 736,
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
          console.info('Created folder ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addFolder)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.add_folder(
            site_id=1817,
            fields={
                "TITLE": "Новая папка",
                "CODE": "new-folder",
                "ACTIVE": "Y",
                "PARENT_ID": 736,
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
                'landing.site.addFolder',
                [
                    'siteId' => 1817,
                    'fields' => [
                        'TITLE' => 'Новая папка',
                        'CODE' => 'new-folder',
                        'ACTIVE' => 'Y',
                        'PARENT_ID' => 736,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding folder: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.addFolder',
        {
            siteId: 1817,
            fields: {
                TITLE: 'Новая папка',
                CODE: 'new-folder',
                ACTIVE: 'Y',
                PARENT_ID: 736
            }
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
        'landing.site.addFolder',
        [
            'siteId' => 1817,
            'fields' => [
                'TITLE' => 'Новая папка',
                'CODE' => 'new-folder',
                'ACTIVE' => 'Y',
                'PARENT_ID' => 736,
            ],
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
    res, err := client.Core().Call(ctx, "landing.site.addFolder", b24.Params{
    	"siteId": 1817,
    	"fields": b24.Params{
    		"TITLE":     "Новая папка",
    		"CODE":      "new-folder",
    		"ACTIVE":    "Y",
    		"PARENT_ID": 736,
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.addFolder: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "siteId": 1817,
        "fields": {
            "TITLE": "Новая папка",
            "CODE": "new-folder",
            "ACTIVE": "Y",
            "PARENT_ID": 736
        }
    });
    let result: Value = client.call_json("landing.site.addFolder", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 89,
    "time": {
        "start": 1773169396,
        "finish": 1773169396.875899,
        "duration": 0.875899076461792,
        "processing": 0,
        "date_start": "2026-03-10T22:03:16+03:00",
        "date_finish": "2026-03-10T22:03:16+03:00",
        "operating_reset_at": 1773169996,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданной папки ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Сайт не найден или доступ к нему запрещен."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: siteId | Не передан параметр `siteId` или `fields`. В тексте перечисляются все пропущенные параметры ||
|| `400` | `TYPE_ERROR` | Неверный тип аргумента вызова: fields | В `fields` передан не объект ||
|| `400` | `TYPE_ERROR` | Неверный тип одного из аргументов вызова. | В `siteId` передано не число ||
|| `400` | `ACCESS_DENIED` | Сайт не найден или доступ к нему запрещен. | Сайта с `siteId` нет или у пользователя нет права «редактирование» этого сайта ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "Название папки" | Не передан `fields.TITLE` или передана пустая строка ||
|| `400` | `FOLDER_IS_NOT_UNIQUE` | С таким именем уже определена папка | Папка с таким `CODE` уже есть в этом сайте на том же уровне вложенности ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | Слеш запрещен в адресе папки. | В `fields.CODE` передан символ `/` ||
|| `400` | `WRONG_CODE_CHARS` | Folder address contains forbidden characters. | В `fields.CODE` передан запрещенный символ: кавычка, `$`, `\`, `<`, `>`, скобка или управляющий символ ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-update-folder.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./landing-site-mark-folder-delete.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)
