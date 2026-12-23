# Добавить новый шаблон crm.documentgenerator.template.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

Метод `crm.documentgenerator.template.add` добавляет новый шаблон документа.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields**^*^
[`object`](../../../data-types.md) | Объект с параметрами шаблона [(подробнее)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**^*^
[`string`](../../../data-types.md) | Название шаблона ||
|| **file**^*^
[`file`](../../../data-types.md) | Файл шаблона в формате `["имя_файла.docx", "base64_контент"]`. Можно передать в `base64` или в `multipart/form-data`. Подробнее: [Как загружать файлы](../../../files/how-to-upload-files.md) ||
|| **numeratorId**^*^
[`integer`](../../../data-types.md) | Идентификатор нумератора. Список доступных нумераторов можно получить методом [crm.documentgenerator.numerator.list](../numerator/crm-document-generator-numerator-list.md) ||
|| **region**^*^
[`string`](../../../data-types.md) | Регион шаблона, например `ru`. Доступные коды регионов возвращает [documentgenerator.region.list](../../../document-generator/region/document-generator-region-list.md) ||
|| **entityTypeId**^*^
[`array`](../../../data-types.md) | Массив идентификаторов типов CRM-объектов, для которых доступен шаблон.

Метод игнорирует идентификаторы, которым не соответствует доступный поставщик данных. Передайте хотя бы один поддерживаемый идентификатор.

Значения стандартных типов приведены в таблице [Тип объекта CRM](../../data-types.md#object_type).

Для объектов с воронками добавляется суффикс воронки, например:
- `2_category_0` — сделка, воронка `0`
- `31_1` — счет, воронка `1`

Для смарт-процессов указывается `entityTypeId` типа из [crm.type.list](../../universal/user-defined-object-types/crm-type-list.md) или [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md), например:
- `177` — элемент смарт-процесса с `entityTypeId = 177`
- `177_1` — элемент смарт-процесса с воронкой `1` ||
|| **users**
[`array`](../../../data-types.md) | Массив кодов прав доступа, например `["UA"]`

Поддерживаются коды доступа:
- `UA` — все пользователи
- `U<id>` — пользователь
- `G<id>` — группа пользователей
- `D<id>` — отдел
- `DR<id>` — отдел с подотделами
- `IU<id>` — пользователь интранета
- `SG<id>`, `SG<id>_A`, `SG<id>_E`, `SG<id>_K` — рабочая группа/проект
- `SU<id>`, `SU<id>_M` — пользователь соцсети
- `CHAT<id>` — чат
- `AD`, `AE`, `AT`, `ATD`, `ATE`, `ATT` (и варианты с идентификатором) — роль в структуре
- `SND<id>`, `SNDR<id>`, `SNT<id>`, `SNTR<id>` — структурные коды подразделений и команд

Если параметр не передан или передан пустым, в доступ автоматически добавляется текущий пользователь (`U<id>`) ||
|| **active**
[`char`](../../../data-types.md) | Активность шаблона: `Y` или `N`. По умолчанию `Y` ||
|| **withStamps**
[`char`](../../../data-types.md) | Подставлять печать и подпись: `Y` или `N`. По умолчанию `N` ||
|| **sort**
[`integer`](../../../data-types.md) | Индекс сортировки ||
|| **timezone**
```string | null``` | Часовой пояс шаблона: канонический идентификатор IANA, например `Europe/Moscow`. Пустая строка или `null` сбрасывает значение. Учитывается при включенной поддержке часовых поясов ||
|| **titlePattern**
```string | null``` | Шаблон названия документа. Пустая строка или `null` сбрасывает значение. Учитывается при включенной поддержке шаблона названия ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Пример добавления шаблона документа, где:
- название шаблона — `Шаблон КП из REST`
- идентификатор нумератора — `49`
- регион шаблона — `ru`
- идентификаторы типов CRM-объектов — `2` и `2_category_0`
- код прав доступа — `UA`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Шаблон КП из REST","file":["template.docx","**base64_encoded_content**"],"numeratorId":49,"region":"ru","entityTypeId":["2","2_category_0"],"users":["UA"],"active":"Y","withStamps":"N","sort":500}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Шаблон КП из REST","file":["template.docx","**base64_encoded_content**"],"numeratorId":49,"region":"ru","entityTypeId":["2","2_category_0"],"users":["UA"],"active":"Y","withStamps":"N","sort":500},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.template.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TemplateAddResult = {
      template: {
        id: string,
        name: string,
        region: string,
        code: string | null,
        download: string,
        downloadMachine: string,
        timezone?: string | null,
        titlePattern?: string | null,
        active: string,
        moduleId: string,
        numeratorId: string,
        withStamps: string,
        users: Record<string, string>,
        isDeleted: string,
        sort: string,
        entityTypeId: string[],
        createTime: ISODate,
        updateTime: ISODate,
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<TemplateAddResult>({
        method: 'crm.documentgenerator.template.add',
        params: {
          fields: {
            name: 'Шаблон КП из REST',
            file: ['template.docx', '**base64_encoded_content**'],
            numeratorId: 49,
            region: 'ru',
            entityTypeId: ['2', '2_category_0'],
            users: ['UA'],
            active: 'Y',
            withStamps: 'N',
            sort: 500,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.template.id, result.template.name)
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
      async function addTemplate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.documentgenerator.template.add',
            params: {
              fields: {
                name: 'Шаблон КП из REST',
                file: ['template.docx', '**base64_encoded_content**'],
                numeratorId: 49,
                region: 'ru',
                entityTypeId: ['2', '2_category_0'],
                users: ['UA'],
                active: 'Y',
                withStamps: 'N',
                sort: 500,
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
          console.info(result.template.id, result.template.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTemplate)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.documentgenerator.template.add(
            fields={
                "name": "Шаблон КП из REST",
                "file": [
                    "template.docx",
                    "**base64_encoded_content**",
                ],
                "numeratorId": 49,
                "region": "ru",
                "entityTypeId": [
                    "2",
                    "2_category_0",
                ],
                "users": [
                    "UA",
                ],
                "active": "Y",
                "withStamps": "N",
                "sort": 500,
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
                'crm.documentgenerator.template.add',
                [
                    'fields' => [
                        'name' => 'Шаблон КП из REST',
                        'file' => [
                            'template.docx',
                            '**base64_encoded_content**',
                        ],
                        'numeratorId' => 49,
                        'region' => 'ru',
                        'entityTypeId' => ['2', '2_category_0'],
                        'users' => ['UA'],
                        'active' => 'Y',
                        'withStamps' => 'N',
                        'sort' => 500,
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
        echo 'Error adding template: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.template.add',
        {
            fields: {
                name: 'Шаблон КП из REST',
                file: ['template.docx', '**base64_encoded_content**'],
                numeratorId: 49,
                region: 'ru',
                entityTypeId: ['2', '2_category_0'],
                users: ['UA'],
                active: 'Y',
                withStamps: 'N',
                sort: 500,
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
        'crm.documentgenerator.template.add',
        [
            'fields' => [
                'name' => 'Шаблон КП из REST',
                'file' => [
                    'template.docx',
                    '**base64_encoded_content**',
                ],
                'numeratorId' => 49,
                'region' => 'ru',
                'entityTypeId' => ['2', '2_category_0'],
                'users' => ['UA'],
                'active' => 'Y',
                'withStamps' => 'N',
                'sort' => 500,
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
    res, err := client.Core().Call(ctx, "crm.documentgenerator.template.add", b24.Params{
    	"fields": b24.Params{
    		"name":         "Шаблон КП из REST",
    		"file":         []string{"template.docx", "**base64_encoded_content**"},
    		"numeratorId":  49,
    		"region":       "ru",
    		"entityTypeId": []string{"2", "2_category_0"},
    		"users":        []string{"UA"},
    		"active":       "Y",
    		"withStamps":   "N",
    		"sort":         500,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.template.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "template".
    raw, ok := b24.Unwrap(res.Result, "template")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа template")
    }

    var item struct {
    	ID       b24.ID `json:"id"`
    	Name     string `json:"name"`
    	Region   string `json:"region"`
    	Download string `json:"download"`
    	Active   string `json:"active"`
    	ModuleID string `json:"moduleId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Шаблон КП из REST",
            "file": ["template.docx", std::env::var("B24_FILE_BASE64")?],
            "numeratorId": 49,
            "region": "ru",
            "entityTypeId": ["2", "2_category_0"],
            "users": ["UA"],
            "active": "Y",
            "withStamps": "N",
            "sort": 500
        }
    });
    let result: Value = client.call_json("crm.documentgenerator.template.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "template": {
            "id": "41",
            "name": "Шаблон КП из REST",
            "region": "ru",
            "code": null,
            "download": "https://mysite.ru/bitrix/services/main/ajax.php?action=crm.documentgenerator.template.download&SITE_ID=s1&id=41",
            "active": "Y",
            "moduleId": "crm",
            "numeratorId": "49",
            "withStamps": "N",
            "users": {
                "UA": "UA"
            },
            "isDeleted": "N",
            "sort": "500",
            "downloadMachine": "https://mysite.ru/rest/crm.documentgenerator.template.download.json?...",
            "entityTypeId": [
                "2",
                "2_category_0"
            ],
            "createTime": "2026-03-18T15:54:20+03:00",
            "updateTime": "2026-03-18T15:54:20+03:00"
        }
    },
    "time": {
        "start": 1773838459,
        "finish": 1773838460.813945,
        "duration": 1.8139450550079346,
        "processing": 1,
        "date_start": "2026-03-18T15:54:19+03:00",
        "date_finish": "2026-03-18T15:54:20+03:00",
        "operating_reset_at": 1773839059,
        "operating": 1.0305089950561523
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа. Содержит объект [`template`](#template) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип template {#template}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../../data-types.md) | Идентификатор шаблона ||
|| **name**
[`string`](../../../data-types.md) | Название шаблона ||
|| **region**
[`string`](../../../data-types.md) | Регион шаблона ||
|| **code**
```string | null``` | Символьный код шаблона ||
|| **download**
[`string`](../../../data-types.md) | Ссылка на скачивание файла шаблона ||
|| **downloadMachine**
[`string`](../../../data-types.md) | Ссылка на скачивание файла шаблона через REST API ||
|| **active**
[`char`](../../../data-types.md) | Активность шаблона: `Y` или `N` ||
|| **moduleId**
[`string`](../../../data-types.md) | Идентификатор модуля ||
|| **numeratorId**
[`string`](../../../data-types.md) | Идентификатор нумератора ||
|| **withStamps**
[`char`](../../../data-types.md) | Подставлять печать и подпись: `Y` или `N` ||
|| **users**
[`object`](../../../data-types.md) | Объект кодов прав доступа в формате `{"UA":"UA"}` ||
|| **isDeleted**
[`char`](../../../data-types.md) | Признак удаления шаблона: `Y` или `N` ||
|| **sort**
[`string`](../../../data-types.md) | Индекс сортировки ||
|| **entityTypeId**
[`array`](../../../data-types.md) | Массив идентификаторов типов CRM-объектов, для которых доступен шаблон. Значение может содержать уточнение, например `2_category_0` ||
|| **createTime**
[`datetime`](../../../data-types.md) | Дата и время создания шаблона ||
|| **updateTime**
[`datetime`](../../../data-types.md) | Дата и время последнего обновления шаблона ||
|| **timezone**
```string | null``` | Часовой пояс шаблона. Возвращается при включенной поддержке часовых поясов ||
|| **titlePattern**
```string | null``` | Шаблон названия документа. Возвращается при включенной поддержке шаблона названия ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Empty required fields: numeratorId"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `TITLE_PATTERN_INVALID` | Title pattern must be a string | В `titlePattern` передано значение, которое не является строкой ||
|| `400` | `TITLE_PATTERN_INVALID` | Некорректный шаблон названия. Проверьте подстановки и длину — максимум 255 символов | Значение `titlePattern` не прошло проверку подстановок или длины ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `100` | Invalid value {...} to match with parameter {fields}. Should be value of type array. | Параметр `fields` передан не как объект ||
|| `400` | `0` | Empty required fields: name, numeratorId, region, entityTypeId | Не переданы обязательные поля в объекте `fields` ||
|| `400` | `0` | Invalid file content | Не передан файл шаблона в `fields.file` или передано пустое значение ||
|| `400` | `0` | Empty required fields: providers | Ни один идентификатор `entityTypeId` не соответствует доступному поставщику данных ||
|| `400` | `0` | Could not save file | Не удалось сохранить файл шаблона ||
|| `400` | `0` | You do not have permissions to modify templates | Недостаточно прав для изменения шаблонов генератора документов ||
|| `400` | `0` | Module documentgenerator is not installed | Модуль `documentgenerator` недоступен ||
|| `400` | `TIMEZONE_INVALID` | Timezone must be a canonical IANA identifier. | В `timezone` передан некорректный идентификатор часового пояса ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-document-generator-template-update.md)
- [{#T}](./crm-document-generator-template-get.md)
- [{#T}](./crm-document-generator-template-list.md)
- [{#T}](./crm-document-generator-template-delete.md)
- [{#T}](./crm-document-generator-template-get-fields.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)
