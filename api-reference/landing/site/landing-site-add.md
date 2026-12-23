# Добавить сайт landing.site.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «создание» сайтов

Метод `landing.site.add` создает неопубликованный сайт и возвращает его идентификатор.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с `fields.TYPE` [(подробное описание)](../types.md) ||
|| **fields***
[`object`](../../data-types.md) | Набор полей нового сайта [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE***
[`string`](../../data-types.md) | Название сайта, длина до `255` символов ||
|| **CODE***
[`string`](../../data-types.md) | Символьный код сайта. Ключ обязателен: без него метод вернет ошибку `BX_EMPTY_REQUIRED`. Если передать пустую строку, код сгенерируется из поля `TITLE` транслитерацией, например `moy_magazin` для названия `Мой магазин`. Для кода, который состоит только из цифр, автоматически добавится префикс `site`. Код длиннее `253` символов обрезается до `253` символов.

Если такое значение уже есть в домене, к нему добавится числовой суффикс, например `code2` или `code3` ||
|| **TYPE**
[`string`](../../data-types.md) | Тип сайта. По умолчанию `PAGE`. Поддерживаются `PAGE`, `STORE`, `SMN`, `KNOWLEDGE`, `GROUP`, `VIBE`.

Значение должно быть доступно в переданном `scope`: без `scope` — `PAGE`, `STORE`, `SMN` или `VIBE`, с `scope` — только тип, равный `scope`. Иначе метод вернет ошибку `ACCESS_DENIED`. Значение `MAINPAGE` в `TYPE` тоже приводит к ошибке `ACCESS_DENIED` [(подробное описание)](../types.md) ||
|| **DOMAIN_ID**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Домен сайта. Значение зависит от платформы.

Для Битрикс24 укажите доменное имя сайта. Если параметр не заполнить или передать пустую строку, Битрикс24 сгенерирует домен для сайта и магазина по системному шаблону. Базе знаний, базе знаний группы и главной странице отдельный домен не выделяется: в поле `DOMAIN_ID` будет `0`. Если передано значение, которое не является доменным именем, например числовой идентификатор домена, метод вернет ошибку `DOMAIN_IS_INCORRECT`.

Для 1С-Битрикс: Управление сайтом нужно передать идентификатор уже существующего домена. Если передано доменное имя или идентификатор несуществующего домена, метод вернет ошибку `DOMAIN_NOT_FOUND` ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание сайта, до `255` символов ||
|| **XML_ID**
[`string`](../../data-types.md) | Внешний идентификатор, до `255` символов ||
|| **ADDITIONAL_FIELDS**
[`object`](../../data-types.md) | Дополнительные поля сайта, например `{"THEME_USE": "Y", "THEME_COLOR": "#ff6366"}`. Доступные коды и значения описаны в статье [Дополнительные поля сайта](./additional-fields.md) ||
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
|#

У нового сайта еще нет страниц, а существование страниц в `LANDING_ID_INDEX`, `LANDING_ID_404` и `LANDING_ID_503` метод не проверяет. Поэтому обычно эти поля задают после создания страниц методом [landing.site.update](./landing-site-update.md). Поля `ACTIVE`, `SPECIAL` и `TPL_CODE` метод игнорирует без ошибки: сайт создается неопубликованным, опубликовать его можно методом [landing.site.publication](./landing-site-publication.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "fields": {
          "TITLE": "База знаний компании",
          "CODE": "",
          "TYPE": "KNOWLEDGE",
          "DESCRIPTION": "Сайт базы знаний"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.add"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "fields": {
          "TITLE": "База знаний компании",
          "CODE": "",
          "TYPE": "KNOWLEDGE",
          "DESCRIPTION": "Сайт базы знаний"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.add"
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
        method: 'landing.site.add',
        params: {
          scope: 'KNOWLEDGE',
          fields: {
            TITLE: 'База знаний компании',
            CODE: '',
            TYPE: 'KNOWLEDGE',
            DESCRIPTION: 'Сайт базы знаний',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created site ID:', result)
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
      async function addSite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.add',
            params: {
              scope: 'KNOWLEDGE',
              fields: {
                TITLE: 'База знаний компании',
                CODE: '',
                TYPE: 'KNOWLEDGE',
                DESCRIPTION: 'Сайт базы знаний',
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
          console.info('Created site ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addSite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.add(
            scope="KNOWLEDGE",
            fields={
                "TITLE": "База знаний компании",
                "CODE": "",
                "TYPE": "KNOWLEDGE",
                "DESCRIPTION": "Сайт базы знаний",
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
                'landing.site.add',
                [
                    'scope' => 'KNOWLEDGE',
                    'fields' => [
                        'TITLE' => 'База знаний компании',
                        'CODE' => '',
                        'TYPE' => 'KNOWLEDGE',
                        'DESCRIPTION' => 'Сайт базы знаний',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding site: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.add',
        {
            scope: 'KNOWLEDGE',
            fields: {
                TITLE: 'База знаний компании',
                CODE: '',
                TYPE: 'KNOWLEDGE',
                DESCRIPTION: 'Сайт базы знаний'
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
        'landing.site.add',
        [
            'scope' => 'KNOWLEDGE',
            'fields' => [
                'TITLE' => 'База знаний компании',
                'CODE' => '',
                'TYPE' => 'KNOWLEDGE',
                'DESCRIPTION' => 'Сайт базы знаний',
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
    res, err := client.Core().Call(ctx, "landing.site.add", b24.Params{
    	"scope": "KNOWLEDGE",
    	"fields": b24.Params{
    		"TITLE":       "База знаний компании",
    		"CODE":        "",
    		"TYPE":        "KNOWLEDGE",
    		"DESCRIPTION": "Сайт базы знаний",
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "scope": "KNOWLEDGE",
        "fields": {
            "TITLE": "База знаний компании",
            "CODE": "",
            "TYPE": "KNOWLEDGE",
            "DESCRIPTION": "Сайт базы знаний"
        }
    });
    let result: Value = client.call_json("landing.site.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 159,
    "time": {
        "start": 1773161828,
        "finish": 1773161828.444154,
        "duration": 0.4441540241241455,
        "processing": 0,
        "date_start": "2026-03-10T19:57:08+03:00",
        "date_finish": "2026-03-10T19:57:08+03:00",
        "operating_reset_at": 1773162428,
        "operating": 0.14034819602966309
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданного сайта ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "DOMAIN_IS_INCORRECT",
    "error_description": "Адрес сайта введен неверно. Вы можете использовать только следующие символы: \"a-z\", \"0-9\", \"-\", \".\"."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: fields | Не передан обязательный параметр `fields` ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "Название сайта" | Не передано поле `fields.TITLE` или передана пустая строка ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "Адрес сайта" | Не передано поле `fields.CODE` ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `ACCESS_DENIED` | Доступ на создание сайта запрещен. | У пользователя нет права «создание» сайтов или в `fields.TYPE` передан тип, недоступный в текущем `scope`, например `MAINPAGE` ||
|| `400` | `SITE_LIMIT_REACHED` | На вашем тарифном плане есть ограничение по количеству созданных или опубликованных сайтов. Чтобы работать с большим числом сайтов, перейдите на другой тарифный план. | Тариф не позволяет создать еще один сайт этого типа ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | Слеш запрещен в адресе сайта. | В середине `fields.CODE` передан символ `/`. Слеши в начале и в конце кода метод удаляет сам ||
|| `400` | `WRONG_CODE_CHARS` | Site address contains forbidden characters. | В `fields.CODE` есть запрещенные символы: одинарные, двойные или обратные кавычки, `$`, `\`, `<`, `>`, круглые или фигурные скобки, управляющие символы ||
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

- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-publication.md)
- [{#T}](../types.md)
- [{#T}](./base-fields.md)
- [{#T}](./additional-fields.md)
