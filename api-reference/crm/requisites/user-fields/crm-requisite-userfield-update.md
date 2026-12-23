# Изменить пользовательское поле реквизита crm.requisite.userfield.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор, пользователь с правом «Разрешить изменять настройки» в CRM

Метод `crm.requisite.userfield.update` изменяет пользовательское поле реквизита.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор пользовательского поля реквизита. Получить идентификатор можно методом [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) ||
|| **fields***
[`object`](../../../data-types.md) | Объект с полями пользовательского поля, которые нужно изменить. Передавайте только изменяемые поля: непереданные поля сохраняют значения. [Описание полей](#fields)

Если `fields` не передать, метод вернет `true` и ничего не изменит ||
|#

### Параметр fields {#fields}

Поля `ENTITY_ID`, `FIELD_NAME`, `USER_TYPE_ID` и `MULTIPLE` задаются при создании. Метод не меняет их и не возвращает ошибку, если они переданы.

#|
|| **Название**
`тип` | **Описание** ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний код поля для обмена с внешними системами ||
|| **SORT**
[`integer`](../../../data-types.md) | Порядок сортировки поля ||
|| **MANDATORY**
[`char`](../../../data-types.md) | Признак обязательного поля. Возможные значения:
- `Y` — обязательное
- `N` — необязательное
||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Показывать ли поле в фильтре списка. Возможные значения:
- `Y` — показывать, метод сохраняет режим фильтра `E` — поиск по маске
- `N` — не показывать

Любое другое значение, включая `I`, `E` и `S`, метод сохраняет как `N` ||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Показывать ли поле в списке. Возможные значения:
- `Y` — показывать
- `N` — не показывать
||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Разрешать ли пользователю редактировать значение. Возможные значения:
- `Y` — разрешать
- `N` — не разрешать
||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения:
- `Y` — участвуют
- `N` — не участвуют
||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подпись в форме редактирования:
- строка задает одну подпись для всех языков
- объект вида `{"ru": "Категория", "en": "Category"}` задает подписи по языкам. Подписи на языках, которых нет в объекте, метод очищает
||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Заголовок колонки в списке. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подпись поля в фильтре. Формат как у `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Сообщение об ошибке при заполнении. Формат как у `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подсказка к полю. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | Варианты значений поля типа `enumeration`. Каждый элемент — объект с ключами:
- `ID` — идентификатор варианта, который нужно изменить или удалить. Получить идентификаторы можно методом [crm.requisite.userfield.list](./crm-requisite-userfield-list.md). Элемент без `ID` добавляется как новый вариант
- `VALUE` — текст варианта
- `SORT` — порядок сортировки
- `DEF` — вариант по умолчанию: `Y` или `N`
- `XML_ID` — внешний код варианта. Если при изменении варианта не передать `XML_ID`, Битрикс24 заменит его новым сгенерированным значением
- `DEL` — `Y`, чтобы удалить вариант

Варианты, которые не переданы в `LIST`, не меняются. Подробнее в описании метода [crm.userfield.enumeration.fields](../../universal/user-defined-fields/crm-userfield-enumeration-fields.md) ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Настройки поля, зависят от типа. Метод меняет только переданные ключи, остальные настройки сохраняются. Ключи для типов `string`, `boolean`, `double`, `datetime` и `enumeration` описаны в [параметре SETTINGS метода crm.requisite.userfield.add](./crm-requisite-userfield-add.md#settings). Для типа `string` значение `ROWS` ограничено диапазоном от `1` до `50` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235,"fields":{"EDIT_FORM_LABEL":"Категория","LIST_COLUMN_LABEL":"Категория","LIST_FILTER_LABEL":"Категория"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235,"fields":{"EDIT_FORM_LABEL":"Категория","LIST_COLUMN_LABEL":"Категория","LIST_FILTER_LABEL":"Категория"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.update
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
        method: 'crm.requisite.userfield.update',
        params: {
          id: 235,
          fields: {
            EDIT_FORM_LABEL: 'Category',
            LIST_COLUMN_LABEL: 'Category',
            LIST_FILTER_LABEL: 'Category',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('User field updated:', result)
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
      async function updateRequisiteUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.update',
            params: {
              id: 235,
              fields: {
                EDIT_FORM_LABEL: 'Category',
                LIST_COLUMN_LABEL: 'Category',
                LIST_FILTER_LABEL: 'Category',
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
          console.info('User field updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateRequisiteUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.update(
            bitrix_id=235,
            fields={
                "EDIT_FORM_LABEL": "Категория",
                "LIST_COLUMN_LABEL": "Категория",
                "LIST_FILTER_LABEL": "Категория",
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
    $title = "Категория";
    
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.requisite.userfield.update',
                [
                    'id' => 235,
                    'fields' => [
                        'EDIT_FORM_LABEL'   => $title,
                        'LIST_COLUMN_LABEL' => $title,
                        'LIST_FILTER_LABEL' => $title
                    ]
                ]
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

    ```js
    const title = "Категория";
    BX24.callMethod(
        "crm.requisite.userfield.update",
        {
            id: 235,
            fields:
            {
                "EDIT_FORM_LABEL": title,
                "LIST_COLUMN_LABEL": title,
                "LIST_FILTER_LABEL": title
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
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

    $title = "Категория";

    $result = CRest::call(
        'crm.requisite.userfield.update',
        [
            'id' => 235,
            'fields' =>
            [
                'EDIT_FORM_LABEL' => $title,
                'LIST_COLUMN_LABEL' => $title,
                'LIST_FILTER_LABEL' => $title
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
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.update", b24.Params{
    	"id": 235,
    	"fields": b24.Params{
    		"EDIT_FORM_LABEL":   "Категория",
    		"LIST_COLUMN_LABEL": "Категория",
    		"LIST_FILTER_LABEL": "Категория",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.update: %w", err)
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
        "id": 235,
        "fields": {
            "EDIT_FORM_LABEL": "Категория",
            "LIST_COLUMN_LABEL": "Категория",
            "LIST_FILTER_LABEL": "Категория"
        }
    });
    let result: Value = client.call_json("crm.requisite.userfield.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1717769551.504986,
        "finish": 1717769551.817433,
        "duration": 0.31244707107543945,
        "processing": 0.04784202575683594,
        "date_start": "2024-06-07T16:12:31+02:00",
        "date_finish": "2024-06-07T16:12:31+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Результат изменения. При успешном вызове метод возвращает `true`, при ошибке — описание ошибки ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_NOT_FOUND",
    "error_description": "The entity with ID '235' is not found."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Параметр `id` не передан или не является положительным целым числом ||
|| `400` | Пустое значение | `Parameter 'fields' must be array.` | Параметр `fields` передан не объектом ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права изменять настройки CRM или поле с указанным `id` относится не к реквизитам ||
|| `400` | `ERROR_NOT_FOUND` | `The entity with ID '235' is not found.` | Пользовательское поле с указанным `id` не найдено ||
|| `400` | `ERROR_CORE` | `Fail to update user field.` | Поле не изменено ||
|| `400` | `ERROR_CORE` | `Fail to save enumeration field values.` | Варианты `LIST` не сохранены, например из-за повторяющегося `XML_ID` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-userfield-add.md)
- [{#T}](./crm-requisite-userfield-get.md)
- [{#T}](./crm-requisite-userfield-list.md)
- [{#T}](./crm-requisite-userfield-delete.md)
