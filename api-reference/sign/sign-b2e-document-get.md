# Получить документ sign.b2e.document.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sign.b2e`](../scopes/permissions.md), [`crm`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом просмотра документов КЭДО

Метод `sign.b2e.document.get` возвращает информацию о документе и участниках подписания.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **uid***
[`string`](../data-types.md) | Уникальный идентификатор документа.

Получить `uid` можно из ответа метода [sign.b2e.document.send](./sign-b2e-document-send.md) или из поля `data.documentUid` событий [OnSignB2eDocumentStatusChanged](./events/on-sign-b2e-document-status-changed.md) и [OnSignB2eMemberStatusChanged](./events/on-sign-b2e-member-status-changed.md) ||
|| **language**
[`string`](../data-types.md) | Язык названий статусов в ответе. Код языка интерфейса Битрикс24, например `ru` или `en`.

Если язык не поддерживается, названия возвращаются на английском. По умолчанию `en` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"uid":"b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sign.b2e.document.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"uid":"b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sign.b2e.document.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentGetResult = {
      uid: string
      state: {
        code: string
        name: string
      }
      members: {
        uid: string
        role: string
        party: number
        user: {
          employeeCode: string
          employeeId: number
          userId: number
        }
        state: {
          code: string
          name: string
        }
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentGetResult>({
        method: 'sign.b2e.document.get',
        params: {
          uid: 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
          language: 'ru',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.uid, result.state.code, result.members.length)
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
      async function getDocument() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sign.b2e.document.get',
            params: {
              uid: 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
              language: 'ru',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.uid, result.state.code, result.members.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDocument)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sign.b2e.document.get(
            uid="b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
            language="ru",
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
                'sign.b2e.document.get',
                [
                    'uid' => 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
                    'language' => 'ru'
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'sign.b2e.document.get',
        {
            uid: 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
            language: 'ru'
        },
        result => {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sign.b2e.document.get',
        [
            'uid' => 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
            'language' => 'ru'
        ]
    );

    if (isset($result['error'])) {
        echo 'Ошибка: ' . $result['error_description'];
    } else {
        echo '<PRE>';
        print_r($result['result']);
        echo '</PRE>';
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sign.b2e.document.get", b24.Params{
    	"uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sign.b2e.document.get: %w", err)
    }

    var item struct {
    	Uid string `json:"uid"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Uid)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c"});
    let result: Value = client.call_json("sign.b2e.document.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
        "state": {
            "code": "in_progress",
            "name": "В процессе"
        },
        "members": [
            {
                "uid": "f1c2d3e4",
                "role": "signer",
                "party": 0,
                "user": {
                    "employeeCode": "EMP-001",
                    "employeeId": 123,
                    "userId": 25
                },
                "state": {
                    "code": "signed",
                    "name": "Подписано"
                }
            }
        ]
    },
    "time": {
        "start": 1739860000.123,
        "finish": 1739860000.456,
        "duration": 0.333,
        "processing": 0.111,
        "date_start": "2025-02-18T09:19:34+03:00",
        "date_finish": "2025-02-18T09:19:34+03:00",
        "operating_reset_at": 1739860600,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Информация о документе и участниках подписания ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля объекта result

#|
|| **Название**
`тип` | **Описание** ||
|| **uid**
[`string`](../data-types.md) | Уникальный идентификатор документа ||
|| **state**
[`object`](../data-types.md) | Текущий статус документа ||
|| **members**
[`array`](../data-types.md) | Участники подписания ||
|#

#### Поля объекта result.state

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../data-types.md) | Код статуса ||
|| **name**
[`string`](../data-types.md) | Название статуса ||
|#

#### Элемент массива result.members

#|
|| **Название**
`тип` | **Описание** ||
|| **uid**
[`string`](../data-types.md) | Уникальный идентификатор участника ||
|| **role**
[`string`](../data-types.md) | Роль участника ||
|| **party**
[`integer`](../data-types.md) | Сторона подписания ||
|| **user**
[`object`](../data-types.md) | Данные пользователя ||
|| **state**
[`object`](../data-types.md) | Статус участника ||
|#

#### Поля объекта result.members.user

#|
|| **Название**
`тип` | **Описание** ||
|| **employeeCode**
[`string`](../data-types.md) | Код сотрудника в HCM Link.

Возвращается только для компании, связанной с HCM Link ||
|| **employeeId**
[`integer`](../data-types.md) | Идентификатор сотрудника в HCM Link.

Возвращается только для компании, связанной с HCM Link ||
|| **userId**
[`integer`](../data-types.md) | Идентификатор пользователя в Битрикс24 ||
|#

#### Поля объекта result.members.state

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../data-types.md) | Код статуса участника ||
|| **name**
[`string`](../data-types.md) | Название статуса участника ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Document not found."
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `ACCESS_DENIED` | Access denied! User authorization required | Запрос выполнен без авторизации пользователя ||
|| `403` | `ACCESS_DENIED` | Access denied! | КЭДО недоступен на Битрикс24, у приложения нет scope `sign.b2e` или `crm`, либо у пользователя нет нужного права в КЭДО ||
|| `400` | `INTERNAL_ERROR` | Internal error | Ошибка при формировании ответа ||
|| `400` | Пустое значение | Document UID is required. | Не передан параметр `uid` или передана пустая строка ||
|| `500` | `INTERNAL_SERVER_ERROR` | Internal server error | В `uid` передан массив или объект. Передавайте `uid` строкой ||
|| `400` | Пустое значение | Document not found. | Документ с указанным `uid` не найден ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sign-b2e-document-send.md)
- [{#T}](./sign-b2e-hcmlink-document-get.md)
- [{#T}](./sign-b2e-company-provider-list.md)
- [{#T}](./events/on-sign-hcm-link-b2e-document-signed.md)
- [{#T}](./index.md)
