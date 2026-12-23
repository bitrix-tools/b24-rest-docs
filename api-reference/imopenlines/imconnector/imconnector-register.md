# Зарегистрировать коннектор imconnector.register

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imopenlines`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `imconnector.register` регистрирует пользовательский коннектор для открытых линий.

Если вызвать метод повторно с тем же `ID`, метод обновит текущий коннектор. Коннектор другого приложения и встроенный коннектор Битрикс24, например `telegrambot` или `livechat`, зарегистрировать нельзя — метод вернет ошибку `CONNECTOR_ANOTHER_APPLICATION`.

{% note info "" %}

Метод работает только в контексте [приложения](../../../settings/app-installation/index.md).

{% endnote %} 

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`string`](../../data-types.md) | Уникальный идентификатор коннектора. Метод приводит значение к нижнему регистру. Рекомендуется добавлять в начало идентификатора уникальный префикс, чтобы избежать пересечения с текущими и будущими идентификаторами других коннекторов. Для формирования идентификатора используйте цифры, буквы в нижнем регистре и знак подчеркивания `_`. Символ `.` запрещен.

Это значение используйте во всех методах, где требуется идентификатор коннектора — обычно в параметре `CONNECTOR` ||
|| **NAME***
[`string`](../../data-types.md) | Название коннектора в интерфейсе ||
|| **ICON***
[`object`](../../data-types.md) | Параметры основной иконки. 

Структура объекта подробно описана [ниже](#icon) ||
|| **PLACEMENT_HANDLER***
[`string`](../../data-types.md) | URL обработчика встраивания для настроек коннектора. По этому адресу Битрикс24 открывает интерфейс настройки в слайдере для пользователя. Подробнее о встраивании интерфейсов читайте в статье [Механизм встраивания виджетов](../../widgets/index.md) ||
|| **ICON_DISABLED**
[`object`](../../data-types.md) | Параметры иконки неактивного состояния. 

Структура объекта подробно описана [ниже](#icon-disabled) ||
|| **DEL_EXTERNAL_MESSAGES**
[`boolean`](../../data-types.md) | Разрешает удалять входящие сообщения. Значение по умолчанию `true` ||
|| **EDIT_INTERNAL_MESSAGES**
[`boolean`](../../data-types.md) | Разрешает редактировать сообщения операторов. Значение по умолчанию `true` ||
|| **DEL_INTERNAL_MESSAGES**
[`boolean`](../../data-types.md) | Разрешает удалять сообщения операторов. Значение по умолчанию `true` ||
|| **NEWSLETTER**
[`boolean`](../../data-types.md) | Разрешает использовать канал в CRM-рассылках. Значение по умолчанию `true` ||
|| **NEED_SYSTEM_MESSAGES**
[`boolean`](../../data-types.md) | Разрешает отправку системных сообщений в канал. Значение по умолчанию `true` ||
|| **NEED_SIGNATURE**
[`boolean`](../../data-types.md) | Добавляет подпись оператора в сообщения. Значение по умолчанию `true` ||
|| **CHAT_GROUP**
[`boolean`](../../data-types.md) | Признак режима обработки чатов коннектора: `true` — группировка по `chat.id` (групповой чат), `false` — по `user.id` (чат один на один). Значение по умолчанию `false`.

В групповом режиме CRM-трекер входящих сообщений не запускается. Из-за этого стандартная автопривязка CRM и автосоздание элементов CRM могут не выполняться для части диалогов. Если для коннектора нужен чат один на один с автопривязкой CRM, передайте `false` ||
|#

### Параметр ICON {#icon}

#|
|| **Название**
`тип` | **Описание** ||
|| **DATA_IMAGE***
[`string`](../../data-types.md) | Иконка в формате Data URI: строка вида `data:image/<тип>,<данные>`, где тип — `png`, `jpeg`, `gif`, `svg+xml` или `webp`. Размер строки — не больше 512 КБ ||
|| **COLOR**
[`string`](../../data-types.md) | Цвет фона иконки: шестнадцатеричный код, латинское название цвета, `rgb()` или `rgba()`. Пример: `#69acc0` ||
|| **SIZE**
[`string`](../../data-types.md) | Размер фона: `cover`, `contain`, `auto` или длина, например `90%` или `24px`. Для `auto` и длины можно передать два значения через пробел ||
|| **POSITION**
[`string`](../../data-types.md) | Позиция фона: `left`, `right`, `center`, `top`, `bottom` или длина — одно значение или два через пробел. Пример: `center` ||
|#

