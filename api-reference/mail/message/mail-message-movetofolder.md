# Переместить письма в папку mail.message.movetofolder

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к почтовому ящику, где находятся письма. Для `action: "delete"` дополнительно нужно право на удаление писем

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `mail.message.movetofolder` перемещает письма в папку, спам или корзину почтового ящика.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **messageIds***
[`array`](../../data-types.md) | Непустой массив идентификаторов писем, не больше 100 элементов.

Все письма в запросе должны лежать в одной папке. Для `action: "move"` письма также должны быть из одного почтового ящика.

Идентификаторы можно получить методом [mail.message.list](./mail-message-list.md) ||
|| **action***
[`string`](../../data-types.md) | Действие с письмами. Регистр важен.

Возможные значения:

- `move` — переместить в папку из `folder`
- `spam` — переместить в папку спама ящика
- `delete` — переместить в корзину ящика. Если письма уже в корзине, метод удаляет их безвозвратно ||
|| **folder**
[`string`](../../data-types.md) | Папка, в которую нужно переместить письма. Обязателен, если `action` равно `move`.

Передайте имя папки или полный путь к ней на почтовом сервере, например `INBOX/Archive`. Регистр не важен.

Если указана папка спама или корзины, метод работает как `action: "spam"` или `action: "delete"`. Если указана папка входящих, метод возвращает письма из спама во входящие ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/mail.message.movetofolder`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageIds":[15,16],"action":"spam"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.message.movetofolder
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageIds":[15,16],"action":"spam","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.message.movetofolder
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MoveToFolderResult = {
      success: boolean
      movedCount: number
      action: string
    }

    try {
      const response = await $b24.actions.v3.call.make<MoveToFolderResult>({
        method: 'mail.message.movetofolder',
        params: {
          messageIds: [15, 16],
          action: 'spam',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Обработано писем:', result.movedCount, 'Действие:', result.action)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function moveToFolder() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.message.movetofolder',
            params: {
              messageIds: [15, 16],
              action: 'spam',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Обработано писем:', result.movedCount, 'Действие:', result.action)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', moveToFolder)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.mail.message.movetofolder(
            message_ids=[
                15,
                16,
            ],
            action='spam',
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'mail.message.movetofolder',
                [
                    'messageIds' => [15, 16],
                    'action' => 'spam'
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'mail.message.movetofolder',
        {
            messageIds: [15, 16],
            action: 'spam'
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'mail.message.movetofolder',
        [
            'messageIds' => [15, 16],
            'action' => 'spam'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "mail.message.movetofolder", b24.Params{
    	"messageIds": []int{15, 16},
    	"action":     "spam",
    })
    if err != nil {
    	return fmt.Errorf("mail.message.movetofolder: %w", err)
    }

    var item struct {
    	Success    bool   `json:"success"`
    	MovedCount int    `json:"movedCount"`
    	Action     string `json:"action"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Success, item.MovedCount)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"messageIds": [15, 16], "action": "spam"});
    let result: Value = client.call_json("mail.message.movetofolder", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "success": true,
        "movedCount": 2,
        "action": "spam"
    },
    "time": {
        "start": 1779819678,
        "finish": 1779819678.84803,
        "duration": 0.8480300903320312,
        "processing": 0,
        "date_start": "2026-05-26T21:21:18+03:00",
        "date_finish": "2026-05-26T21:21:18+03:00",
        "operating_reset_at": 1779820278,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с результатом операции ||
|| **success**
[`boolean`](../../data-types.md) | Результат операции. В успешном ответе всегда `true`: если письма не перемещены, метод возвращает ошибку ||
|| **movedCount**
[`integer`](../../data-types.md) | Количество обработанных писем. В счет входят только письма, к которым у пользователя есть доступ: недоступные и несуществующие идентификаторы метод пропускает ||
|| **action**
[`string`](../../data-types.md) | Выполненное действие: `move`, `spam` или `delete` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Parameter \"action\" must be \"move\", \"spam\", or \"delete\".",
                "field": "INVALID_ACTION"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

HTTP-статус: **400**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В ответе с этим кодом поле `field` содержит не имя параметра, а код причины ошибки. У части ошибок поля `field` нет. Тексты ошибок, которые возвращает почтовый модуль, приходят на языке Битрикс24.

#|
|| **Значение field** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_MESSAGEIDS` | Parameter "messageIds" is required and must be a non-empty array. | Передайте `messageIds` непустым массивом. Число или строка вместо массива тоже вызывают эту ошибку ||
|| `MISSING_ACTION` | Parameter "action" is required. | Передайте `action` ||
|| `INVALID_ACTION` | Parameter "action" must be "move", "spam", or "delete". | Передайте `move`, `spam` или `delete` в нижнем регистре ||
|| `MISSING_FOLDER` | Parameter "folder" is required when action is "move". | Передайте `folder` или используйте `action: "spam"`, `action: "delete"` ||
|| нет | No accessible messages found. | Ни одно письмо из `messageIds` не найдено или у пользователя нет доступа к их почтовым ящикам. Проверьте идентификаторы методом [mail.message.list](./mail-message-list.md) ||
|| нет | All messages must belong to the same mailbox. | Для `action: "move"` переданы письма из разных почтовых ящиков. Разделите запрос по ящикам ||
|| `MAIL_CLIENT_MESSAGES_MULTIPLE_FOLDERS` | Выберите письма из одной папки | Письма лежат в разных папках. Разделите запрос по папкам ||
|| `MAIL_CLIENT_MOVE_TO_SELF_FOLDER` | Письмо уже находится в указанной папке | Письма уже лежат в папке `folder`. Исключите их из запроса ||
|| `MAIL_CLIENT_MAILBOX_NOT_FOUND` | Ящик не найден | Папка `folder` не найдена в почтовом ящике. Проверьте имя или путь папки ||
|| `MAIL_CLIENT_FOLDER_IS_DISABLED` | Archive не является папкой | Папка `folder` отключена для синхронизации. Выберите другую папку ||
|| `MAIL_CLIENT_SPAM_FOLDER_NOT_SELECTED_ERROR` | Не указано, в какую папку перемещать спам | В настройках почтового ящика не выбрана папка спама. Выберите ее в настройках ящика ||
|| `MAIL_CLIENT_TRASH_FOLDER_NOT_SELECTED_ERROR` | Не указано, в какую папку перемещать удаленные письма | В настройках почтового ящика не выбрана папка корзины. Выберите ее в настройках ящика ||
|| `MAIL_CLIENT_MESSAGES_NOT_FOUND` | Письма синхронизируются. Попробуйте выполнить это действие позже. | Письма еще синхронизируются с почтовым сервером. Так бывает с письмами, которые только что отправлены методами `mail.message.send`, `mail.message.reply` и `mail.message.forward`. Повторите запрос позже ||
|| `MAIL_CLIENT_SYNC_ERROR` | Ошибка при синхронизации данных | Почтовый сервер не выполнил операцию. Повторите запрос позже ||
|| `MAILBOX_MIGRATION_ACTION_BLOCKED` | The mailbox action is unavailable while its migration is active | Почтовый ящик переносится. Повторите запрос после завершения переноса ||
|| `MAILBOX_MIGRATION_STATUS_UNAVAILABLE` | The mailbox migration status is temporarily unavailable | Статус переноса ящика временно недоступен. Повторите запрос позже ||
|#

Если в `messageIds` больше 100 элементов, Битрикс24 возвращает HTTP-статус **500** и ошибку `INTERNAL_SERVER_ERROR`. Разделите письма на несколько запросов.

#### Ошибка доступа

HTTP-статус: **403**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Для `action: "delete"` или перемещения в папку корзины у пользователя нет права на удаление писем. Попросите администратора выдать право в настройках прав почты ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./mail-message-list.md)
- [{#T}](./mail-message-get.md)
