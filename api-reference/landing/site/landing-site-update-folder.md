# Изменить папку в сайте landing.site.updateFolder

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «редактирование» сайта

Метод `landing.site.updateFolder` обновляет параметры папки сайта.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md) ||
|| **siteId***
[`integer`](../../data-types.md) | Идентификатор сайта, к которому относится папка.

Идентификатор сайта можно получить методом [landing.site.getList](./landing-site-get-list.md) ||
|| **folderId***
[`integer`](../../data-types.md) | Идентификатор папки, которую нужно обновить.

Идентификатор папки можно получить методом [landing.site.getFolders](./landing-site-get-folders.md) ||
|| **fields***
[`object`](../../data-types.md) | Набор полей для обновления папки [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE**
[`string`](../../data-types.md) | Название папки. Пустая строка не допускается. Если параметр не передан, название не меняется ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код папки для адреса страницы, например `services-catalog`. Если параметр не передан, код не меняется. Пустая строка не допускается.

Код должен быть уникальным среди папок с тем же `PARENT_ID` в этом сайте. Нельзя использовать символ `/`, одинарные, двойные и обратные кавычки, `$`, `\`, `<`, `>`, круглые и фигурные скобки, управляющие символы ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Идентификатор родительской папки этого же сайта. Нельзя передать идентификатор самой папки или ее вложенной папки.

Если значение `0`, `null` или параметр не передан, папка переносится в корень сайта ||
|| **INDEX_ID**
[`integer`](../../data-types.md) | Идентификатор главной страницы папки. Страница должна относиться к этому же сайту.

Идентификатор страницы можно получить методом [landing.landing.getList](../page/methods/landing-landing-get-list.md) ||
|| **ACTIVE**
[`string`](../../data-types.md) | Признак публикации папки:
- `Y` — опубликована
- `N` — не опубликована

Если параметр не передан, значение не меняется ||
|#

{% note warning "" %}

Если в `fields` нет `PARENT_ID`, метод переносит папку в корень сайта. Чтобы папка осталась на месте, передавайте текущий `PARENT_ID` из ответа [landing.site.getFolders](./landing-site-get-folders.md).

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
        "folderId": 736,
        "fields": {
          "TITLE": "Каталог услуг",
          "CODE": "services-catalog",
          "PARENT_ID": 0,
          "INDEX_ID": 1023,
          "ACTIVE": "Y"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.updateFolder"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "folderId": 736,
        "fields": {
          "TITLE": "Каталог услуг",
          "CODE": "services-catalog",
          "PARENT_ID": 0,
          "INDEX_ID": 1023,
          "ACTIVE": "Y"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.updateFolder"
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
        method: 'landing.site.updateFolder',
        params: {
          siteId: 1817,
          folderId: 736,
          fields: {
            TITLE: 'Каталог услуг',
            CODE: 'services-catalog',
            PARENT_ID: 0,
            INDEX_ID: 1023,
            ACTIVE: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Folder updated successfully:', result)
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
      async function updateFolder() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.updateFolder',
            params: {
              siteId: 1817,
              folderId: 736,
              fields: {
                TITLE: 'Каталог услуг',
                CODE: 'services-catalog',
                PARENT_ID: 0,
                INDEX_ID: 1023,
                ACTIVE: 'Y',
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
          console.info('Folder updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateFolder)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.update_folder(
            site_id=1817,
            folder_id=736,
            fields={
                "TITLE": "Каталог услуг",
                "CODE": "services-catalog",
                "PARENT_ID": 0,
                "INDEX_ID": 1023,
                "ACTIVE": "Y",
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
                'landing.site.updateFolder',
                [
                    'siteId' => 1817,
                    'folderId' => 736,
                    'fields' => [
                        'TITLE' => 'Каталог услуг',
                        'CODE' => 'services-catalog',
                        'PARENT_ID' => 0,
                        'INDEX_ID' => 1023,
                        'ACTIVE' => 'Y',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating folder: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.updateFolder',
        {
            siteId: 1817,
            folderId: 736,
            fields: {
                TITLE: 'Каталог услуг',
                CODE: 'services-catalog',
                PARENT_ID: 0,
                INDEX_ID: 1023,
                ACTIVE: 'Y'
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
        'landing.site.updateFolder',
        [
            'siteId' => 1817,
            'folderId' => 736,
            'fields' => [
                'TITLE' => 'Каталог услуг',
                'CODE' => 'services-catalog',
                'PARENT_ID' => 0,
                'INDEX_ID' => 1023,
                'ACTIVE' => 'Y',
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
    res, err := client.Core().Call(ctx, "landing.site.updateFolder", b24.Params{
    	"siteId":   1817,
    	"folderId": 736,
    	"fields": b24.Params{
    		"TITLE":     "Каталог услуг",
    		"CODE":      "services-catalog",
    		"PARENT_ID": 0,
    		"INDEX_ID":  1023,
    		"ACTIVE":    "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.updateFolder: %w", err)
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
        "siteId": 1817,
        "folderId": 736,
        "fields": {
            "TITLE": "Каталог услуг",
            "CODE": "services-catalog",
            "PARENT_ID": 0,
            "INDEX_ID": 1023,
            "ACTIVE": "Y"
        }
    });
    let result: Value = client.call_json("landing.site.updateFolder", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773291230,
        "finish": 1773291230.313858,
        "duration": 0.3138580322265625,
        "processing": 0,
        "date_start": "2026-03-12T07:53:50+03:00",
        "date_finish": "2026-03-12T07:53:50+03:00",
        "operating_reset_at": 1773291830,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если папка успешно обновлена ||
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
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: fields | Не передан параметр `siteId`, `folderId` или `fields`. В тексте перечисляются все пропущенные параметры ||
|| `400` | `TYPE_ERROR` | Неверный тип аргумента вызова: fields | В `fields` передан не объект ||
|| `400` | `TYPE_ERROR` | Неверный тип одного из аргументов вызова. | В `siteId` или `folderId` передано не число ||
|| `400` | `ACCESS_DENIED` | Сайт не найден или доступ к нему запрещен. | Сайта с `siteId` нет или у пользователя нет права «редактирование» этого сайта ||
|| `400` | `ACCESS_DENIED` | Папка не найдена или доступ к ней запрещен. | Папки `folderId` или `fields.PARENT_ID` нет в сайте `siteId` ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `MOVE_RESTRICTION` | Невозможно переместить папку. | В `fields.PARENT_ID` передан идентификатор самой папки или ее вложенной папки ||
|| `400` | `FOLDER_INDEX_OUT_OF_SITE` | Главная страница папки должна быть страницей этого же сайта. | Страница из `fields.INDEX_ID` относится к другому сайту или не существует ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "Название папки" | В `fields.TITLE` передана пустая строка ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "Символьный код папки" | В `fields.CODE` передана пустая строка ||
|| `400` | `FOLDER_IS_NOT_UNIQUE` | С таким именем уже определена папка | Папка с таким `CODE` уже есть в этом сайте на том же уровне вложенности ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | Слеш запрещен в адресе папки. | В `fields.CODE` передан символ `/` ||
|| `400` | `WRONG_CODE_CHARS` | Folder address contains forbidden characters. | В `fields.CODE` передан запрещенный символ: кавычка, `$`, `\`, `<`, `>`, скобка или управляющий символ ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add-folder.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./landing-site-mark-folder-delete.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)
