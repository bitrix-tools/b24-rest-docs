# Добавить сообщение в Ленту новостей log.blogpost.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`log`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `log.blogpost.add` добавляет сообщение в Ленту новостей.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **POST_MESSAGE***
[`string`](../data-types.md) | Текст сообщения ||
|| **POST_TITLE**
[`string`](../data-types.md) | Заголовок сообщения.

Если параметр не передан, заголовком станет текст сообщения без BB-кодов и переносов строк ||
|| **DEST**
[`array`](../data-types.md) | Список адресатов, которые получат право на просмотр сообщения. Каждый адресат — отдельная строка массива, например `["UA"]`.

Возможные значения:

- `SG<X>` — рабочие группы и проекты с идентификатором `X`. Идентификатор можно получить методом [sonet_group.get](../sonet-group/sonet-group-get.md)
- `U<X>` — пользователи с идентификатором `X`. Идентификатор можно получить методом [user.get](../user/user-get.md)
- `UA` — все авторизованные пользователи
- `DR<X>` — подразделения компании с идентификатором `X`. Идентификатор можно получить методом [department.get](../departments/department-get.md)

По умолчанию — `UA`, если метод вызывает сотрудник компании и в Битрикс24 разрешено отправлять сообщения всем. В остальных случаях `DEST` обязателен
||
|| **SPERM**
[`array`](../data-types.md) | Устаревший аналог `DEST` ||
|| **FILES**
[`array`](../data-types.md) | Массив файлов в формате, описанном в [работе с файлами](../files/how-to-upload-files.md).

Файлы будут загружены на Диск автора и привязаны к сообщению ||
|| **IMPORTANT**
[`string`](../data-types.md) | Признак важного сообщения.

Возможные значения:

- `Y` — важное сообщение
- `N` — обычное сообщение

По умолчанию — `N` ||
|| **IMPORTANT_DATE_END**
[`string`](../data-types.md) | Дата и время в формате ISO 8601, до которых сообщение считается важным. Дата сохранится, только если `IMPORTANT` = `Y` ||
|| **SITE_ID**
[`string`](../data-types.md) | Идентификатор сайта.

По умолчанию — текущий сайт ||
|| **USER_ID**
[`integer`](../data-types.md) | Идентификатор пользователя, от имени которого публикуется сообщение. Доступно только администраторам.

Идентификатор можно получить методом [user.get](../user/user-get.md)

По умолчанию — пользователь, который вызывает метод ||
|| **TAGS**
[`string`](../data-types.md) | Теги сообщения через запятую, например `регламент,согласование` ||
|| **BACKGROUND_CODE**
[`string`](../data-types.md) | Код фона сообщения ||
|| **PARSE_PREVIEW**
[`string`](../data-types.md) | Автоматическое добавление превью ссылки из текста сообщения.

Возможные значения:

- `Y` — попытаться сформировать превью ссылки из `POST_MESSAGE`
- `N` — не формировать превью

По умолчанию — `N` ||
|| **GRATITUDE_MEDAL**
[`string`](../data-types.md) | Код медали, с которой автор благодарит сотрудников в сообщении.

Возможные значения: `thumbsup`, `gift`, `cup`, `money`, `crown`, `drink`, `cake`, `thefirst`, `flag`, `star`, `heart`, `beer`, `flowers`, `smile`.

Без `GRATITUDE_EMPLOYEES` благодарность не добавится. Если передать код не из списка, сообщение опубликуется без благодарности ||
|| **GRATITUDE_EMPLOYEES**
[`integer[]`](../data-types.md) | Идентификаторы сотрудников, которых благодарят в сообщении.

