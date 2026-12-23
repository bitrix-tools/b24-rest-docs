# Изменить сайт landing.site.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «изменение настроек» сайта

Метод `landing.site.update` обновляет параметры сайта.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md).

Значение `scope` должно совпадать с текущим типом сайта, а не с новым значением `fields.TYPE`. Если сайт не относится к переданному `scope`, метод вернет ошибку `ACCESS_DENIED` ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор сайта.

Идентификатор сайта можно получить методом [landing.site.getList](./landing-site-get-list.md) или из результата метода [landing.site.add](./landing-site-add.md) ||
|| **fields***
[`object`](../../data-types.md) | Набор полей для обновления сайта [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE**
[`string`](../../data-types.md) | Название сайта, длина до `255` символов ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код сайта. При передаче пустой строки код генерируется из `TITLE` или из строки `site`.

Код не может содержать `/`, код из одних цифр получает префикс `site`, максимальная длина кода `253` символа.

Код должен быть уникальным в домене сайта. Как метод обрабатывает занятый код, зависит от того, передан ли вместе с `CODE` параметр `DOMAIN_ID`:

- `DOMAIN_ID` не передан или передан идентификатор текущего домена сайта — метод добавляет к коду числовой суффикс, например `support-portal2`, и сохраняет сайт без ошибки
- `DOMAIN_ID` передан доменным именем — метод не добавляет суффикс и возвращает ошибку `CODE_IS_NOT_UNIQUE`, если код занят другим сайтом в текущем домене сайта ||
|| **TYPE**
[`string`](../../data-types.md) | Новый тип сайта. Поддерживаются `PAGE`, `STORE`, `SMN`, `KNOWLEDGE`, `GROUP`, `VIBE`. Значение `MAINPAGE` и другие значения вне списка приводят к ошибке `BX_INVALID_VALUE`.

В отличие от [landing.site.add](./landing-site-add.md), метод не сверяет новый тип с параметром `scope`: тип меняется на любой из списка, например `PAGE` на `STORE` или `KNOWLEDGE`. После смены типа сайт попадает в другой `scope`. Например, после смены `PAGE` на `KNOWLEDGE` сайт не вернется в [landing.site.getList](./landing-site-get-list.md) без параметра `scope`, а следующие вызовы методов для него нужно выполнять с `scope` равным `KNOWLEDGE` [(подробное описание)](../types.md) ||
|| **DOMAIN_ID**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Домен сайта. В Битрикс24 передают доменное имя. Если ключ не передан или передана пустая строка, домен сайта не меняется. Для типов `GROUP`, `KNOWLEDGE` и `VIBE` отдельный домен не используется, параметр не передают. Если передано значение, которое не является доменным именем, например числовой идентификатор домена, метод вернет ошибку `DOMAIN_IS_INCORRECT`.

В 1С-Битрикс: Управление сайтом передайте идентификатор существующего домена. Если передано доменное имя или идентификатор несуществующего домена, метод вернет ошибку `DOMAIN_NOT_FOUND` ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание сайта, длина до `255` символов ||
|| **XML_ID**
[`string`](../../data-types.md) | Внешний идентификатор сайта ||
|| **LANG**
[`string`](../../data-types.md) | Двухсимвольный код языковой зоны сайта, например `ru`, `en`, `de`. Сохраняются первые два символа значения, код языка не проверяется ||
|| **TPL_ID**
[`integer`](../../data-types.md) | Идентификатор [шаблона представления](../template/index.md) сайта. Список шаблонов возвращает метод [landing.template.getList](../template/landing-template-get-list.md). Существование шаблона не проверяется ||
|| **LANDING_ID_INDEX**
[`integer`](../../data-types.md) | Идентификатор страницы сайта, которая будет главной ||
|| **LANDING_ID_404**
[`integer`](../../data-types.md) | Идентификатор страницы ошибки `404` ||
|| **LANDING_ID_503**
[`integer`](../../data-types.md) | Идентификатор страницы ошибки `503` ||
|| **ADDITIONAL_FIELDS**
[`object`](../../data-types.md) | Дополнительные поля сайта, например `{"THEME_USE": "Y", "THEME_COLOR": "#ff6366"}`. Метод изменяет только переданные коды, остальные дополнительные поля сохраняются. Доступные коды и значения описаны в статье [Дополнительные поля сайта](./additional-fields.md) ||
|#

Передавайте в `fields` только поля, которые нужно изменить. Поля `ACTIVE`, `SPECIAL` и `TPL_CODE` метод игнорирует без ошибки: публикацией управляют методы [landing.site.publication](./landing-site-publication.md) и [landing.site.unpublic](./landing-site-unpublic.md).

Идентификаторы страниц для `LANDING_ID_INDEX`, `LANDING_ID_404` и `LANDING_ID_503` можно получить методом [landing.landing.getList](../page/methods/landing-landing-get-list.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 206,
        "fields": {
          "TITLE": "Портал поддержки",
          "CODE": "support-portal",
          "DESCRIPTION": "Обновленное описание сайта",
          "LANDING_ID_INDEX": 987
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.update"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 206,
        "fields": {
          "TITLE": "Портал поддержки",
          "CODE": "support-portal",
          "DESCRIPTION": "Обновленное описание сайта",
          "LANDING_ID_INDEX": 987
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.update"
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
        method: 'landing.site.update',
        params: {
          id: 206,
          fields: {
            TITLE: 'Портал поддержки',
            CODE: 'support-portal',
            DESCRIPTION: 'Обновленное описание сайта',
            LANDING_ID_INDEX: 987,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Site updated:', result)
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
      async function updateSite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.update',
            params: {
              id: 206,
              fields: {
                TITLE: 'Портал поддержки',
                CODE: 'support-portal',
                DESCRIPTION: 'Обновленное описание сайта',
                LANDING_ID_INDEX: 987,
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
          console.info('Site updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateSite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.update(
            bitrix_id=206,
            fields={
                "TITLE": "Портал поддержки",
                "CODE": "support-portal",
                "DESCRIPTION": "Обновленное описание сайта",
                "LANDING_ID_INDEX": 987,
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
                'landing.site.update',
                [
                    'id' => 206,
                    'fields' => [
                        'TITLE' => 'Портал поддержки',
                        'CODE' => 'support-portal',
                        'DESCRIPTION' => 'Обновленное описание сайта',
                        'LANDING_ID_INDEX' => 987,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating site: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.update',
        {
            id: 206,
            fields: {
                TITLE: 'Портал поддержки',
                CODE: 'support-portal',
                DESCRIPTION: 'Обновленное описание сайта',
                LANDING_ID_INDEX: 987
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
        'landing.site.update',
        [
            'id' => 206,
            'fields' => [
                'TITLE' => 'Портал поддержки',
                'CODE' => 'support-portal',
                'DESCRIPTION' => 'Обновленное описание сайта',
                'LANDING_ID_INDEX' => 987,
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
    res, err := client.Core().Call(ctx, "landing.site.update", b24.Params{
    	"id": 206,
    	"fields": b24.Params{
    		"TITLE":            "Портал поддержки",
    		"CODE":             "support-portal",
    		"DESCRIPTION":      "Обновленное описание сайта",
    		"LANDING_ID_INDEX": 987,
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.update: %w", err)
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
        "id": 206,
        "fields": {
            "TITLE": "Портал поддержки",
            "CODE": "support-portal",
            "DESCRIPTION": "Обновленное описание сайта",
            "LANDING_ID_INDEX": 987
        }
    });
    let result: Value = client.call_json("landing.site.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773288229,
        "finish": 1773288229.999823,
        "duration": 0.9998230934143066,
        "processing": 0,
        "date_start": "2026-03-12T07:03:49+03:00",
        "date_finish": "2026-03-12T07:03:49+03:00",
        "operating_reset_at": 1773288829,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true`, если сайт успешно обновлен ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "MISSING_PARAMS",
    "error_description": "Недостаточно параметров вызова, пропущены: id"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: id | Не передан обязательный параметр `id` ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: fields | Не передан обязательный параметр `fields` ||
|| `400` | `TYPE_ERROR` | Неверный тип аргумента вызова: fields | В `fields` передан не объект ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "Название сайта" | В `fields.TITLE` передана пустая строка ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `ACCESS_DENIED` | Доступ на изменение сайта запрещен. | Сайт с таким `id` не найден, у пользователя нет права «изменение настроек» сайта или сайт не относится к переданному `scope` ||
|| `400` | `BX_INVALID_VALUE` | Неправильное значение для "Тип" | В `fields.TYPE` передано значение вне списка, например `MAINPAGE` ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | Слеш запрещен в адресе сайта. | В середине `fields.CODE` передан символ `/` ||
|| `400` | `WRONG_CODE_CHARS` | Site address contains forbidden characters. | В `fields.CODE` есть запрещенные символы: одинарные, двойные или обратные кавычки, `$`, `\`, `<`, `>`, круглые или фигурные скобки, управляющие символы ||
|| `400` | `CODE_IS_NOT_UNIQUE` | Символьный код сайта не уникален в рамках домена. | Вместе с `fields.CODE` передано доменное имя в `fields.DOMAIN_ID`, а код уже занят другим сайтом в текущем домене сайта. Без `DOMAIN_ID` метод не возвращает эту ошибку, а добавляет к коду числовой суффикс ||
|| `400` | `DOMAIN_IS_INCORRECT` | Адрес сайта введен неверно. Вы можете использовать только следующие символы: "a-z", "0-9", "-", ".". | В Битрикс24 в `fields.DOMAIN_ID` передано значение, которое не является доменным именем: недопустимые символы, нет доменной зоны или числовой идентификатор домена ||
|| `400` | `DOMAIN_DISABLE` | Вы не можете использовать слово bitrix в составе домена. | В `fields.DOMAIN_ID` передан домен со словом `bitrix` ||
|| `400` | `DOMAIN_EXIST` | Такой домен уже существует. | Домен из `fields.DOMAIN_ID` уже привязан к другому сайту ||
|| `400` | `DOMAIN_EXIST_TRASH` | Такой домен уже существует, но привязан к сайту, находящемуся в корзине. Отвяжите сначала сайт от домена, потом повторите попытку. | Домен из `fields.DOMAIN_ID` привязан к сайту в корзине ||
|| `400` | `DOMAIN_NOT_FOUND` | Домен не существует. | В 1С-Битрикс: Управление сайтом в `fields.DOMAIN_ID` передан идентификатор несуществующего домена ||
|| `400` | `CONTROLLER_ERROR_BADRESPONSE` | Неопознанный ответ сервиса регистраций. | Ошибка внешнего сервиса регистрации домена ||
|| `400` | `CONTROLLER_ERROR_BADLICENSE` | Лицензия истекла, либо лицензионный ключ некорректен. | Сервис регистрации домена не принял лицензию ||
|| `400` | `CONTROLLER_ERROR_<ERROR_CODE>` | Текст ошибки сервиса регистрации | Ошибка внешнего сервиса регистрации домена, код зависит от ответа сервиса ||
|| `400` | `SYSTEM_ERROR` | Внутренняя ошибка. Подробности записаны в журнал событий. | Внутренняя ошибка при выполнении метода ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-publication.md)
- [{#T}](../types.md)
- [{#T}](./base-fields.md)
- [{#T}](./additional-fields.md)
