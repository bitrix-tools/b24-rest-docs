# Получить поля документа crm.documentgenerator.document.getfields

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами на просмотр и изменение документов генератора документов и доступом к указанному документу

Метод `crm.documentgenerator.document.getfields` возвращает карточку полей уже созданного документа: какие поля доступны, их текущие значения, значения по умолчанию и служебные признаки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**^*^
[`integer`](../../../data-types.md) | Идентификатор документа ||
|| **values**
[`object`](../../../data-types.md) | Объект формата [(подробное описание)](#parameter-values-fields):

```text
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n
}
```

где:
- `field_n` — код поля документа
- `value_n` — значение поля

`values` — это временные подстановки поверх текущих значений документа. Метод берет данные документа, накладывает `values` и пересчитывает поля.

Это позволяет проверить результат без изменения самого документа.

Если `values` не передавать, метод вернет карточку полей на основе текущих данных документа и логики шаблона ||
|#

### Параметр values {#parameter-values-fields}

Состав ключей `values` зависит от шаблона, который использовался для создания документа, поэтому в разных документах может отличаться.

#|
|| **Название**
`тип` | **Описание** ||
|| **DocumentNumber**
[`string`](../../../data-types.md) | Номер документа ||
|| **DocumentCreateTime**
[`string`](../../../data-types.md) | Дата генерации ||
|| **DocumentTitle**
[`string`](../../../data-types.md) | Название документа ||
|| **ClientPhone**
[`string`](../../../data-types.md) | Телефон клиента ||
|| **ClientEmail**
[`string`](../../../data-types.md) | Email клиента ||
|| **ProductsProductName**
```array | string``` | Название товара ||
|| **ProductsProductQuantity**
```array | string``` | Количество ||
|| **TotalSum**
[`string`](../../../data-types.md) | Общая сумма ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Пример получения полей документа, где:
- идентификатор документа — `101`
- значение поля `DocumentNumber` — `2026-001`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":101,"values":{"DocumentNumber":"2026-001"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.document.getfields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":101,"values":{"DocumentNumber":"2026-001"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.document.getfields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DocumentField = {
      title: string
      value: string | unknown[] | null
      default?: string | null
      required?: string
      type?: string
      group?: string[]
      chain?: string | unknown[]
      format?: Record<string, unknown>
      options?: Record<string, unknown>
      hideRow?: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentFieldsResult = {
      documentFields: Record<string, DocumentField>
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentFieldsResult>({
        method: 'crm.documentgenerator.document.getfields',
        params: {
          id: 101,
          values: {
            DocumentNumber: '2026-001',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result.documentFields), result.documentFields)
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
      async function getDocumentFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.documentgenerator.document.getfields',
            params: {
              id: 101,
              values: {
                DocumentNumber: '2026-001',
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
          console.info(Object.keys(result.documentFields), result.documentFields)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDocumentFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.documentgenerator.document.getfields(
            bitrix_id=101,
            values={
                "DocumentNumber": "2026-001",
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.documentgenerator.document.getfields',
                [
                    'id' => 101,
                    'values' => [
                        'DocumentNumber' => '2026-001',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting document fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.document.getfields',
        {
            id: 101,
            values: {
                DocumentNumber: '2026-001',
            },
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.documentgenerator.document.getfields',
        [
            'id' => 101,
            'values' => [
                'DocumentNumber' => '2026-001',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.documentgenerator.document.getfields", b24.Params{
    	"id": 101,
    	"values": b24.Params{
    		"DocumentNumber": "2026-001",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.document.getfields: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "documentFields".
    raw, ok := b24.Unwrap(res.Result, "documentFields")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа documentFields")
    }

    fmt.Printf("%s\n", raw)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 101, "values": {"DocumentNumber": "2026-001"}});
    let result: Value = client.call_json("crm.documentgenerator.document.getfields", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "documentFields": {
            "DocumentNumber": {
                "title": "Номер",
                "value": "2026-001",
                "required": "Y",
                "group": [
                    "Документ"
                ],
                "chain": "this.DOCUMENT.DOCUMENT_NUMBER",
                "default": "2026-001"
            },
            "MyCompanyUfLogo": {
                "title": "Логотип",
                "value": null,
                "type": "IMAGE",
                "group": [
                    "Документ",
                    "Моя компания"
                ],
                "chain": "this.SOURCE.MY_COMPANY.UF_LOGO",
                "default": null
            },
            "MY_COMPANY": {
                "title": "Моя компания",
                "value": [
                    {
                        "value": "340",
                        "title": "Колесо Фортуны",
                        "selected": true
                    },
                    {
                        "value": "358",
                        "title": "Битрикс-Разработка",
                        "selected": false
                    }
                ],
                "group": [
                    "Документ",
                    "Моя компания"
                ]
            }
        }
    },
    "time": {
        "start": 1773909500,
        "finish": 1773909500.192341,
        "duration": 0.19234108924865723,
        "processing": 0,
        "date_start": "2026-03-19T11:38:20+03:00",
        "date_finish": "2026-03-19T11:38:20+03:00",
        "operating_reset_at": 1773910100,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа. Содержит объект [`result`](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **documentFields**
[`object`](../../../data-types.md) | Объект полей документа, где ключом является код поля, а значением — структура [`documentField`](#documentfield) ||
|#

#### Тип documentField {#documentfield}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../../data-types.md) | Название поля ||
|| **value**
```string | array | null``` | Значение поля с учетом переданных в `values` подстановок. Для поля-списка — массив элементов [`listItem`](#listitem) ||
|| **default**
```string | null``` | Значение поля по умолчанию ||
|| **required**
[`char`](../../../data-types.md) | Признак обязательности поля: `Y` или `N` ||
|| **type**
[`string`](../../../data-types.md) | Тип поля, например `IMAGE` ||
|| **group**
[`array`](../../../data-types.md) | Группы, к которым относится поле ||
|| **chain**
```string | array``` | Служебное представление источника значения поля: строка или массив. Состав массива зависит от источника значения ||
|| **format**
[`object`](../../../data-types.md) | Параметры форматирования поля, например `{"currencyId":"RUB","withZeros":true}` ||
|| **options**
[`object`](../../../data-types.md) | Дополнительные параметры поля, например `{"isArray":true}` ||
|| **hideRow**
[`char`](../../../data-types.md) | Служебный признак скрытия строки: `Y` или `N` ||
|#

#### Тип listItem {#listitem}

#|
|| **Название**
`тип` | **Описание** ||
|| **value**
[`string`](../../../data-types.md) | Значение элемента ||
|| **title**
[`string`](../../../data-types.md) | Название элемента ||
|| **selected**
[`boolean`](../../../data-types.md) | Выбран ли элемент ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "DOCGEN_ACCESS_ERROR",
    "error_description": "Access denied"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан обязательный параметр `id` ||
|| `400` | `DOCGEN_ACCESS_ERROR` | Access denied | Нет доступа к документу ||
|| `400` | `0` | Документ не найден | Документ с указанным `id` не найден ||
|| `400` | `0` | You do not have permissions to view documents | Недостаточно прав для просмотра документов генератора ||
|| `400` | `0` | You do not have permissions to modify this document | Недостаточно прав для изменения документов генератора ||
|| `400` | `0` | Module documentgenerator is not installed | Модуль `documentgenerator` недоступен ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-document-generator-document-add.md)
- [{#T}](./crm-document-generator-document-update.md)
- [{#T}](./crm-document-generator-document-get.md)
- [{#T}](./crm-document-generator-document-list.md)
- [{#T}](./crm-document-generator-document-delete.md)
- [{#T}](../templates/crm-document-generator-template-get-fields.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)