Идентификатор можно получить методом [user.get](../user/user-get.md) ||
|| **UF_\***
[`any`](../data-types.md) | Пользовательские поля из [списка](#uf-fields). Какие поля доступны, зависит от настроек Битрикс24 ||
|#

### Пользовательские поля{#uf-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **UF_BLOG_POST_FILE**
[`array`](../data-types.md) | Альтернатива `FILES`.

Передавайте список идентификаторов файлов Диска в формате `['n<ID_файла_диска>']`.

Получить идентификатор можно методами [disk.storage.getchildren](../disk/storage/disk-storage-get-children.md) и [disk.folder.getchildren](../disk/folder/disk-folder-get-children.md)

{% note info "" %}

Если передан `FILES`, даже пустой массив, метод не прикрепит файлы из `UF_BLOG_POST_FILE`

{% endnote %} ||
|| **UF_BLOG_POST_IMPRTNT**
[`integer`](../data-types.md) | Признак важного сообщения.

Заполняется автоматически, если `IMPORTANT` = `Y` ||
|| **UF_IMPRTANT_DATE_END**
[`datetime`](../data-types.md#standart-types) | Срок действия важного сообщения.

Заполняется автоматически, если `IMPORTANT` = `Y` и передан `IMPORTANT_DATE_END` ||
|| **UF_BLOG_POST_URL_PRV**
[`integer`](../data-types.md) | Превью ссылки из текста сообщения.

Заполняется автоматически, если `PARSE_PREVIEW` = `Y` и превью удалось сформировать ||
|| **UF_GRATITUDE**
[`integer`](../data-types.md) | Идентификатор благодарности.

Заполняется автоматически, если переданы `GRATITUDE_MEDAL` и `GRATITUDE_EMPLOYEES`. Значение, переданное в `UF_GRATITUDE`, метод не сохраняет ||
|| **UF_BLOG_POST_VOTE**
[`string`](../data-types.md) | Идентификатор нового опроса — произвольная строка с префиксом `n`, например `n1`.

Вопросы и варианты ответов передайте отдельным параметром с идентификатором опроса в имени, например `UF_BLOG_POST_VOTE_n1_DATA` для `n1`. Без этого параметра опрос не создастся ||
|| **UF_BLOG_POST_VOTE_<ID_опроса>_DATA**
[`object`](../data-types.md) | Данные опроса [(подробное описание)](#vote-data) ||
|#

### Параметр UF_BLOG_POST_VOTE_<ID_опроса>_DATA {#vote-data}

#|
|| **Название**
`тип` | **Описание** ||
|| **QUESTIONS***
[`object[]`](../data-types.md) | Вопросы опроса [(подробное описание)](#vote-question).

Метод пропускает варианты ответа без текста и вопросы, у которых нет ни текста, ни вариантов. Если у оставшегося вопроса нет текста или вариантов ответа, сообщение не сохранится: метод вернет ошибку `Blog post hasn't been added` ||
|| **ANONYMITY**
[`integer`](../data-types.md) | Видимость голосов.

Возможные значения:

- `1` — голоса видны всем
- `2` — анонимное голосование
- `0` — не задана, голоса видны, как при `1` ||
|| **OPTIONS**
[`integer`](../data-types.md) | Настройки опроса. Чтобы включить несколько настроек, передайте сумму их значений.

Возможные значения:

- `0` — без настроек
- `1` — можно переголосовать
- `2` — результаты видит только автор опроса

Например, `3` — можно переголосовать, а результаты видит только автор ||
|#

#### Элемент массива QUESTIONS {#vote-question}

#|
|| **Название**
`тип` | **Описание** ||
|| **QUESTION***
[`string`](../data-types.md) | Текст вопроса ||
|| **FIELD_TYPE**
[`integer`](../data-types.md) | Сколько вариантов можно выбрать.

Возможные значения:

- `0` — один вариант
- `1` — несколько вариантов ||
|| **ANSWERS***
[`object[]`](../data-types.md) | Варианты ответа [(подробное описание)](#vote-answer) ||
|#

#### Элемент массива ANSWERS {#vote-answer}

#|
|| **Название**
`тип` | **Описание** ||
|| **MESSAGE***
[`string`](../data-types.md) | Текст варианта ответа ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_TITLE":"Новый регламент","POST_MESSAGE":"С 1 ноября обновляется процесс согласования.","DEST":["UA"],"TAGS":"регламент,согласование,обновление","IMPORTANT":"Y","FILES":[["first-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."],["second-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."]]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/log.blogpost.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_TITLE":"Новый регламент","POST_MESSAGE":"С 1 ноября обновляется процесс согласования.","DEST":["UA"],"TAGS":"регламент,согласование,обновление","IMPORTANT":"Y","FILES":[["first-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."],["second-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."]],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/log.blogpost.add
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
        method: 'log.blogpost.add',
        params: {
          POST_TITLE: 'New regulation',
          POST_MESSAGE: 'As of November 1, the approval process is being updated.',
          DEST: ['UA'],
          TAGS: 'regulation,approval,update',
          IMPORTANT: 'Y',
          FILES: [
            ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
            ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created blog post with ID:', result)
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
      async function addBlogpost() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'log.blogpost.add',
            params: {
              POST_TITLE: 'New regulation',
              POST_MESSAGE: 'As of November 1, the approval process is being updated.',
              DEST: ['UA'],
              TAGS: 'regulation,approval,update',
              IMPORTANT: 'Y',
              FILES: [
                ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created blog post with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addBlogpost)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.log.blogpost.add(
            post_title="New regulation",
            post_message="As of November 1, the approval process is being updated.",
            dest=[
                "UA",
            ],
            tags="regulation,approval,update",
            important="Y",
            files=[
                [
                    "first-image.jpg",
                    "iVBORw0KGgoAAAANSUhEUgAAAAUA...",
                ],
                [
                    "second-image.jpg",
                    "iVBORw0KGgoAAAANSUhEUgAAAAUA...",
                ],
            ],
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
                'log.blogpost.add',
                [
                    'POST_TITLE' => 'Новый регламент',
                    'POST_MESSAGE' => 'С 1 ноября обновляется процесс согласования.',
                    'DEST' => ['UA'],
                    'TAGS' => 'регламент,согласование,обновление',
                    'IMPORTANT' => 'Y',
                    'FILES' => [
                        ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                        ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...']
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding blog post: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'log.blogpost.add',
        {
            POST_TITLE: 'Новый регламент',
            POST_MESSAGE: 'С 1 ноября обновляется процесс согласования.',
            DEST: ['UA'],
            TAGS: 'регламент,согласование,обновление',
            IMPORTANT: 'Y',
            FILES: [
                ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...']
            ]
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
        'log.blogpost.add',
        [
            'POST_TITLE' => 'Новый регламент',
            'POST_MESSAGE' => 'С 1 ноября обновляется процесс согласования.',
            'DEST' => ['UA'],
            'TAGS' => 'регламент,согласование,обновление',
            'IMPORTANT' => 'Y',
            'FILES' => [
                ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...']
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "log.blogpost.add", b24.Params{
    	"POST_TITLE":   "Новый регламент",
    	"POST_MESSAGE": "С 1 ноября обновляется процесс согласования.",
    	"DEST":         []string{"UA"},
    	"TAGS":         "регламент,согласование,обновление",
    	"IMPORTANT":    "Y",
    	"FILES": []any{
    		[]string{"first-image.jpg", "iVBORw0KGgoAAAANSUhEUgAAAAUA..."},
    		[]string{"second-image.jpg", "iVBORw0KGgoAAAANSUhEUgAAAAUA..."},
    	},
    })
    if err != nil {
    	return fmt.Errorf("log.blogpost.add: %w", err)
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
        "POST_TITLE": "Новый регламент",
        "POST_MESSAGE": "С 1 ноября обновляется процесс согласования.",
        "DEST": ["UA"],
        "TAGS": "регламент,согласование,обновление",
        "IMPORTANT": "Y",
        "FILES": [
            ["first-image.jpg", std::env::var("B24_FILE_BASE64")?],
            ["second-image.jpg", std::env::var("B24_FILE_BASE64")?]
        ]
    });
    let result: Value = client.call_json("log.blogpost.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 217,
    "time": {
        "start": 1773750554,
        "finish": 1773750555.955794,
        "duration": 1.955794095993042,
        "processing": 1,
        "date_start": "2026-03-17T15:29:14+03:00",
        "date_finish": "2026-03-17T15:29:15+03:00",
        "operating_reset_at": 1773751154,
        "operating": 0.9908020496368408
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../data-types.md) | Идентификатор созданного сообщения ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR",
    "error_description": "Blog post hasn't been added"
}
```

{% include notitle [Обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR` | Blog post hasn't been added | Сообщение не сохранено, например не передан `POST_MESSAGE` ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR` | No destination specified | Не удалось определить адресатов сообщения. Передайте их в `DEST` ||
|| `400` | `ERROR_ARGUMENT` | Wrong destinations | В `DEST` передан вложенный массив вместо строки с кодом адресата ||
|| `400` | `ERROR_CORE` | Access to one or more message recipients was denied | Нет права публиковать в рабочей группе из `DEST` или в `DEST` есть недоступный пользователь экстранета — внешний пользователь, например клиент или партнер компании. Текст ошибки возвращается на языке Битрикс24 ||
|#

{% include [Системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./log-blogpost-update.md)
- [{#T}](./log-blogpost-get.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-share.md)
- [{#T}](./log-blogpost-getusers-important.md)
- [{#T}](./events/on-live-feed-post-add.md)
