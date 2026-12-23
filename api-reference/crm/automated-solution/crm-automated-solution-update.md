# Изменить цифровое рабочее место crm.automatedsolution.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24 или пользователь с правом «Редактирование» или «Разрешить изменять настройки» в разделе «Цифровые рабочие места» прав доступа CRM

Метод `crm.automatedsolution.update` изменяет цифровое рабочее место с идентификатором `id`. Поля, которые не переданы, сохраняют прежние значения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор цифрового рабочего места. Его можно получить из ответа метода [crm.automatedsolution.add](./crm-automated-solution-add.md) (`result.automatedSolution.id`) или [crm.automatedsolution.list](./crm-automated-solution-list.md). В Битрикс24 идентификатор виден в колонке `ID` списка цифровых рабочих мест ||
|| **fields***
[`object`](../../data-types.md) | Значения полей [(подробное описание)](#fields) для изменения цифрового рабочего места в виде структуры:

```js
"fields": {
    "title": "значение",
    "typeIds": [],
    "additionalTypeIds": []
}
```
||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../data-types.md) | Название цифрового рабочего места.

Ссылка на цифровое рабочее место строится по названию, поэтому при смене `title` меняется и ссылка. Если `title` передан, он не может быть пустым ||
|| **typeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Массив идентификаторов типов смарт-процессов (`id`), которые нужно привязать к этому рабочему месту. Несуществующие идентификаторы игнорируются без ошибки.

{% note warning %}

Список `typeIds` перезаписывается целиком: передайте полный набор нужных смарт-процессов. Если `typeIds` не передан, привязки не меняются. Отвязанные смарт-процессы возвращаются в CRM. Чтобы отвязать смарт-процесс или перенести его из CRM, нужно также право «Разрешить изменять настройки» CRM

{% endnote %}

 ||
|| **additionalTypeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Массив идентификаторов типов смарт-процессов (`id`, не `entityTypeId`), которые нужно дополнительно разместить в этом рабочем месте. Основное рабочее место у таких смарт-процессов остается другим.

Список `additionalTypeIds` перезаписывается целиком: передайте полный набор нужных смарт-процессов. Пустой массив убирает все дополнительные смарт-процессы. Если `additionalTypeIds` не передан, текущий набор сохраняется, даже если меняется `typeIds`.

Один и тот же смарт-процесс нельзя передать одновременно в `typeIds` и в `additionalTypeIds`.

Добавить в дополнительные смарт-процесс без основного рабочего места, то есть смарт-процесс из CRM, может только администратор CRM ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