Данные изображения в `DATA_IMAGE` передавайте одним из способов:
- в base64 — перед запятой добавьте `;base64`
- URL-кодированными, например содержимое SVG. Без кодирования допустимы латинские буквы, цифры и знаки `% ! $ & * , - . / : = ? @ _ ~`. Остальные символы закодируйте: пробел — `%20`, скобки — `%28` и `%29`

Значения `COLOR`, `SIZE` и `POSITION` — не длиннее 64 символов. Если значение поля не подходит под формат, метод вернет ошибку `ICON_INVALID` и назовет поле в описании ошибки.

### Параметр ICON_DISABLED {#icon-disabled}

Формат значений тот же, что в [ICON](#icon).

#|
|| **Название**
`тип` | **Описание** ||
|| **DATA_IMAGE**
[`string`](../../data-types.md) | Иконка неактивного состояния в формате Data URI ||
|| **COLOR**
[`string`](../../data-types.md) | Цвет фона неактивной иконки ||
|| **SIZE**
[`string`](../../data-types.md) | Размер фона неактивной иконки ||
|| **POSITION**
[`string`](../../data-types.md) | Позиция фона неактивной иконки ||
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
        "ID": "myconnector",
        "NAME": "Мой коннектор",
        "ICON": {
          "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
          "COLOR": "#69acc0",
          "SIZE": "90%",
          "POSITION": "center"
        },
        "PLACEMENT_HANDLER": "https://example.com/connector/settings",
        "ICON_DISABLED": {
          "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
          "COLOR": "#99adb3"
        },
        "DEL_EXTERNAL_MESSAGES": true,
        "EDIT_INTERNAL_MESSAGES": true,
        "DEL_INTERNAL_MESSAGES": true,
        "NEWSLETTER": true,
        "NEED_SYSTEM_MESSAGES": true,
        "NEED_SIGNATURE": true,
        "CHAT_GROUP": false,
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imconnector.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<{ result: boolean; error?: string; error_description?: string }>({
        method: 'imconnector.register',
        params: {
          ID: 'myconnector',
          NAME: 'My Connector',
          ICON: {
            DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
            COLOR: '#69acc0',
            SIZE: '90%',
            POSITION: 'center',
          },
          PLACEMENT_HANDLER: 'https://example.com/connector/settings',
          ICON_DISABLED: {
            DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
            COLOR: '#99adb3',
          },
          DEL_EXTERNAL_MESSAGES: true,
          EDIT_INTERNAL_MESSAGES: true,
          DEL_INTERNAL_MESSAGES: true,
          NEWSLETTER: true,
          NEED_SYSTEM_MESSAGES: true,
          NEED_SIGNATURE: true,
          CHAT_GROUP: false,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Connector registered:', result.result)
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
      async function registerConnector() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imconnector.register',
            params: {
              ID: 'myconnector',
              NAME: 'My Connector',
              ICON: {
                DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                COLOR: '#69acc0',
                SIZE: '90%',
                POSITION: 'center',
              },
              PLACEMENT_HANDLER: 'https://example.com/connector/settings',
              ICON_DISABLED: {
                DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                COLOR: '#99adb3',
              },
              DEL_EXTERNAL_MESSAGES: true,
              EDIT_INTERNAL_MESSAGES: true,
              DEL_INTERNAL_MESSAGES: true,
              NEWSLETTER: true,
              NEED_SYSTEM_MESSAGES: true,
              NEED_SIGNATURE: true,
              CHAT_GROUP: false,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Connector registered:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerConnector)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imconnector.register(
            bitrix_id="myconnector",
            name="My Connector",
            icon={
                "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
                "COLOR": "#69acc0",
                "SIZE": "90%",
                "POSITION": "center",
            },
            placement_handler="https://example.com/connector/settings",
            icon_disabled={
                "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
                "COLOR": "#99adb3",
            },
            del_external_messages=True,
            edit_internal_messages=True,
            del_internal_messages=True,
            newsletter=True,
            need_system_messages=True,
            need_signature=True,
            chat_group=False,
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
        'imconnector.register',
        [
            'ID' => 'myconnector',
            'NAME' => 'Мой коннектор',
            'ICON' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#69acc0',
                'SIZE' => '90%',
                'POSITION' => 'center',
            ],
            'PLACEMENT_HANDLER' => 'https://example.com/connector/settings',
            'ICON_DISABLED' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#99adb3',
            ],
            'DEL_EXTERNAL_MESSAGES' => true,
            'EDIT_INTERNAL_MESSAGES' => true,
            'DEL_INTERNAL_MESSAGES' => true,
            'NEWSLETTER' => true,
            'NEED_SYSTEM_MESSAGES' => true,
            'NEED_SIGNATURE' => true,
            'CHAT_GROUP' => false,
        ]
    );
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'imconnector.register',
      {
        ID: 'myconnector',
        NAME: 'Мой коннектор',
        ICON: {
          DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
          COLOR: '#69acc0',
          SIZE: '90%',
          POSITION: 'center',
        },
        PLACEMENT_HANDLER: 'https://example.com/connector/settings',
        ICON_DISABLED: {
          DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
          COLOR: '#99adb3',
        },
        DEL_EXTERNAL_MESSAGES: true,
        EDIT_INTERNAL_MESSAGES: true,
        DEL_INTERNAL_MESSAGES: true,
        NEWSLETTER: true,
        NEED_SYSTEM_MESSAGES: true,
        NEED_SIGNATURE: true,
        CHAT_GROUP: false,
      },
      function(result) {
        console.log(result.data());
      }
    );
    ```

- PHP CRest

    ```php
    $result = CRest::call(
        'imconnector.register',
        [
            'ID' => 'myconnector',
            'NAME' => 'Мой коннектор',
            'ICON' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#69acc0',
                'SIZE' => '90%',
                'POSITION' => 'center',
            ],
            'PLACEMENT_HANDLER' => 'https://example.com/connector/settings',
            'ICON_DISABLED' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#99adb3',
            ],
            'DEL_EXTERNAL_MESSAGES' => true,
            'EDIT_INTERNAL_MESSAGES' => true,
            'DEL_INTERNAL_MESSAGES' => true,
            'NEWSLETTER' => true,
            'NEED_SYSTEM_MESSAGES' => true,
            'NEED_SIGNATURE' => true,
            'CHAT_GROUP' => false,
        ]
    );
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imconnector.register", b24.Params{
    	"ID":   "myconnector",
    	"NAME": "Мой коннектор",
    	"ICON": b24.Params{
    		"DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
    		"COLOR":      "#69acc0",
    		"SIZE":       "90%",
    		"POSITION":   "center",
    	},
    	"PLACEMENT_HANDLER": "https://example.com/connector/settings",
    	"ICON_DISABLED": b24.Params{
    		"DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
    		"COLOR":      "#99adb3",
    	},
    	"DEL_EXTERNAL_MESSAGES":  true,
    	"EDIT_INTERNAL_MESSAGES": true,
    	"DEL_INTERNAL_MESSAGES":  true,
    	"NEWSLETTER":             true,
    	"NEED_SYSTEM_MESSAGES":   true,
    	"NEED_SIGNATURE":         true,
    	"CHAT_GROUP":             false,
    })
    if err != nil {
    	return fmt.Errorf("imconnector.register: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ID": "myconnector",
        "NAME": "Мой коннектор",
        "ICON": {
            "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
            "COLOR": "#69acc0",
            "SIZE": "90%",
            "POSITION": "center"
        },
        "PLACEMENT_HANDLER": "https://example.com/connector/settings",
        "ICON_DISABLED": {
            "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
            "COLOR": "#99adb3"
        },
        "DEL_EXTERNAL_MESSAGES": true,
        "EDIT_INTERNAL_MESSAGES": true,
        "DEL_INTERNAL_MESSAGES": true,
        "NEWSLETTER": true,
        "NEED_SYSTEM_MESSAGES": true,
        "NEED_SIGNATURE": true,
        "CHAT_GROUP": false
    });
    let result: Value = client.call_json("imconnector.register", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1738065600.11,
        "finish": 1738065600.38,
        "duration": 0.27,
        "processing": 0.10,
        "date_start": "2025-01-28T12:00:00+00:00",
        "date_finish": "2025-01-28T12:00:00+00:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Результат регистрации коннектора [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true`, если коннектор успешно зарегистрирован. Если регистрация не выполнена, возвращает `false`, а в объекте появляются поля `error` и `error_description` ||
|| **error**
[`string`](../../data-types.md) | Код ошибки. Возвращается при `result = false` ||
|| **error_description**
[`string`](../../data-types.md) | Описание ошибки. Возвращается при `result = false` ||
|#

## Обработка ошибок

В методе возможны два формата ошибок:

1. HTTP-статус: **200** с `result = false`

  ```json
  {
      "result": {
          "result": false,
          "error": "CONNECTOR_ID_REQUIRED",
          "error_description": "Не указан ID коннектора"
      }
  }
  ```

1. HTTP-статус: **403** для системной ошибки авторизации

  ```json
  {
      "error": "WRONG_AUTH_TYPE",
      "error_description": "Current authorization type is denied for this method Application context required"
  }
  ```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `200` | `APPLICATION_REGISTRATION_ERROR_POINT` | Ошибка регистрации приложения. В идентификаторе коннектора недопустимо использовать точку | В `ID` передан символ `.` ||
|| `200` | `CONNECTOR_ID_REQUIRED` | Не указан ID коннектора | Пустой или нестроковый `ID` ||
|| `200` | `NAME_REQUIRED` | Не указано имя коннектора | Пустой или нестроковый `NAME` ||
|| `200` | `CONNECTOR_ANOTHER_APPLICATION` | Коннектор с таким ID зарегистрирован другим приложением | `ID` занят коннектором другого приложения или встроенным коннектором: `telegrambot`, `livechat`, `viber`, `whatsappbytwilio` и другими ||
|| `200` | `ICON_REQUIRED` | Не указана иконка коннектора | Не передан `ICON.DATA_IMAGE` или передан не как строка ||
|| `200` | `ICON_INVALID` | Некорректное значение поля ICON.COLOR… | Значение поля `DATA_IMAGE`, `COLOR`, `SIZE` или `POSITION` в `ICON` или `ICON_DISABLED` не подходит под формат. Описание называет поле и перечисляет требования к формату ||
|| `200` | `NO_APPLICATION_ID` | Не удалось получить ID приложения | В контексте запроса не найдено приложение ||
|| `200` | `NO_PLACEMENT_HANDLER` | Не удалось получить URL обработчика встраивания | Пустой или нестроковый `PLACEMENT_HANDLER` ||
|| `200` | `APPLICATION_REGISTRATION_ERROR` | Ошибка регистрации приложения | Не удалось завершить регистрацию: данные коннектора и параметры встраивания не были сохранены ||
|| `200` | `GENERAL_CONNECTOR_REGISTRATION_ERROR` | Общая ошибка регистрации коннектора | Прочие ошибки валидации входных данных ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | Метод вызван не в контексте приложения OAuth ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./imconnector-activate.md)
- [{#T}](./imconnector-status.md)
- [{#T}](./imconnector-connector-data-set.md)
- [{#T}](./imconnector-list.md)
- [{#T}](./imconnector-unregister.md)
- [{#T}](./imconnector-send-messages.md)
- [{#T}](./imconnector-update-messages.md)
- [{#T}](./imconnector-delete-messages.md)
- [{#T}](./imconnector-send-status-delivery.md)
- [{#T}](./imconnector-chat-name-set.md)
- [{#T}](../../../tutorials/openlines/example-connector.md)
