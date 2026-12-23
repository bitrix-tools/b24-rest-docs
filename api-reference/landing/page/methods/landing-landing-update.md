# Изменить страницу landing.landing.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «изменение настроек» сайта. Чтобы удалить страницу или изменить дату ее публикации, дополнительно нужны права «удаление» и «публикация» на сайте

Метод `landing.landing.update` обновляет параметры страницы.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../../data-types.md) | Внутренний параметр лендингов: тип сайтов, с которыми работает метод. Он не связан с REST-скоупом `landing`.

Для страниц Базы знаний передайте `KNOWLEDGE`, для страниц Базы знаний группы — `GROUP`, регистр не важен. Без `scope` метод не найдет страницу Базы знаний и вернет ошибку `LANDING_NOT_EXIST`. Для сайтов типов `PAGE`, `STORE`, `SMN` и `VIBE` параметр не нужен [(подробное описание)](../../types.md) ||
|| **lid***
[`integer`](../../../data-types.md) | Идентификатор страницы, которую нужно обновить.

Идентификатор страницы можно получить методом [landing.landing.getList](./landing-landing-get-list.md), а также из результата методов [landing.landing.add](./landing-landing-add.md), [landing.landing.addByTemplate](./landing-landing-add-by-template.md) и [landing.landing.copy](./landing-landing-copy.md) ||
|| **fields***
[`object`](../../../data-types.md) | Набор полей страницы для обновления [(подробное описание)](#fields).

Поля `ACTIVE`, `RULE`, `TPL_CODE`, `INITIATOR_APP_CODE` и `VIEWS` этим методом изменить нельзя: метод пропустит их без ошибки и вернет `true`. Опубликовать страницу или снять ее с публикации можно методами [landing.landing.publication](./landing-landing-publication.md) и [landing.landing.unpublic](./landing-landing-unpublic.md) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE**
[`string`](../../../data-types.md) | Название страницы ||
|| **CODE**
[`string`](../../../data-types.md) | Символьный код страницы. В коде нельзя использовать `/` и [запрещенные символы](#errors): кавычки, `$`, скобки и другие. Код не может иметь вид `<буквы, цифры или _>_<число>_<число>`, например `code_12_34`.

Если передать пустую строку и не указать поле `FOLDER`, метод вернет ошибку. Если поле `FOLDER` передано с любым значением, ошибки не будет ||
|| **DESCRIPTION**
[`string`](../../../data-types.md) | Произвольное описание страницы ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний идентификатор страницы ||
|| **SITE_ID**
[`integer`](../../../data-types.md) | Идентификатор сайта, к которому нужно привязать страницу. Если параметр не передан, используется текущий сайт страницы.

Чтобы перенести страницу на другой сайт, нужны право «удаление» на текущем сайте страницы и право «редактирование» на новом сайте.

Если одновременно указать новый сайт и папку, папка будет проверяться не в новом, а в текущем сайте страницы. Для такого сценария лучше использовать [landing.landing.move](./landing-landing-move.md) ||
|| **SITEMAP**
[`string`](../../../data-types.md) | Флаг включения страницы в карту сайта. Поддерживаются значения `Y` и `N`. Любое другое значение будет сохранено как `N` ||
|| **FOLDER**
[`string`](../../../data-types.md) | Признак папки. Поддерживаются значения `Y` и `N`. Любое другое значение будет сохранено как `N` ||
|| **FOLDER_ID**
[`integer`](../../../data-types.md) | Идентификатор папки, в которую нужно поместить страницу. Папка должна находиться в текущем сайте страницы. Если передать `0`, страница будет перенесена в корень сайта.

Идентификатор папки можно получить методом [landing.site.getFolders](../../site/landing-site-get-folders.md) ||
|| **TPL_ID**
[`integer`](../../../data-types.md) | Идентификатор шаблона представления страницы.

Идентификатор шаблона представления можно получить методом [landing.template.getlist](../../template/landing-template-get-list.md) ||
|| **DELETED**
[`string`](../../../data-types.md) | Помещает страницу в корзину. С любым значением поля страница становится неактивной:
`Y` — страница уходит в корзину
`N` — страница остается вне корзины

Вернуть страницу из корзины этим методом нельзя: он ее не найдет и вернет ошибку `LANDING_NOT_EXIST`. Для удаления и восстановления страницы используйте методы [landing.landing.markDelete](./landing-landing-mark-delete.md) и [landing.landing.markUnDelete](./landing-landing-mark-undelete.md).

Если страница установлена главной в настройках сайта и в этом сайте есть другие неудаленные страницы, метод вернет ошибку `CANT_DELETE_MAIN` ||
|| **DATE_PUBLIC**
[`string`](../../../data-types.md) | Дата и время публикации страницы.

Для изменения этого поля нужно право «публикация» на сайт. Изменение поля не публикует страницу, а только обновляет дату публикации.

Для публикации и снятия с публикации используйте методы [landing.landing.publication](./landing-landing-publication.md) и [landing.landing.unpublic](./landing-landing-unpublic.md) ||
|| **ADDITIONAL_FIELDS**
[`object`](../../../data-types.md) | Дополнительные поля страницы. Доступные коды и значения описаны в статье [Дополнительные поля страницы](../additional-fields.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 349,
        "fields": {
          "TITLE": "Весенняя акция 2026",
          "CODE": "spring-sale-2026",
          "DESCRIPTION": "Обновленное описание страницы акции",
          "XML_ID": "promo-2026-landing"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.landing.update.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 349,
        "fields": {
          "TITLE": "Весенняя акция 2026",
          "CODE": "spring-sale-2026",
          "DESCRIPTION": "Обновленное описание страницы акции",
          "XML_ID": "promo-2026-landing"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.landing.update.json"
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
        method: 'landing.landing.update',
        params: {
          lid: 349,
          fields: {
            TITLE: 'Весенняя акция 2026',
            CODE: 'spring-sale-2026',
            DESCRIPTION: 'Обновленное описание страницы акции',
            XML_ID: 'promo-2026-landing',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Page updated:', result)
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
      async function updateLanding() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.landing.update',
            params: {
              lid: 349,
              fields: {
                TITLE: 'Весенняя акция 2026',
                CODE: 'spring-sale-2026',
                DESCRIPTION: 'Обновленное описание страницы акции',
                XML_ID: 'promo-2026-landing',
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
          console.info('Page updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateLanding)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.landing.update(
            lid=349,
            fields={
                "TITLE": "Весенняя акция 2026",
                "CODE": "spring-sale-2026",
                "DESCRIPTION": "Обновленное описание страницы акции",
                "XML_ID": "promo-2026-landing",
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
                'landing.landing.update',
                [
                    'lid' => 349,
                    'fields' => [
                        'TITLE' => 'Весенняя акция 2026',
                        'CODE' => 'spring-sale-2026',
                        'DESCRIPTION' => 'Обновленное описание страницы акции',
                        'XML_ID' => 'promo-2026-landing',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating page: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.landing.update',
        {
            lid: 349,
            fields: {
                TITLE: 'Весенняя акция 2026',
                CODE: 'spring-sale-2026',
                DESCRIPTION: 'Обновленное описание страницы акции',
                XML_ID: 'promo-2026-landing'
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
        'landing.landing.update',
        [
            'lid' => 349,
            'fields' => [
                'TITLE' => 'Весенняя акция 2026',
                'CODE' => 'spring-sale-2026',
                'DESCRIPTION' => 'Обновленное описание страницы акции',
                'XML_ID' => 'promo-2026-landing',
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
    res, err := client.Core().Call(ctx, "landing.landing.update", b24.Params{
    	"lid": 349,
    	"fields": b24.Params{
    		"TITLE":       "Весенняя акция 2026",
    		"CODE":        "spring-sale-2026",
    		"DESCRIPTION": "Обновленное описание страницы акции",
    		"XML_ID":      "promo-2026-landing",
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.landing.update: %w", err)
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
        "lid": 349,
        "fields": {
            "TITLE": "Весенняя акция 2026",
            "CODE": "spring-sale-2026",
            "DESCRIPTION": "Обновленное описание страницы акции",
            "XML_ID": "promo-2026-landing"
        }
    });
    let result: Value = client.call_json("landing.landing.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773835076,
        "finish": 1773835076.29,
        "duration": 0.28999996185302734,
        "processing": 0,
        "date_start": "2026-03-18T14:57:56+03:00",
        "date_finish": "2026-03-18T14:57:56+03:00",
        "operating_reset_at": 1773835676,
        "operating": 0.1001579761505127
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Результат обновления. При успехе возвращается `true` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "MISSING_PARAMS",
    "error_description": "Недостаточно параметров вызова, пропущены: lid"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок {#errors}

#|
|| **Код** | **Описание** ||
|| `MISSING_PARAMS` | Не передан обязательный параметр `lid` или `fields` ||
|| `LANDING_NOT_EXIST` | Страница с идентификатором `lid` не существует или недоступна. Та же ошибка придет, если для страницы Базы знаний не передан `scope` ||
|| `ACCESS_DENIED` | Недостаточно прав для изменения страницы или конкретного поля. Например, для `fields.DELETED` нужно право «удаление» сайта, а для `fields.DATE_PUBLIC` нужно право «публикация» сайта.

Если в `fields.SITE_ID` передан другой сайт, а у пользователя нет права «удаление» на текущем сайте или права «редактирование» на новом, приходит ошибка с текстом «Недостаточно прав для перемещения страницы на другой сайт.» ||
|| `SITE_NOT_FOUND` | В `fields.SITE_ID` передан идентификатор несуществующего сайта ||
|| `FOLDER_NOT_FOUND` | В `fields.FOLDER_ID` передана папка, которая не относится к текущему сайту страницы или не существует ||
|| `SLASH_IS_NOT_ALLOWED` | В `fields.CODE` передан символ `/` ||
|| `CANT_BE_EMPTY` | В `fields.CODE` передана пустая строка `''`, и в том же запросе отсутствует ключ `fields.FOLDER` ||
|| `WRONG_CODE_CHARS` | В `fields.CODE` есть запрещенные символы: одинарные, двойные или обратные кавычки, `$`, `\`, `<`, `>`, круглые или фигурные скобки, а также управляющие символы, например перенос строки ||
|| `WRONG_CODE_FORMAT` | В `fields.CODE` передано значение в формате `<буквы, цифры или _>_<число>_<число>`, например `code_12_34` или `my_page_1_2` ||
|| `CANT_DELETE_MAIN` | Нельзя пометить как удаленную главную страницу сайта, если в сайте есть другие неудаленные страницы ||
|| `TYPE_ERROR` | Ошибка типа данных в параметрах вызова метода ||
|| `SYSTEM_ERROR` | Внутренняя ошибка при выполнении метода ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-landing-add.md)
- [{#T}](./landing-landing-add-by-template.md)
- [{#T}](./landing-landing-delete.md)
- [{#T}](./landing-landing-get-list.md)
- [{#T}](./landing-landing-mark-delete.md)
- [{#T}](./landing-landing-mark-undelete.md)
- [{#T}](./landing-landing-move.md)
- [{#T}](./landing-landing-publication.md)
- [{#T}](./landing-landing-unpublic.md)