1. Изменить название цифрового рабочего места

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":238,"fields":{"title":"HR & Customer Success"}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.update
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":238,"fields":{"title":"HR & Customer Success"},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.update
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionUpdateResult = {
          automatedSolution: {
            id: number
            title: string
            typeIds: number[]
            additionalTypeIds: number[]
          }
        }

        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionUpdateResult>({
            method: 'crm.automatedsolution.update',
            params: {
              id: 238,
              fields: {
                title: 'HR & Customer Success',
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(result.automatedSolution.id, result.automatedSolution.title, result.automatedSolution.typeIds)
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
          async function updateAutomatedSolution() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.update',
                params: {
                  id: 238,
                  fields: {
                    title: 'HR & Customer Success',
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
              console.info(result.automatedSolution.id, result.automatedSolution.title, result.automatedSolution.typeIds)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', updateAutomatedSolution)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.update(
                bitrix_id=238,
                fields={
                    "title": "HR & Customer Success",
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.automatedsolution.update',
            [
                'id' => 238,
                'fields' =>
                [
                    'title' => 'HR & Customer Success'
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
        res, err := client.Core().Call(ctx, "crm.automatedsolution.update", b24.Params{
        	"id": 238,
        	"fields": b24.Params{
        		"title": "HR & Customer Success",
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.update: %w", err)
        }

        // Метод заворачивает ответ в объект с ключом "automatedSolution".
        raw, ok := b24.Unwrap(res.Result, "automatedSolution")
        if !ok {
        	return fmt.Errorf("в ответе нет ключа automatedSolution")
        }

        var item struct {
        	ID    b24.ID `json:"id"`
        	Title string `json:"title"`
        }
        if err := json.Unmarshal(raw, &item); err != nil {
        	return fmt.Errorf("разбор ответа: %w", err)
        }
        fmt.Println(item.ID, item.Title)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({"id": 238, "fields": {"title": "HR & Customer Success"}});
        let result: Value = client.call_json("crm.automatedsolution.update", &params).await?;
        ```

    {% endlist %}

2. Изменить список привязанных смарт-процессов

    Допустим, к цифровому рабочему месту с `id` = `238` привязаны смарт-процессы с `id` = `14` и `158`. Чтобы оставить только один из них, передайте в `typeIds` только нужные смарт-процессы:

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":238,"fields":{"typeIds":[14]}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.update
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":238,"fields":{"typeIds":[14]},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.update
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionUpdateResult = {
          automatedSolution: {
            id: number
            title: string
            typeIds: number[]
            additionalTypeIds: number[]
          }
        }

        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionUpdateResult>({
            method: 'crm.automatedsolution.update',
            params: {
              id: 238,
              fields: {
                typeIds: [14],
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(result.automatedSolution.id, result.automatedSolution.title, result.automatedSolution.typeIds)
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
          async function updateAutomatedSolution() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.update',
                params: {
                  id: 238,
                  fields: {
                    typeIds: [14],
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
              console.info(result.automatedSolution.id, result.automatedSolution.title, result.automatedSolution.typeIds)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', updateAutomatedSolution)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.update(
                bitrix_id=238,
                fields={
                    "typeIds": [
                        14,
                    ],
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.automatedsolution.update',
            [
                'id' => 238,
                'fields' =>
                [
                    'typeIds' => [14]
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
        res, err := client.Core().Call(ctx, "crm.automatedsolution.update", b24.Params{
        	"id": 238,
        	"fields": b24.Params{
        		"typeIds": []int{14},
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.update: %w", err)
        }

        // Метод заворачивает ответ в объект с ключом "automatedSolution".
        raw, ok := b24.Unwrap(res.Result, "automatedSolution")
        if !ok {
        	return fmt.Errorf("в ответе нет ключа automatedSolution")
        }

        var item struct {
        	ID    b24.ID `json:"id"`
        	Title string `json:"title"`
        }
        if err := json.Unmarshal(raw, &item); err != nil {
        	return fmt.Errorf("разбор ответа: %w", err)
        }
        fmt.Println(item.ID, item.Title)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({"id": 238, "fields": {"typeIds": [14]}});
        let result: Value = client.call_json("crm.automatedsolution.update", &params).await?;
        ```

    {% endlist %}

3. Отвязать все смарт-процессы

    Чтобы отвязать все смарт-процессы от цифрового рабочего места, передайте в `typeIds` пустой массив. Смарт-процессы вернутся в CRM.

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":238,"fields":{"typeIds":[]}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.update
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":238,"fields":{"typeIds":[]},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.update
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionUpdateResult = {
          automatedSolution: {
            id: number
            title: string
            typeIds: number[]
            additionalTypeIds: number[]
          }
        }

        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionUpdateResult>({
            method: 'crm.automatedsolution.update',
            params: {
              id: 238,
              fields: {
                typeIds: [],
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(result.automatedSolution.id, result.automatedSolution.title, result.automatedSolution.typeIds)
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
          async function updateAutomatedSolution() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.update',
                params: {
                  id: 238,
                  fields: {
                    typeIds: [],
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
              console.info(result.automatedSolution.id, result.automatedSolution.title, result.automatedSolution.typeIds)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', updateAutomatedSolution)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.update(
                bitrix_id=238,
                fields={
                    "typeIds": [],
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.automatedsolution.update',
            [
                'id' => 238,
                'fields' =>
                [
                    // CRest не передает пустой массив, поэтому передаем пустую строку
                    'typeIds' => ''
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
        res, err := client.Core().Call(ctx, "crm.automatedsolution.update", b24.Params{
        	"id": 238,
        	"fields": b24.Params{
        		"typeIds": []any{},
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.update: %w", err)
        }

        // Метод заворачивает ответ в объект с ключом "automatedSolution".
        raw, ok := b24.Unwrap(res.Result, "automatedSolution")
        if !ok {
        	return fmt.Errorf("в ответе нет ключа automatedSolution")
        }

        var item struct {
        	ID    b24.ID `json:"id"`
        	Title string `json:"title"`
        }
        if err := json.Unmarshal(raw, &item); err != nil {
        	return fmt.Errorf("разбор ответа: %w", err)
        }
        fmt.Println(item.ID, item.Title)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({"id": 238, "fields": {"typeIds": []}});
        let result: Value = client.call_json("crm.automatedsolution.update", &params).await?;
        ```

    {% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "automatedSolution": {
            "id": 238,
            "title": "HR & Customer Success",
            "typeIds": [
                14
            ],
            "additionalTypeIds": []
        }
    },
    "time": {
        "start": 1715849396.642359,
        "finish": 1715849396.954623,
        "duration": 0.31226396560668945,
        "processing": 0.0068209171295166016,
        "date_start": "2024-05-16T11:49:56+03:00",
        "date_finish": "2024-05-16T11:49:56+03:00",
        "operating_reset_at": 1715849996,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **automatedSolution**
[`object`](../../data-types.md) | Цифровое рабочее место после изменения. Объект вложен в `result` [(подробное описание)](#automatedSolution) ||
|| **time**
[`time`](../../data-types.md) | Информация о времени выполнения запроса ||
|#

#### Объект automatedSolution {#automatedSolution}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор цифрового рабочего места ||
|| **title**
[`string`](../../data-types.md) | Название цифрового рабочего места ||
|| **typeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Идентификаторы смарт-процессов, привязанных к рабочему месту. Если привязанных смарт-процессов нет, возвращается пустой массив ||
|| **additionalTypeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Идентификаторы смарт-процессов, которые дополнительно размещены в рабочем месте. Основное рабочее место у них другое. Если дополнительных смарт-процессов нет, возвращается пустой массив ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"BX_EMPTY_REQUIRED",
    "error_description":"Не заполнено обязательное поле \"Название\""
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `ACCESS_DENIED` | Недостаточно прав. Ошибка возникает и в том случае, если пользователь не администратор CRM и передает в `additionalTypeIds` смарт-процесс без основного рабочего места ||
|| `INVALID_ARG_VALUE` | Types can not be both in typeIds and additionalTypeIds: 145. Один и тот же смарт-процесс передан и в `typeIds`, и в `additionalTypeIds` ||
|| `BX_EMPTY_REQUIRED` | Передано пустое значение `title` ||
|| `NOT_FOUND` | Цифровое рабочее место с таким `id` не найдено ||
|| `RESTRICTED_BY_TARIFF` | Рабочее место установлено из Витрины и заблокировано: нужно продлить подписку на Маркетплейс или сменить тариф ||
|| `0` | Нельзя переносить смарт-процессы из рабочих мест, которые установлены из Витрины цифровых рабочих мест ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-update-rest-v3.md)
- [{#T}](./crm-automated-solution-add.md)
- [{#T}](./crm-automated-solution-get.md)
- [{#T}](./crm-automated-solution-list.md)
- [{#T}](./crm-automated-solution-delete.md)
- [{#T}](./crm-automated-solution-fields.md)
