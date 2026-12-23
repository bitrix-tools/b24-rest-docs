# Получить список пользовательских типов crm.type.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM или пользователь с правом «Управление смарт-процессами» в настройках прав CRM. Для смарт-процессов цифрового рабочего места — администратор этого рабочего места или пользователь с таким же правом в нем

Метод `crm.type.list` получает список настроек смарт-процессов.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **order**
[`object`](../../../data-types.md)  | Объект формата: `{ field_1: value_1, field_2: value_2, ..., field_n: value_n }`, где
* `field_n`: название поля, по которому будет произведена сортировка выборки смарт-процессов
* `value_n`: значение типа `string`, равное: 
  * `ASC` — сортировка по возрастанию
  * `DESC` — сортировка по убыванию

Доступные поля можно получить методом [crm.type.fields](./crm-type-fields.md). Описание полей приведено в разделе [type](../../data-types.md#type)
 ||
|| **filter**
[`object`](../../../data-types.md)  | Объект формата: `{ field_1: value_1, field_2: value_2, ..., field_n: value_n }`, где
* `field_n`: название поля, по которому будет отфильтрована выборка смарт-процессов
* `value_n`: значение фильтра

Доступные поля можно получить методом [crm.type.fields](./crm-type-fields.md). Описание полей приведено в разделе [type](../../data-types.md#type)

Для выборки из цифрового рабочего места передайте его положительный идентификатор в `filter.customSectionId` без префикса и не задавайте `logic` в корне фильтра.

Фильтр поддерживает вложенные группы условий.
По умолчанию все условия соединяются друг с другом как `AND` (логическое И). Если нужно использовать `OR` (Логическое ИЛИ), то можно передать специальный ключ `logic` со значением `OR`.

К ключам `field_n` можно добавить префикс, уточняющий работу фильтра.
Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `@` — IN, в качестве значения передается массив
- `!@` — NOT IN, в качестве значения передается массив
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск ищет подстроку в любой позиции строки
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, начинающиеся с «мол»
    - `"%мол"` — ищет значения, заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где «мол» может быть в любой позиции
- `%=` — LIKE (аналогично `=%`)
- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск идет с обеих сторон
- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, не начинающиеся с «мол»
    - `"%мол"` — ищет значения, не заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где подстроки «мол» нет в любой позиции
- `!%=` — NOT LIKE (аналогично `!=%`)
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно

 ||
|| **start**
[`integer`](../../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей. По умолчанию `start = 0`.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы. Можно передать значение `next` из предыдущего ответа ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

1. Получить страницу списка смарт-процессов, у которых `title` содержит `5` или `0`, и отсортировать результат по убыванию `id`

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"filter":[{"logic":"OR","0":{"%title":"5"},"1":{"%title":"0"}}],"order":{"id":"DESC"}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.type.list
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"filter":[{"logic":"OR","0":{"%title":"5"},"1":{"%title":"0"}}],"order":{"id":"DESC"},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.type.list
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type CrmTypeItem = {
          id: number
          title: string
          code: string
          createdBy: number
          entityTypeId: number
          customSectionId: number | null
          isCategoriesEnabled: string
          isStagesEnabled: string
          isBeginCloseDatesEnabled: string
          isClientEnabled: string
          isUseInUserfieldEnabled: string
          isLinkWithProductsEnabled: string
          isMycompanyEnabled: string
          isDocumentsEnabled: string
          isSourceEnabled: string
          isObserversEnabled: string
          isRecyclebinEnabled: string
          isAutomationEnabled: string
          isBizProcEnabled: string
          isSetOpenPermissions: string
          isPaymentsEnabled: string
          isCountersEnabled: string
          createdTime: ISODate
          updatedTime: ISODate
          updatedBy: number
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type CrmTypeListResult = {
          types: CrmTypeItem[]
        }

        try {
          // crm.type.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make<CrmTypeListResult>({
            method: 'crm.type.list',
            params: {
              filter: {
                '0': {
                  logic: 'OR',
                  '0': {
                    '%title': '5',
                  },
                  '1': {
                    '%title': '0',
                  },
                },
              },
              order: {
                id: 'DESC',
              },
              start: 0,
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info('Smart process types:', result.types, 'Page size:', result.types.length)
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
          async function listCrmTypes() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              // crm.type.list returns a single page (max 50 records). For the whole result set
              // use a list helper: $b24.actions.v2.callList.make() returns every record as one
              // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
              // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
              // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
              const response = await $b24.actions.v2.call.make({
                method: 'crm.type.list',
                params: {
                  filter: {
                    '0': {
                      logic: 'OR',
                      '0': {
                        '%title': '5',
                      },
                      '1': {
                        '%title': '0',
                      },
                    },
                  },
                  order: {
                    id: 'DESC',
                  },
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
              console.info('Smart process types:', result.types, 'Page size:', result.types.length)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', listCrmTypes)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.list(
                filter={"0": {"logic": "OR", "0": {"%title": "5"}, "1": {"%title": "0"}}},
                order={"id": "DESC"},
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


        Пример `as_list`

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.list(
                filter={"0": {"logic": "OR", "0": {"%title": "5"}, "1": {"%title": "0"}}},
                order={"id": "DESC"},
            ).as_list().response
            result = bitrix_response.result
            for item in result:
                print(item)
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

        Пример `as_list_fast`

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.list(
                filter={"0": {"logic": "OR", "0": {"%title": "5"}, "1": {"%title": "0"}}},
            ).as_list_fast(descending=True).response
            result = bitrix_response.result
            for item in result:
                print(item)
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
            'crm.type.list',
            [
                'filter' => [
                    [
                        'logic' => 'OR',
                        [
                            '%title' => '5',
                        ],
                        [
                            '%title' => '0',
                        ],
                    ],
                ],
                'order' => [
                    'id' => 'DESC',
                ],
            ]
        );

        echo '<PRE>';
        print_r($result);
        echo '</PRE>';
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "filter": [
                {
                    "logic": "OR",
                    "0": {"%title": "5"},
                    "1": {"%title": "0"}
                }
            ],
            "order": {"id": "DESC"}
        });
        let page = client.call("crm.type.list", &params).await?;
        let result: Value = page.decode()?;
        let next = page.next;
        ```

    {% endlist %}

2. Получить список смарт-процессов, у которых:
   - Включены роботы и триггеры (`isAutomationEnabled`)
   - Включен дизайнер бизнес-процессов (`isBizProcEnabled`)
   - Включены свои воронки и туннели продаж (`isCategoriesEnabled`)
   - Включена привязка клиентов (`isClientEnabled`)

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"filter":{"isAutomationEnabled":"Y","isBizProcEnabled":"Y","isCategoriesEnabled":"Y","isClientEnabled":"Y"}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.type.list
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"filter":{"isAutomationEnabled":"Y","isBizProcEnabled":"Y","isCategoriesEnabled":"Y","isClientEnabled":"Y"},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.type.list
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type CrmTypeItem = {
          id: number
          title: string
          code: string
          createdBy: number
          entityTypeId: number
          customSectionId: number | null
          isCategoriesEnabled: string
          isStagesEnabled: string
          isBeginCloseDatesEnabled: string
          isClientEnabled: string
          isUseInUserfieldEnabled: string
          isLinkWithProductsEnabled: string
          isMycompanyEnabled: string
          isDocumentsEnabled: string
          isSourceEnabled: string
          isObserversEnabled: string
          isRecyclebinEnabled: string
          isAutomationEnabled: string
          isBizProcEnabled: string
          isSetOpenPermissions: string
          isPaymentsEnabled: string
          isCountersEnabled: string
          createdTime: ISODate
          updatedTime: ISODate
          updatedBy: number
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type CrmTypeListResult = {
          types: CrmTypeItem[]
        }

        try {
          // crm.type.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make<CrmTypeListResult>({
            method: 'crm.type.list',
            params: {
              filter: {
                isAutomationEnabled: 'Y',
                isBizProcEnabled: 'Y',
                isCategoriesEnabled: 'Y',
                isClientEnabled: 'Y',
              },
              start: 0,
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info('Smart process types:', result.types, 'Page size:', result.types.length)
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
          async function listCrmTypes() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              // crm.type.list returns a single page (max 50 records). For the whole result set
              // use a list helper: $b24.actions.v2.callList.make() returns every record as one
              // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
              // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
              // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
              const response = await $b24.actions.v2.call.make({
                method: 'crm.type.list',
                params: {
                  filter: {
                    isAutomationEnabled: 'Y',
                    isBizProcEnabled: 'Y',
                    isCategoriesEnabled: 'Y',
                    isClientEnabled: 'Y',
                  },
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
              console.info('Smart process types:', result.types, 'Page size:', result.types.length)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', listCrmTypes)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.list(
                filter={
                    "isAutomationEnabled": "Y",
                    "isBizProcEnabled": "Y",
                    "isCategoriesEnabled": "Y",
                    "isClientEnabled": "Y",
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

        Пример `as_list`

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.list(
                filter={
                    "isAutomationEnabled": "Y",
                    "isBizProcEnabled": "Y",
                    "isCategoriesEnabled": "Y",
                    "isClientEnabled": "Y",
                },
            ).as_list().response
            result = bitrix_response.result
            for item in result:
                print(item)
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

        Пример `as_list_fast`

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.list(
                filter={
                    "isAutomationEnabled": "Y",
                    "isBizProcEnabled": "Y",
                    "isCategoriesEnabled": "Y",
                    "isClientEnabled": "Y",
                },
            ).as_list_fast(descending=True).response
            result = bitrix_response.result
            for item in result:
                print(item)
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
            'crm.type.list',
            [
                'filter' => [
                    'isAutomationEnabled' => 'Y',
                    'isBizProcEnabled' => 'Y',
                    'isCategoriesEnabled' => 'Y',
                    'isClientEnabled' => 'Y',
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
        res, err := client.Core().Call(ctx, "crm.type.list", b24.Params{
        	"filter": b24.Params{
        		"isAutomationEnabled": "Y",
        		"isBizProcEnabled":    "Y",
        		"isCategoriesEnabled": "Y",
        		"isClientEnabled":     "Y",
        	},
        }, b24.WithIdempotent())
        if err != nil {
        	return fmt.Errorf("crm.type.list: %w", err)
        }

        // Метод заворачивает ответ в объект с ключом "types".
        raw, ok := b24.Unwrap(res.Result, "types")
        if !ok {
        	return fmt.Errorf("в ответе нет ключа types")
        }

        var items []struct {
        	ID                  b24.ID `json:"id"`
        	Title               string `json:"title"`
        	Code                string `json:"code"`
        	CreatedBy           int    `json:"createdBy"`
        	EntityTypeID        b24.ID `json:"entityTypeId"`
        	IsCategoriesEnabled string `json:"isCategoriesEnabled"`
        }
        if err := json.Unmarshal(raw, &items); err != nil {
        	return fmt.Errorf("разбор ответа: %w", err)
        }
        for _, it := range items {
        	fmt.Println(it.ID)
        }
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "filter": {
                "isAutomationEnabled": "Y",
                "isBizProcEnabled": "Y",
                "isCategoriesEnabled": "Y",
                "isClientEnabled": "Y"
            }
        });
        let page = client.call("crm.type.list", &params).await?;
        let result: Value = page.decode()?;
        let next = page.next;
        ```

    {% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "types": [
            {
                "id": 37,
                "title": "Смарт-процесс #20",
                "code": "",
                "createdBy": 1,
                "entityTypeId": 1256,
                "customSectionId": null,
                "isCategoriesEnabled": "Y",
                "isStagesEnabled": "N",
                "isBeginCloseDatesEnabled": "Y",
                "isClientEnabled": "Y",
                "isUseInUserfieldEnabled": "Y",
                "isLinkWithProductsEnabled": "N",
                "isMycompanyEnabled": "Y",
                "isDocumentsEnabled": "Y",
                "isSourceEnabled": "Y",
                "isObserversEnabled": "Y",
                "isRecyclebinEnabled": "Y",
                "isAutomationEnabled": "Y",
                "isBizProcEnabled": "N",
                "isSetOpenPermissions": "N",
                "isPaymentsEnabled": "N",
                "isCountersEnabled": "N",
                "createdTime": "2024-07-08T17:24:55+02:00",
                "updatedTime": "2024-07-08T17:24:55+02:00",
                "updatedBy": 1
            },
            {
                "id": 32,
                "title": "Смарт-процесс #15",
                "code": "",
                "createdBy": 1,
                "entityTypeId": 1246,
                "customSectionId": null,
                "isCategoriesEnabled": "N",
                "isStagesEnabled": "Y",
                "isBeginCloseDatesEnabled": "N",
                "isClientEnabled": "Y",
                "isUseInUserfieldEnabled": "Y",
                "isLinkWithProductsEnabled": "Y",
                "isMycompanyEnabled": "N",
                "isDocumentsEnabled": "N",
                "isSourceEnabled": "N",
                "isObserversEnabled": "N",
                "isRecyclebinEnabled": "N",
                "isAutomationEnabled": "N",
                "isBizProcEnabled": "Y",
                "isSetOpenPermissions": "Y",
                "isPaymentsEnabled": "N",
                "isCountersEnabled": "N",
                "createdTime": "2024-07-08T17:24:52+02:00",
                "updatedTime": "2024-07-08T17:24:52+02:00",
                "updatedBy": 1
            },
            {
                "id": 27,
                "title": "Смарт-процесс #10",
                "code": "",
                "createdBy": 1,
                "entityTypeId": 1236,
                "customSectionId": null,
                "isCategoriesEnabled": "N",
                "isStagesEnabled": "Y",
                "isBeginCloseDatesEnabled": "Y",
                "isClientEnabled": "Y",
                "isUseInUserfieldEnabled": "N",
                "isLinkWithProductsEnabled": "N",
                "isMycompanyEnabled": "Y",
                "isDocumentsEnabled": "N",
                "isSourceEnabled": "Y",
                "isObserversEnabled": "N",
                "isRecyclebinEnabled": "N",
                "isAutomationEnabled": "Y",
                "isBizProcEnabled": "Y",
                "isSetOpenPermissions": "Y",
                "isPaymentsEnabled": "N",
                "isCountersEnabled": "N",
                "createdTime": "2024-07-08T17:24:50+02:00",
                "updatedTime": "2024-07-08T17:24:50+02:00",
                "updatedBy": 1
            },
            {
                "id": 22,
                "title": "Смарт-процесс #5",
                "code": "",
                "createdBy": 1,
                "entityTypeId": 1226,
                "customSectionId": null,
                "isCategoriesEnabled": "Y",
                "isStagesEnabled": "N",
                "isBeginCloseDatesEnabled": "N",
                "isClientEnabled": "N",
                "isUseInUserfieldEnabled": "Y",
                "isLinkWithProductsEnabled": "Y",
                "isMycompanyEnabled": "N",
                "isDocumentsEnabled": "N",
                "isSourceEnabled": "Y",
                "isObserversEnabled": "Y",
                "isRecyclebinEnabled": "Y",
                "isAutomationEnabled": "N",
                "isBizProcEnabled": "Y",
                "isSetOpenPermissions": "Y",
                "isPaymentsEnabled": "N",
                "isCountersEnabled": "N",
                "createdTime": "2024-07-08T17:24:48+02:00",
                "updatedTime": "2024-07-08T17:24:48+02:00",
                "updatedBy": 1
            }
        ]
    },
    "time": {
        "start": 1720516793.835427,
        "finish": 1720516794.697913,
        "duration": 0.8624858856201172,
        "processing": 0.07323503494262695,
        "date_start": "2024-07-09T11:19:53+02:00",
        "date_finish": "2024-07-09T11:19:54+02:00",
        "operating": 0
    },
    "total": 4
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа. Содержит единственный ключ `types` ||
|| **result.types**
[`type[]`](../../data-types.md#type) | Список настроек смарт-процессов без полей `relations` и `linkedUserFields`. Чтобы получить настройки отдельного смарт-процесса, используйте [crm.type.get](./crm-type-get.md) ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|| **next**
[`integer`](../../../data-types.md) | Смещение следующей страницы. Возвращается, если есть следующая страница и `start` не равен `-1`; передайте его в `start` ||
|| **total**
[`integer`](../../../data-types.md)| Общее количество найденных записей. Не возвращается при `start = -1` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Доступ запрещен"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `allowed_only_intranet_user` | Действие разрешено только интранет-пользователям | Возникает, если пользователь не является интранет-пользователем ||
|| `400` | `ACCESS_DENIED` | Доступ запрещен | У пользователя нет прав, перечисленных в блоке «Кто может выполнять метод» ||
|| `400` | `INVALID_ARG_VALUE` | Invalid filter: field 'field_n' is not allowed in filter | Возникает при передаче недопустимого поля `field_n` в параметр `filter` ||
|| `400` | `INVALID_ARG_VALUE` | Invalid filter: field 'field_n' has invalid value | Возникает при передаче некорректного `value_n` для поля `field_n` в параметр `filter` ||
|| `400` | `INVALID_ARG_VALUE` | Invalid order: field 'field_n' is not allowed in order | Возникает при передаче недопустимого поля `field_n` в параметр `order` ||
|| `400` | `INVALID_ARG_VALUE` | Invalid order: allowed sort directions are ASC, DESC. But got 'invalid_value' for field 'field_n' | Возникает при передаче некорректного `value_n` для поля `field_n` в параметр `order` ||
|#

{% include [системные ошибки](./../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](../../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md)
- [{#T}](./crm-type-add.md)
- [{#T}](./crm-type-update.md)
- [{#T}](./crm-type-get.md)
- [{#T}](./crm-type-get-by-entity-type-id.md)
- [{#T}](./crm-type-delete.md)
- [{#T}](./crm-type-fields.md)
- [{#T}](../../../../tutorials/field-types/how-to-add-user-field-to-spa.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)
- [{#T}](./index.md)
