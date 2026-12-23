# Установить настройки коннектора imconnector.connector.data.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imopenlines`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `imconnector.connector.data.set` сохраняет в Битрикс24 настройки пользовательского коннектора на указанной открытой линии: идентификатор внешнего канала, ссылки на него и название.

Настройки попадают в интерфейс оператора только после того, как коннектор включен на этой линии: метод [imconnector.status](./imconnector-status.md) должен вернуть `STATUS: true`.

Когда коннектор выключают вызовом [imconnector.activate](./imconnector-activate.md) с параметром `ACTIVE: 0`, сохраненные настройки удаляются вместе с записью статуса.

{% note info "" %}

Метод работает только в контексте [приложения](../../../settings/app-installation/index.md), которое зарегистрировало коннектор. Подробнее — в разделе [Владелец коннектора](./index.md#connector-owner).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CONNECTOR***
[`string`](../../data-types.md) | Строковый код коннектора, который задали в параметре `ID` при вызове [imconnector.register](./imconnector-register.md) ||
|| **LINE***
[`integer`](../../data-types.md) | Идентификатор открытой линии.

Идентификатор можно получить методами [imopenlines.config.get](../openlines/imopenlines-config-get.md) и [imopenlines.config.list.get](../openlines/imopenlines-config-list-get.md) ||
|| **DATA***
[`object`](../../data-types.md) | Объект настроек канала во внешней системе.

Структура объекта подробно описана [ниже](#data) ||
|#

### Параметр DATA {#data}

Все поля объекта необязательные. Метод не перезаписывает настройки целиком: переданные поля обновляются, а непереданные сохраняют прежние значения.

Пустая строка игнорируется, поэтому очистить уже сохраненное значение методом нельзя.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор канала во внешней системе, например, `channel-123`.

Идентификатор нужно взять из внешней системы. Если готового нет, используйте уникальный ключ, например, комбинацию кода коннектора и идентификатора линии: `myconnector_line107` ||
|| **URL**
[`string`](../../data-types.md) | Полная ссылка на чат или канал во внешней системе ||
|| **URL_IM**
[`string`](../../data-types.md) | Ссылка на чат, которую оператор открывает из интерфейса открытых линий. Если отдельной ссылки для оператора нет, поле можно не передавать — у коннектора останется только `URL` ||
|| **NAME**
[`string`](../../data-types.md) | Название канала, которое видит оператор ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "CONNECTOR":"myconnector",
        "LINE":107,
        "DATA":{
          "ID":"channel-123",
          "URL":"https://example.ru/chats/123",
          "NAME":"Канал поддержки"
        },
        "auth":"**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imconnector.connector.data.set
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
        method: 'imconnector.connector.data.set',
        params: {
          CONNECTOR: 'myconnector',
          LINE: 107,
          DATA: {
            ID: 'channel-123',
            URL: 'https://example.com/chats/123',
            NAME: 'Support Channel',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Connector data saved:', result)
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
      async function setConnectorData() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imconnector.connector.data.set',
            params: {
              CONNECTOR: 'myconnector',
              LINE: 107,
              DATA: {
                ID: 'channel-123',
                URL: 'https://example.com/chats/123',
                NAME: 'Support Channel',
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
          console.info('Connector data saved:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setConnectorData)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imconnector.connector.data.set(
            connector="myconnector",
            line=107,
            data={
                "ID": "channel-123",
                "URL": "https://example.com/chats/123",
                "NAME": "Support Channel",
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
    $result = $b24Service->core->call(
        'imconnector.connector.data.set',
        [
            'CONNECTOR' => 'myconnector',
            'LINE' => 107,
            'DATA' => [
                'ID' => 'channel-123',
                'URL' => 'https://example.ru/chats/123',
                'NAME' => 'Канал поддержки',
            ],
        ]
    );
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'imconnector.connector.data.set',
      {
        CONNECTOR: 'myconnector',
        LINE: 107,
        DATA: {
          ID: 'channel-123',
          URL: 'https://example.ru/chats/123',
          NAME: 'Канал поддержки',
        },
      },
      function(result) {
        console.log(result.data());
      }
    );
    ```

- PHP CRest

    ```php
    $result = CRest::call(
        'imconnector.connector.data.set',
        [
            'CONNECTOR' => 'myconnector',
            'LINE' => 107,
            'DATA' => [
                'ID' => 'channel-123',
                'URL' => 'https://example.ru/chats/123',
                'NAME' => 'Канал поддержки',
            ],
        ]
    );
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imconnector.connector.data.set", b24.Params{
    	"CONNECTOR": "myconnector",
    	"LINE":      107,
    	"DATA": b24.Params{
    		"ID":   "channel-123",
    		"URL":  "https://example.ru/chats/123",
    		"NAME": "Канал поддержки",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imconnector.connector.data.set: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "CONNECTOR": "myconnector",
        "LINE": 107,
        "DATA": {
            "ID": "channel-123",
            "URL": "https://app.example/chats/123",
            "NAME": "Канал поддержки"
        }
    });
    let result: Value = client.call_json("imconnector.connector.data.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773267900.126,
        "finish": 1773267900.489,
        "duration": 0.3630001544952393,
        "processing": 0.0884850025177002,
        "date_start": "2026-03-11T14:25:00+03:00",
        "date_finish": "2026-03-11T14:25:00+03:00",
        "operating_reset_at": 1773268500,
        "operating": 0.0884850025177002
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Всегда `true`, если переданы обязательные параметры: существование коннектора и открытой линии метод не проверяет ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Argument 'DATA' is null or empty",
    "argument": "DATA"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | Метод вызван не в контексте приложения OAuth ||
|| `400` | `ERROR_ARGUMENT` | Argument 'CONNECTOR' is null or empty | Не передан `CONNECTOR` ||
|| `400` | `ERROR_ARGUMENT` | Argument 'LINE' is null or empty | Не передан `LINE` ||
|| `400` | `ERROR_ARGUMENT` | Argument 'DATA' is null or empty | Не передан ключ `DATA`. Пустой объект `DATA` ошибку не вызывает ||
|| `400` | `WRONG_APP_ID` | Wrong app! | Коннектор `CONNECTOR` зарегистрировало другое приложение, коннектор с таким кодом не зарегистрирован или передан код встроенного коннектора. Подробнее — в разделе [Владелец коннектора](./index.md#connector-owner) ||
|#

В теле ошибки `ERROR_ARGUMENT` приходит дополнительное поле `argument` с именем параметра — разбирать текст сообщения не нужно.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./imconnector-register.md)
- [{#T}](./imconnector-activate.md)
- [{#T}](./imconnector-status.md)
- [{#T}](./imconnector-list.md)
- [{#T}](./imconnector-unregister.md)
- [{#T}](./imconnector-send-messages.md)
- [{#T}](./imconnector-update-messages.md)
- [{#T}](./imconnector-delete-messages.md)
- [{#T}](./imconnector-send-status-delivery.md)
- [{#T}](./imconnector-chat-name-set.md)
- [{#T}](../../../tutorials/openlines/example-connector.md)
