# Добавить получателей в сообщение Ленты новостей log.blogpost.share

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`log`](../scopes/permissions.md)
>
> Кто может выполнять метод: автор сообщения, его получатели или администратор. Если сообщение пришло пользователю через рабочую группу, ему нужно право писать в ней сообщения. В коробочной версии добавить получателей может и пользователь с правом «полный доступ» к модулю «Блоги»

Метод `log.blogpost.share` добавляет новых получателей к сообщению Ленты новостей.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **POST_ID***
[`integer`](../data-types.md) | Идентификатор сообщения.

Получить идентификатор можно методом [log.blogpost.get](./log-blogpost-get.md) ||
|| **DEST***
[`array`](../data-types.md) \| [`string`](../data-types.md) | Новые получатели сообщения — массив кодов или один код строкой. Прежние получатели доступ не потеряют. Получателей в неподдерживаемом формате метод пропускает без ошибки.

Возможные значения:

- `SG<X>` — рабочие группы и проекты с идентификатором `X`. Идентификатор можно получить методом [sonet_group.get](../sonet-group/sonet-group-get.md)
- `U<X>` — пользователи с идентификатором `X`. Идентификатор можно получить методом [user.get](../user/user-get.md)
- `UA` — все авторизованные пользователи
- `DR<X>` — подразделения компании с идентификатором `X`. Идентификатор можно получить методом [department.get](../departments/department-get.md)

Код `UA` сработает, только если в Битрикс24 разрешено отправлять сообщения всем. Коды `DR<X>` метод пропустит, если его вызывает пользователь экстранета
||
|| **USER_ID**
[`integer`](../data-types.md) | Идентификатор пользователя, от имени которого добавляются получатели. Доступно только администраторам.

Идентификатор можно получить методом [user.get](../user/user-get.md)

По умолчанию — пользователь, который вызывает метод ||
|| **SITE_ID**
[`string`](../data-types.md) | Идентификатор сайта, например `s1`.

По умолчанию — текущий сайт ||
|| **BLOG_ID**
[`integer`](../data-types.md) | Идентификатор блога, в котором опубликовано сообщение. Идентификатор указан в поле `BLOG_ID` элемента результата метода [log.blogpost.get](./log-blogpost-get.md).

По умолчанию — блог сообщения из `POST_ID` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"DEST":["SG69","DR4"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/log.blogpost.share
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"DEST":["SG69","DR4"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/log.blogpost.share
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
        method: 'log.blogpost.share',
        params: {
          POST_ID: 217,
          DEST: ['SG69', 'DR4'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recipients added:', result)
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
      async function shareBlogPost() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'log.blogpost.share',
            params: {
              POST_ID: 217,
              DEST: ['SG69', 'DR4'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recipients added:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', shareBlogPost)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.log.blogpost.share(
            post_id=217,
            dest=[
                "SG69",
                "DR4",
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
                'log.blogpost.share',
                [
                    'POST_ID' => 217,
                    'DEST' => ['SG69', 'DR4']
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error sharing blog post: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'log.blogpost.share',
        {
            POST_ID: 217,
            DEST: ['SG69', 'DR4']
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
        'log.blogpost.share',
        [
            'POST_ID' => 217,
            'DEST' => ['SG69', 'DR4']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "log.blogpost.share", b24.Params{
    	"POST_ID": 217,
    	"DEST":    []string{"SG69", "DR4"},
    })
    if err != nil {
    	return fmt.Errorf("log.blogpost.share: %w", err)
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
    let params = json!({"POST_ID": 217, "DEST": ["SG69", "DR4"]});
    let result: Value = client.call_json("log.blogpost.share", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773814878,
        "finish": 1773814878.602921,
        "duration": 0.6029210090637207,
        "processing": 0,
        "date_start": "2026-03-18T09:21:18+03:00",
        "date_finish": "2026-03-18T09:21:18+03:00",
        "operating_reset_at": 1773815478,
        "operating": 0.284437894821167
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../data-types.md) | `true`, если запрос выполнен без ошибки.

Если все получатели из `DEST` уже получают сообщение, метод никого не добавит, но вернет `true`. Администратору `true` придет и для несуществующего `POST_ID`.

Проверить, что получатель добавлен, можно методом [log.blogpost.get](./log-blogpost-get.md) без `POST_ID`: передайте в параметре `LOG_RIGHTS` код получателя, например `["U1"]`, и сообщение должно оказаться в списке. Для `UA` передайте `G2` вместо `UA` ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Wrong destinations"
}
```

{% include notitle [Обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Wrong post ID | `POST_ID` не передан или не больше нуля ||
|| `400` | Пустое значение | Wrong destinations | `DEST` не передан или в нем нет ни одного получателя в поддерживаемом формате ||
|| `400` | Пустое значение | No read perms | Пользователь не автор и не получатель сообщения или получил его через рабочую группу без права писать в ней ||
|| `400` | Пустое значение | No permissions to share by this user (ID =`<ID>`) | В `DEST` ровно одна рабочая группа, и в ней сообщения пользователя публикуются только после проверки модератором ||
|| `400` | Пустое значение | Access to one or more message recipients was denied | Нет права публиковать в рабочей группе из `DEST` или в `DEST` есть недоступный пользователь экстранета — внешний пользователь, например клиент или партнер компании. Текст ошибки возвращается на языке Битрикс24 ||
|#

{% include [Системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./log-blogpost-add.md)
- [{#T}](./log-blogpost-update.md)
- [{#T}](./log-blogpost-get.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-getusers-important.md)
