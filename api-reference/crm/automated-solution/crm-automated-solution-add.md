# Создать цифровое рабочее место crm.automatedsolution.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24 или пользователь с правом «Редактирование» или «Разрешить изменять настройки» в разделе «Цифровые рабочие места» прав доступа CRM

Метод `crm.automatedsolution.add` создает цифровое рабочее место.

В облачном Битрикс24 максимальное количество цифровых рабочих мест зависит от тарифа. В коробочной версии лимит задается опцией `automated_solution_limit` модуля `crm`, по умолчанию — 200. В лимит входят все рабочие места, в том числе установленные из Витрины.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей [(подробное описание)](#fields) для создания цифрового рабочего места в виде структуры:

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

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **title***
[`string`](../../data-types.md) | Название цифрового рабочего места. По названию строится ссылка на раздел рабочего места в Битрикс24 ||
|| **typeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Массив идентификаторов типов смарт-процессов (`id`), которые нужно привязать к этому рабочему месту. Если не передан, рабочее место создается без смарт-процессов. Несуществующие идентификаторы игнорируются без ошибки.

Если смарт-процесс уже привязан к другому рабочему месту или к CRM, при привязке к новому рабочему месту он убирается из прежнего места. Чтобы перенести смарт-процесс из CRM, нужно также право «Разрешить изменять настройки» CRM.

Цифровое рабочее место без смарт-процессов не выводится в левом меню, но его можно найти в списке цифровых рабочих мест ||
|| **additionalTypeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Массив идентификаторов типов смарт-процессов (`id`, не `entityTypeId`), которые нужно дополнительно разместить в этом рабочем месте. Основное рабочее место у таких смарт-процессов остается другим. Если не передан, рабочее место создается без дополнительных смарт-процессов.

Один и тот же смарт-процесс нельзя передать одновременно в `typeIds` и в `additionalTypeIds`.

Добавить в дополнительные смарт-процесс без основного рабочего места, то есть смарт-процесс из CRM, может только администратор CRM ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

1. Создать цифровое рабочее место и сразу привязать к нему смарт-процессы

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"fields":{"title":"HR","typeIds":[1,2,3]}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.add
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"fields":{"title":"HR","typeIds":[1,2,3]},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.add
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionAddResult = {
          automatedSolution: {
            id: number
            title: string
            typeIds: number[]
            additionalTypeIds: number[]
          }
        }

        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionAddResult>({
            method: 'crm.automatedsolution.add',
            params: {
              fields: {
                title: 'HR',
                typeIds: [1, 2, 3],
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(result.automatedSolution)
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
          async function addAutomatedSolution() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.add',
                params: {
                  fields: {
                    title: 'HR',
                    typeIds: [1, 2, 3],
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
              console.info(result.automatedSolution)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', addAutomatedSolution)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.add(
                fields={
                    "title": "HR",
                    "typeIds": [
                        1,
                        2,
                        3,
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
            'crm.automatedsolution.add',
            [
                'fields' =>
                [
                    'title' => 'HR',
                    'typeIds' => [1, 2, 3]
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
        res, err := client.Core().Call(ctx, "crm.automatedsolution.add", b24.Params{
        	"fields": b24.Params{
        		"title":   "HR",
        		"typeIds": []int{1, 2, 3},
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.add: %w", err)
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
        let params = json!({"fields": {"title": "HR", "typeIds": [1, 2, 3]}});
        let result: Value = client.call_json("crm.automatedsolution.add", &params).await?;
        ```

    {% endlist %}

2. Создать цифровое рабочее место без смарт-процессов

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"fields":{"title":"HR"}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.add
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"fields":{"title":"HR"},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.add
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionAddResult = {
          automatedSolution: {
            id: number
            title: string
            typeIds: number[]
            additionalTypeIds: number[]
          }
        }

        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionAddResult>({
            method: 'crm.automatedsolution.add',
            params: {
              fields: {
                title: 'HR',
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(result.automatedSolution)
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
          async function addAutomatedSolution() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.add',
                params: {
                  fields: {
                    title: 'HR',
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
              console.info(result.automatedSolution)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', addAutomatedSolution)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.add(
                fields={
                    "title": "HR",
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
            'crm.automatedsolution.add',
            [
                'fields' =>
                [
                    'title' => 'HR'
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
        res, err := client.Core().Call(ctx, "crm.automatedsolution.add", b24.Params{
        	"fields": b24.Params{
        		"title": "HR",
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.add: %w", err)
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
        let params = json!({"fields": {"title": "HR"}});
        let result: Value = client.call_json("crm.automatedsolution.add", &params).await?;
        ```

    {% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "automatedSolution": {
            "id": 1,
            "title": "HR",
            "typeIds": [
                1,
                2,
                3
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
[`object`](../../data-types.md) | Созданное цифровое рабочее место. Объект вложен в `result` [(подробное описание)](#automatedSolution) ||
|| **time**
[`time`](../../data-types.md) | Информация о времени выполнения запроса ||
|#

#### Объект automatedSolution {#automatedSolution}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор созданного цифрового рабочего места. Передайте его в параметр `id` методов [crm.automatedsolution.update](./crm-automated-solution-update.md), [crm.automatedsolution.get](./crm-automated-solution-get.md) и [crm.automatedsolution.delete](./crm-automated-solution-delete.md) ||
|| **title**
[`string`](../../data-types.md) | Название цифрового рабочего места ||
|| **typeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Идентификаторы смарт-процессов, привязанных к рабочему месту. Если при создании `typeIds` не передан, возвращается пустой массив ||
|| **additionalTypeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Идентификаторы смарт-процессов, которые дополнительно размещены в рабочем месте. Основное рабочее место у них другое. Если дополнительных смарт-процессов нет, возвращается пустой массив ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "BX_EMPTY_REQUIRED",
    "error_description":"Не заполнено обязательное поле \"Название\""
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `ACCESS_DENIED` | Недостаточно прав. Ошибка возникает и в том случае, если пользователь не администратор CRM и передает в `additionalTypeIds` смарт-процесс без основного рабочего места ||
|| `INVALID_ARG_VALUE` | Types can not be both in typeIds and additionalTypeIds: 145. Один и тот же смарт-процесс передан и в `typeIds`, и в `additionalTypeIds` ||
|| `ADDRESS_BUSY` | Другое сохранение адреса пока не завершено, попробуйте ещё раз. Адрес раздела занят параллельной операцией, ожидание — до 3 секунд ||
|| `ADDRESS_ALREADY_EXISTS` | Адрес уже занят другим разделом, укажите новый ||
|| `LIMIT_EXCEEDED` | Превышено количество доступных цифровых рабочих мест ||
|| `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле ||
|| `0` | Нельзя переносить смарт-процессы из рабочих мест, которые установлены из Витрины цифровых рабочих мест ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-add-rest-v3.md)
- [{#T}](./crm-automated-solution-update.md)
- [{#T}](./crm-automated-solution-get.md)
- [{#T}](./crm-automated-solution-list.md)
- [{#T}](./crm-automated-solution-delete.md)
- [{#T}](./crm-automated-solution-fields.md)