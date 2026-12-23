# Получить доступные пользователю сообщения Ленты новостей log.blogpost.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`log`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `log.blogpost.get` возвращает сообщения Ленты новостей, доступные текущему пользователю.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **POST_ID**
[`integer`](../data-types.md) | Фильтрация по идентификатору сообщения.

Идентификатор указан в поле `ID` элемента результата метода.

Если параметр передан, фильтрация по `LOG_RIGHTS` игнорируется ||
|| **LOG_RIGHTS**
[`array`](../data-types.md) | Фильтрация по получателям, у которых есть право на просмотр сообщения.

Возможные значения:

- `SG<X>` — рабочие группы и проекты с идентификатором `X`. Идентификатор можно получить методом [sonet_group.get](../sonet-group/sonet-group-get.md)
- `U<X>` — пользователи с идентификатором `X`. Идентификатор можно получить методом [user.get](../user/user-get.md)
- `UA` — все авторизованные пользователи
- `DR<X>` — подразделения компании с идентификатором `X`. Идентификатор можно получить методом [department.get](../departments/department-get.md)

Параметр применяется, только если не передан `POST_ID`. Если не переданы оба параметра, метод возвращает все сообщения, доступные текущему пользователю
||
|| **LOG_DATE_FROM**
[`string`](../data-types.md) | Нижняя граница периода публикации сообщения в формате ISO 8601. Задается в пользовательском времени. Если указаны `LOG_DATE_FROM` и `LOG_DATE_TO`, значение `LOG_DATE_FROM` не должно быть позже `LOG_DATE_TO`. Пустая строка не ограничивает выборку ||
|| **LOG_DATE_TO**
[`string`](../data-types.md) | Верхняя граница периода публикации сообщения в формате ISO 8601. Задается в пользовательском времени. Если значение не указано или передана пустая строка, верхняя граница периода не применяется ||
|| **FIRST_ID**
[`integer`](../data-types.md) | Идентификатор записи Ленты новостей для курсорной навигации вперед. Метод вернет сообщения с идентификаторами больше указанного значения. Если переданы `FIRST_ID` и `LAST_ID`, применяется `FIRST_ID`. Значение `0` или пустая строка начинает выборку с края списка ||
|| **LAST_ID**
[`integer`](../data-types.md) | Идентификатор записи Ленты новостей для курсорной навигации назад. Метод вернет сообщения с идентификаторами меньше указанного значения. Значение `0` или пустая строка начинает выборку с края списка ||
|| **LIMIT**
[`integer`](../data-types.md) | Размер страницы в курсорном режиме. По умолчанию — `50`. Неположительное или нечисловое значение заменяется значением по умолчанию. Максимальное значение — `200` ||
|| **start**
[`integer`](../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, необходимо передавать значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N - 1) * 50`, где `N` — номер нужной страницы ||
|#

{% note info "" %}

Передайте `FIRST_ID` или `LAST_ID`, чтобы включить курсорный режим. В этом режиме параметр `start` игнорируется, а `LIMIT` задает размер страницы. Метод сортирует записи по ID и не подсчитывает их общее количество, поэтому обход большой ленты не замедляется к ее концу из-за смещения. Без курсоров метод использует постраничную навигацию через `start` по 50 записей и сортирует записи по дате обновления.

`LOG_DATE_FROM` и `LOG_DATE_TO` ограничивают выборку в обоих режимах.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/log.blogpost.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/log.blogpost.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each BlogPostItem returned in result[]
    type BlogPostItem = {
      ID: string
      BLOG_ID: string
      PUBLISH_STATUS: string
      TITLE: string
      AUTHOR_ID: string
      ENABLE_COMMENTS: string
      NUM_COMMENTS: string
      CODE: string | null
      MICRO: string
      DETAIL_TEXT: string
      DATE_PUBLISH: ISODate | null
      CATEGORY_ID: string
      HAS_SOCNET_ALL: string
      HAS_TAGS: string
      HAS_IMAGES: string
      HAS_PROPS: string
      HAS_COMMENT_IMAGES: string | null
      FILES: number[]
    }

    try {
      // log.blogpost.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<BlogPostItem[]>({
        method: 'log.blogpost.get',
        params: {
          POST_ID: 217,
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Blog posts count:', result.length, 'First post title:', result[0]?.TITLE)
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
      async function getBlogPosts() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // log.blogpost.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'log.blogpost.get',
            params: {
              POST_ID: 217,
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Blog posts count:', result.length, 'First post title:', result[0]?.TITLE)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBlogPosts)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.log.blogpost.get(
            post_id=217,
            start=0,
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
                'log.blogpost.get',
                [
                    'POST_ID' => 217
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error retrieving blog post: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'log.blogpost.get',
        {
            POST_ID: 217
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'log.blogpost.get',
        [
            'POST_ID' => 217
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "log.blogpost.get", b24.Params{
    	"POST_ID": 217,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("log.blogpost.get: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"POST_ID": 217});
    let result: Value = client.call_json("log.blogpost.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Пример ответа без курсора:

```json
{
    "result": [
        {
        "ID": "217",
        "BLOG_ID": "299",
        "PUBLISH_STATUS": "P",
        "TITLE": "Новый регламент",
        "AUTHOR_ID": "1269",
        "ENABLE_COMMENTS": "Y",
        "NUM_COMMENTS": "0",
        "CODE": null,
        "MICRO": "N",
        "DETAIL_TEXT": "С 1 ноября обновляется процесс согласования.",
        "DATE_PUBLISH": "2026-03-17T15:29:15+03:00",
        "CATEGORY_ID": "9,11,13",
        "HAS_SOCNET_ALL": "N",
        "HAS_TAGS": "Y",
        "HAS_IMAGES": "N",
        "HAS_PROPS": "Y",
        "HAS_COMMENT_IMAGES": null,
        "UF_BLOG_POST_DOC": {
            "ID": "1",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_DOC",
            "USER_TYPE_ID": "file",
            "XML_ID": "UF_BLOG_POST_DOC",
            "SORT": "100",
            "MULTIPLE": "Y",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "Y",
            "SETTINGS": {
            "SIZE": 20,
            "LIST_WIDTH": 0,
            "LIST_HEIGHT": 0,
            "MAX_SHOW_SIZE": 0,
            "MAX_ALLOWED_SIZE": 0,
            "EXTENSIONS": [],
            "TARGET_BLANK": "Y",
            "DEFAULT_VIEW": null
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "file",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\FileType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\FileType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\FileType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "Файл",
            "BASE_TYPE": "file"
            },
            "VALUE": false,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_BLOG_POST_URL_PRV": {
            "ID": "5",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_URL_PRV",
            "USER_TYPE_ID": "url_preview",
            "XML_ID": "UF_BLOG_POST_URL_PRV",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "Y",
            "SETTINGS": [],
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "url_preview",
            "CLASS_NAME": "Bitrix\\Main\\UrlPreview\\UrlPreviewUserType",
            "DESCRIPTION": "Содержимое ссылки",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_GRATITUDE": {
            "ID": "9",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_GRATITUDE",
            "USER_TYPE_ID": "integer",
            "XML_ID": "UF_GRATITUDE",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "SIZE": 20,
            "MIN_VALUE": 0,
            "MAX_VALUE": 0,
            "DEFAULT_VALUE": null
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "integer",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\IntegerType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "Целое число",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_BLOG_POST_FILE": {
            "ID": "19",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_FILE",
            "USER_TYPE_ID": "disk_file",
            "XML_ID": "UF_BLOG_POST_FILE",
            "SORT": "100",
            "MULTIPLE": "Y",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "Y",
            "SETTINGS": {
            "IBLOCK_ID": null,
            "SECTION_ID": null,
            "UF_TO_SAVE_ALLOW_EDIT": false
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "disk_file",
            "CLASS_NAME": "Bitrix\\Disk\\Uf\\FileUserType",
            "DESCRIPTION": "Файл (Диск)",
            "BASE_TYPE": "int",
            "TAG": ["DISK FILE ID", "DOCUMENT ID"]
            },
            "VALUE": [505],
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": "a:1:{i:0;i:505;}",
            "CUSTOM_DATA": {
            "PHOTO_TEMPLATE": "gallery"
            }
        },
        "UF_BLOG_POST_IMPRTNT": {
            "ID": "83",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_IMPRTNT",
            "USER_TYPE_ID": "integer",
            "XML_ID": "UF_BLOG_POST_IMPRTNT",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "SIZE": 20,
            "MIN_VALUE": 0,
            "MAX_VALUE": 0,
            "DEFAULT_VALUE": null
            },
            "EDIT_FORM_LABEL": "Важное сообщение",
            "LIST_COLUMN_LABEL": "Важное",
            "LIST_FILTER_LABEL": "Важное",
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "integer",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\IntegerType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "Целое число",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_IMPRTANT_DATE_END": {
            "ID": "85",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_IMPRTANT_DATE_END",
            "USER_TYPE_ID": "datetime",
            "XML_ID": "UF_IMPRTANT_DATE_END",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "DEFAULT_VALUE": {
                "TYPE": "NONE",
                "VALUE": ""
            },
            "USE_SECOND": "Y",
            "USE_TIMEZONE": "N"
            },
            "EDIT_FORM_LABEL": "Срок действия",
            "LIST_COLUMN_LABEL": "Срок",
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "datetime",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\DateTimeType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\DateTimeType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\DateTimeType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "Дата со временем",
            "BASE_TYPE": "datetime"
            },
            "VALUE": "",
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_BLOG_POST_VOTE": {
            "ID": "131",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_VOTE",
            "USER_TYPE_ID": "vote",
            "XML_ID": "UF_BLOG_POST_VOTE",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "CHANNEL_ID": 1,
            "UNIQUE": 8,
            "UNIQUE_IP_DELAY": {
                "DELAY": "10",
                "DELAY_TYPE": "D"
            },
            "NOTIFY": "I"
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "vote",
            "CLASS_NAME": "Bitrix\\Vote\\Uf\\VoteUserType",
            "DESCRIPTION": "Опрос",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_MAIL_MESSAGE": {
            "ID": "439",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_MAIL_MESSAGE",
            "USER_TYPE_ID": "mail_message",
            "XML_ID": "",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": null,
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "mail_message",
            "CLASS_NAME": "Bitrix\\Mail\\MessageUserType",
            "DESCRIPTION": "Письмо (email)",
            "BASE_TYPE": "int",
            "VIEW_CALLBACK": ["Bitrix\\Mail\\MessageUserType", "getPublicView"],
            "EDIT_CALLBACK": ["Bitrix\\Mail\\MessageUserType", "getPublicEdit"],
            "onBeforeSave": ["Bitrix\\Mail\\MessageUserType", "onBeforeSave"],
            "onDelete": ["Bitrix\\Mail\\MessageUserType", "onDelete"]
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "FILES": [505]
        }
    ],
    "total": 1,
    "time": {
        "start": 1773754540,
        "finish": 1773754540.902101,
        "duration": 0.9021010398864746,
        "processing": 0,
        "date_start": "2026-03-17T16:35:40+03:00",
        "date_finish": "2026-03-17T16:35:40+03:00",
        "operating_reset_at": 1773755140,
        "operating": 0
    }
}
```

При передаче `FIRST_ID` или `LAST_ID` форма ответа меняется. Поле `result` содержит объект с сообщениями под последовательными числовыми ключами и полем `next`. В `next` приходит ID последней прочитанной записи ленты, а не значение поля `ID` самого сообщения. Передавайте это значение в тот же параметр курсора для следующего запроса. Поле `total` в курсорном режиме отсутствует.

Сокращенный пример ответа с курсором — остальные поля сообщения и служебное поле `time` опущены:

```json
{
    "result": {
        "0": {
            "ID": "217",
            "TITLE": "Новый регламент"
        },
        "next": 305
    }
}
```

Если записи ленты были прочитаны, `next` возвращается даже при неполной странице или пустом списке сообщений. Обход завершен, когда `next` отсутствует. Тогда `result` — пустой массив.

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../data-types.md), [`object`](../data-types.md) | Список сообщений Ленты новостей. Без курсора возвращается массив. При передаче `FIRST_ID` или `LAST_ID` возвращается объект с сообщениями под числовыми ключами и полем `next`. Поля каждого сообщения перечислены в следующих строках таблицы.

Пустой массив без курсора означает, что нет записей, удовлетворяющих фильтру. В курсорном режиме пустой массив без `next` означает конец обхода ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор сообщения ||
|| **BLOG_ID**
[`integer`](../data-types.md) | Идентификатор блога, к которому относится сообщение ||
|| **PUBLISH_STATUS**
[`string`](../data-types.md) | Статус публикации сообщения ||
|| **TITLE**
[`string`](../data-types.md) | Заголовок сообщения ||
|| **AUTHOR_ID**
[`integer`](../data-types.md) | Идентификатор автора сообщения ||
|| **ENABLE_COMMENTS**
[`string`](../data-types.md) | Разрешены ли комментарии ||
|| **NUM_COMMENTS**
[`integer`](../data-types.md) | Количество комментариев ||
|| **CODE**
[`string`](../data-types.md) | Символьный код сообщения ||
|| **MICRO**
[`string`](../data-types.md) | Признак микросообщения ||
|| **DETAIL_TEXT**
[`string`](../data-types.md) | Текст сообщения ||
|| **DATE_PUBLISH**
[`datetime`](../data-types.md#standart-types) | Дата и время публикации ||
|| **CATEGORY_ID**
[`string`](../data-types.md) | Идентификаторы тегов (категорий) через запятую ||
|| **HAS_SOCNET_ALL**
[`string`](../data-types.md) | Признак публикации для всех авторизованных пользователей ||
|| **HAS_TAGS**
[`string`](../data-types.md) | Признак наличия тегов ||
|| **HAS_IMAGES**
[`string`](../data-types.md) | Признак наличия изображений  ||
|| **HAS_PROPS**
[`string`](../data-types.md) | Признак наличия пользовательских полей ||
|| **HAS_COMMENT_IMAGES**
[`string`](../data-types.md) | Признак наличия изображений в комментариях ||
|| **UF_\***
[`object`](../data-types.md) | Пользовательские поля сообщения. Набор полей зависит от настроек портала. Формат каждого поля описан [ниже](#result-uf-object) ||
|| **UF_BLOG_POST_DOC**
[`object`](../data-types.md) | Дополнительное поле с файлами ||
|| **UF_BLOG_POST_URL_PRV**
[`object`](../data-types.md) | Данные превью ссылки из текста сообщения, если превью удалось сформировать ||
|| **UF_GRATITUDE**
[`object`](../data-types.md) | Служебное поле для функционала Благодарность ||
|| **UF_BLOG_POST_FILE**
[`object`](../data-types.md) | Файлы Диска, прикрепленные к сообщению ||
|| **UF_BLOG_POST_IMPRTNT**
[`object`](../data-types.md) | Признак важного сообщения ||
|| **UF_IMPRTANT_DATE_END**
[`object`](../data-types.md) | Дата и время, до которых сообщение считается важным ||
|| **UF_BLOG_POST_VOTE**
[`object`](../data-types.md) | Данные опроса, если к сообщению прикреплен опрос ||
|| **UF_MAIL_MESSAGE**
[`object`](../data-types.md) | Связь сообщения с почтой ||
|| **FILES**
[`array`](../data-types.md) | Массив ID файлов из `UF_BLOG_POST_FILE` ||
|| **next**
[`integer`](../data-types.md) | Без курсора — значение на верхнем уровне ответа для постраничной навигации, если есть следующая страница. В курсорном режиме — поле внутри `result` с ID последней прочитанной записи ленты. Отсутствие поля означает конец обхода ||
|| **total**
[`integer`](../data-types.md) | Общее количество найденных элементов. Возвращается только без курсора ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект UF_* {#result-uf-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор пользовательского поля ||
|| **ENTITY_ID**
[`string`](../data-types.md) | Объект поля ||
|| **FIELD_NAME**
[`string`](../data-types.md) | Код пользовательского поля ||
|| **USER_TYPE_ID**
[`string`](../data-types.md) | Тип пользовательского поля ||
|| **XML_ID**
[`string`](../data-types.md) | Внешний код поля ||
|| **SORT**
[`integer`](../data-types.md) | Порядок сортировки поля ||
|| **MULTIPLE**
[`string`](../data-types.md) | Признак множественного поля ||
|| **MANDATORY**
[`string`](../data-types.md) | Признак обязательности ||
|| **SHOW_FILTER**
[`string`](../data-types.md) | Признак отображения поля в фильтре ||
|| **SHOW_IN_LIST**
[`string`](../data-types.md) | Признак отображения поля в списках ||
|| **EDIT_IN_LIST**
[`string`](../data-types.md) | Признак редактирования поля в списках ||
|| **IS_SEARCHABLE**
[`string`](../data-types.md) | Признак участия поля в поиске ||
|| **SETTINGS**
[`object`](../data-types.md) | Настройки поля в зависимости от типа ||
|| **EDIT_FORM_LABEL**
[`string`](../data-types.md) | Подпись поля в форме редактирования ||
|| **LIST_COLUMN_LABEL**
[`string`](../data-types.md) | Подпись поля в колонках списка ||
|| **LIST_FILTER_LABEL**
[`string`](../data-types.md) | Подпись поля в фильтре ||
|| **ERROR_MESSAGE**
[`string`](../data-types.md) | Текст ошибки поля ||
|| **HELP_MESSAGE**
[`string`](../data-types.md) | Подсказка для поля ||
|| **USER_TYPE**
[`object`](../data-types.md) | Описание [типа пользовательского поля](#result-uf-user-type) ||
|| **VALUE**
[`string`](../data-types.md) | Значение поля ||
|| **ENTITY_VALUE_ID**
[`integer`](../data-types.md) | Идентификатор сообщения, к которому относится значение поля ||
|| **VALUE_EXISTS**
[`boolean`](../data-types.md) | Признак наличия значения поля ||
|| **VALUE_RAW**
[`string`](../data-types.md) | Сырое значение поля ||
|| **CUSTOM_DATA**
[`object`](../data-types.md) | Дополнительные данные поля ||
|#

#### Объект USER_TYPE {#result-uf-user-type}

#|
|| **Название**
`тип` | **Описание** ||
|| **USER_TYPE_ID**
[`string`](../data-types.md) | Идентификатор типа пользовательского поля ||
|| **CLASS_NAME**
[`string`](../data-types.md) | PHP-класс обработчика типа поля ||
|| **EDIT_CALLBACK**
[`array`](../data-types.md) | Обработчик, который формирует интерфейс редактирования поля ||
|| **VIEW_CALLBACK**
[`array`](../data-types.md) | Обработчик, который формирует отображение поля в интерфейсе просмотра ||
|| **USE_FIELD_COMPONENT**
[`boolean`](../data-types.md) | Признак использования стандартного компонента поля ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Название типа поля ||
|| **BASE_TYPE**
[`string`](../data-types.md) | Базовый тип значения ||
|| **TAG**
[`array`](../data-types.md) | Дополнительные теги типа поля ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Wrong date format in LOG_DATE_FROM"
}
```

{% include notitle [Обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `ERROR_ARGUMENT` | `Wrong date format in LOG_DATE_FROM` | В `LOG_DATE_FROM` передана дата в неверном формате ||
|| `ERROR_ARGUMENT` | `Wrong date format in LOG_DATE_TO` | В `LOG_DATE_TO` передана дата в неверном формате ||
|| `ERROR_ARGUMENT` | `LOG_DATE_FROM is later than LOG_DATE_TO` | Нижняя граница периода `LOG_DATE_FROM` позже верхней границы `LOG_DATE_TO` ||
|| `ERROR_ARGUMENT` | `Wrong FIRST_ID value` | В `FIRST_ID` передано отрицательное или нечисловое значение ||
|| `ERROR_ARGUMENT` | `Wrong LAST_ID value` | В `LAST_ID` передано отрицательное или нечисловое значение ||
|#

{% include [Системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./log-blogpost-add.md)
- [{#T}](./log-blogpost-update.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-share.md)
- [{#T}](./log-blogpost-getusers-important.md)
