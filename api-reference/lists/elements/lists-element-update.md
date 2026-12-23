# Изменить элемент универсального списка lists.element.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Изменение» для нужного списка

Метод `lists.element.update` обновляет элемент списка.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Идентификатор типа инфоблока.

Стандартные типы:
- `lists` — универсальные списки
- `bitrix_processes` — процессы
- `lists_socnet` — списки рабочих групп и проектов, нужен параметр `SOCNET_GROUP_ID`

В коробочной версии можно также указать идентификатор произвольного существующего типа инфоблоков. `IBLOCK_ID` или `IBLOCK_CODE` должен указывать на инфоблок этого типа. Доступ к операции определяется стандартными правами пользователя на инфоблок, раздел или элемент ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Идентификатор инфоблока.

Идентификатор можно получить с помощью метода [lists.get](../lists/lists-get.md) ||
|| **IBLOCK_CODE***
[`string`](../../data-types.md) | Символьный код инфоблока.

Код можно получить с помощью метода [lists.get](../lists/lists-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `IBLOCK_ID` или `IBLOCK_CODE`

{% endnote %} ||
|| **ELEMENT_ID***
[`integer`](../../data-types.md) | Идентификатор элемента.

Идентификатор можно получить с помощью метода [lists.element.get](./lists-element-get.md) ||
|| **ELEMENT_CODE***
[`string`](../../data-types.md) | Символьный код элемента.

Если переданы `ELEMENT_ID` и `ELEMENT_CODE`, элемент ищется по обоим значениям. Если код не совпадает с текущим, метод вернет ошибку `ERROR_ELEMENT_NOT_FOUND`, поэтому задать элементу новый код этим методом нельзя.

Если у элемента есть код, передавайте его в каждом вызове: при поиске только по `ELEMENT_ID` метод сохраняет элемент с пустым кодом.

Код можно получить с помощью метода [lists.element.get](./lists-element-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `ELEMENT_ID` или `ELEMENT_CODE`

{% endnote %} ||
|| **FIELDS***
[`object`](../../data-types.md) | Значения полей элемента в формате `{"поле": "значение"}` [(подробное описание)](#parametr-fields) ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта. Обязателен для типа `lists_socnet`, в группе должен быть включен инструмент «Списки». Для типов `lists` и `bitrix_processes` не передавайте параметр, иначе метод вернет ошибку доступа.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|#

### Параметр FIELDS {#parametr-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME***
[`string`](../../data-types.md) | Название элемента ||
|| **PREVIEW_PICTURE**
[`array`](../../data-types.md) \| [`integer`](../../data-types.md) | Изображение для анонса, если поле добавлено в список. Передайте массив из имени файла и его содержимого в [base64](../../files/how-to-upload-files.md), например `["image.png", "iVBORw0KGgo..."]`.

Если поле не передано, текущее изображение сохраняется. Идентификатор файла можно передать, только если он совпадает с текущим значением поля, — тогда изображение не изменится. Другой идентификатор вызовет ошибку `ERROR_ELEMENT_FIELD_VALUE` ||
|| **DETAIL_PICTURE**
[`array`](../../data-types.md) \| [`integer`](../../data-types.md) | Детальное изображение, если поле добавлено в список. Передается так же, как `PREVIEW_PICTURE` ||
|| **PREVIEW_PICTURE_DEL**
[`string`](../../data-types.md) | Удаляет изображение для анонса. Передайте `Y` ||
|| **DETAIL_PICTURE_DEL**
[`string`](../../data-types.md) | Удаляет детальное изображение. Передайте `Y` ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Идентификатор раздела, в который нужно перенести элемент. `0` — перенести в корень списка.

Если поле не передано, элемент остается в текущем разделе.

Идентификатор можно получить с помощью метода [lists.section.get](../sections/lists-section-get.md) ||
|| **PROPERTY_PropertyId**
[`string`](../../data-types.md) \| [`array`](../../data-types.md) \| [`object`](../../data-types.md) | Значение пользовательского свойства, где `PropertyId` — числовой идентификатор свойства, например `PROPERTY_951`.

Для множественного свойства передавайте массив, даже если значение одно. Чтобы заменить конкретное значение множественного свойства, передайте объект: ключ — идентификатор значения из ответа [lists.element.get](./lists-element-get.md#property), значение — новое значение, например `{"3743": "15"}`. Значения, которых нет в объекте, удалятся.

Форматы значений для каждого типа свойства описаны в методе [lists.element.add](./lists-element-add.md#parametr-fields).

Свойство типа Файл сохраняет текущие файлы, даже если его не передать. Новые файлы передавайте массивом из имени и содержимого в base64, удаление описано в статье [Как обновить и удалить файлы](../../files/how-to-update-files.md#lists-element-update) ||
|#

{% note warning "" %}

Метод перезаписывает элемент полностью. Значения полей и свойств, которые не переданы в `FIELDS`, очищаются. Исключения — раздел элемента, изображения `PREVIEW_PICTURE` и `DETAIL_PICTURE` и свойства типа Файл. Свойства типа Файл (Диск) очищаются, как и остальные. Чтобы изменить одно поле, получите текущие значения методом [lists.element.get](./lists-element-get.md) и передайте их вместе с новым значением.

{% endnote %}

{% note info "" %}

Кроме `NAME` передайте все поля, которые отмечены в списке как обязательные. Типы и идентификаторы свойств возвращает метод [lists.field.get](../fields/lists-field-get.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","FIELDS":{"NAME":"Закупка ноутбуков для отдела продаж","PROPERTY_951":["15"],"PROPERTY_1003":"2024-12-31 23:59:59"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","FIELDS":{"NAME":"Закупка ноутбуков для отдела продаж","PROPERTY_951":["15"],"PROPERTY_1003":"2024-12-31 23:59:59"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.update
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
        method: 'lists.element.update',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          ELEMENT_CODE: 'laptop_purchase',
          FIELDS: {
            NAME: 'Закупка ноутбуков для отдела продаж',
            PROPERTY_951: ['15'],
            PROPERTY_1003: '2024-12-31 23:59:59',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Element updated successfully:', result)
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
      async function updateElement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.update',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              ELEMENT_CODE: 'laptop_purchase',
              FIELDS: {
                NAME: 'Закупка ноутбуков для отдела продаж',
                PROPERTY_951: ['15'],
                PROPERTY_1003: '2024-12-31 23:59:59',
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
          console.info('Element updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateElement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Закупка ноутбуков для отдела продаж",
        "PROPERTY_951": [
            "15",
        ],
        "PROPERTY_1003": "2024-12-31 23:59:59",
    }

    try:
        bitrix_response = client.lists.element.update(
            iblock_type_id="lists",
            iblock_id=47,
            element_code="laptop_purchase",
            fields=fields,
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
                'lists.element.update',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'ELEMENT_CODE' => 'laptop_purchase',
                    'FIELDS' => [
                        'NAME' => 'Закупка ноутбуков для отдела продаж',
                        'PROPERTY_951' => ["15"],
                        'PROPERTY_1003' => "2024-12-31 23:59:59"
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating element: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.element.update',
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            ELEMENT_CODE: 'laptop_purchase',
            FIELDS: {
                NAME: 'Закупка ноутбуков для отдела продаж',
                PROPERTY_951: ["15"],
                PROPERTY_1003: "2024-12-31 23:59:59"
            }
        },
        function(res) {
            if (res.error()) {
                console.error('Ошибка обновления:', res.error());
            } else {
                console.log('Элемент успешно обновлен:', res.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.update',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'ELEMENT_CODE' => 'laptop_purchase',
            'FIELDS' => [
                'NAME' => 'Закупка ноутбуков для отдела продаж',
                'PROPERTY_951' => ["15"],
                'PROPERTY_1003' => "2024-12-31 23:59:59"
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
    res, err := client.Core().Call(ctx, "lists.element.update", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      47,
    	"ELEMENT_CODE":   "laptop_purchase",
    	"FIELDS": b24.Params{
    		"NAME":          "Закупка ноутбуков для отдела продаж",
    		"PROPERTY_951":  []string{"15"},
    		"PROPERTY_1003": "2024-12-31 23:59:59",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.element.update: %w", err)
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
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 47,
        "ELEMENT_CODE": "laptop_purchase",
        "FIELDS": {
            "NAME": "Закупка ноутбуков для отдела продаж",
            "PROPERTY_951": ["15"],
            "PROPERTY_1003": "2024-12-31 23:59:59"
        }
    });
    let result: Value = client.call_json("lists.element.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1763658078,
        "finish": 1763658078.767221,
        "duration": 0.7672209739685059,
        "processing": 0,
        "date_start": "2025-11-19T15:01:18+03:00",
        "date_finish": "2025-11-19T15:01:18+03:00",
        "operating_reset_at": 1763658678,
        "operating": 0.1465599536895752
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если элемент обновлен успешно ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_ELEMENT_FIELD_VALUE",
    "error_description": "Writing file values by ID is not supported"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан параметр `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "ELEMENT_ID" is missing | Не передан ни `ELEMENT_ID`, ни `ELEMENT_CODE` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с указанным `IBLOCK_ID` или `IBLOCK_CODE` не найден ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка либо `SOCNET_GROUP_ID` передан для списка не типа `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права изменять элемент ||
|| `400` | `ACCESS_DENIED` | Access denied | Раздел `FIELDS.IBLOCK_SECTION_ID` не найден в списке, передан не числом или у пользователя нет права добавлять элементы в этот раздел ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе из `SOCNET_GROUP_ID` выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы из `SOCNET_GROUP_ID` или группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_ELEMENT_PARAM_VALUE` | Value of the "ELEMENT_CODE" is not correct | В `ELEMENT_CODE` передан массив или объект вместо строки ||
|| `400` | `ERROR_ELEMENT_NOT_FOUND` | Element not found | Элемент с указанным `ELEMENT_ID` или `ELEMENT_CODE` не найден. Если переданы оба параметра, они указывают на разные элементы или код элемента отличается от `ELEMENT_CODE` ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | The field "Название" is required | Не передано поле `NAME` или другое обязательное поле списка. В тексте ошибки — название поля ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Value of the "Сумма" field is not correct | В свойство типа Число передано не число или в свойство типа Привязка к элементам CRM передан недоступный объект ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Wrong format value of field `PROPERTY_1339`. | В одиночное свойство типа Строка, Число, Список или Привязка к элементам передано несколько значений, или значение свойства передано вложенным массивом. В тексте ошибки — ключ свойства ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Writing file values by ID is not supported | В `PREVIEW_PICTURE`, `DETAIL_PICTURE` или свойство типа Файл передан идентификатор файла, который не совпадает с текущим значением поля. Передайте файл массивом из имени и содержимого в base64 ||
|| `400` | `ERROR_UPDATE_ELEMENT` | Неверный формат поля "Привязка к сотруднику" | Значение не прошло проверку при сохранении, например в свойство типа Привязка к сотруднику передан не идентификатор пользователя. В тексте ошибки — название типа поля, в конце текста приходит HTML-тег `<br>` ||
|| `400` | `ERROR_ADD_ELEMENT` | Workflow constants need to be configured | У списка есть бизнес-процесс с автозапуском при изменении элемента, и в нем не настроены константы ||
|| `400` | `0` | You do not have enough permissions to edit this record in its current bizproc state | Текущий статус бизнес-процесса не разрешает пользователю изменять элемент. Изменения не сохраняются ||
|| `400` | `0` | Internal error updating list element. Try updating again. | Внутренняя ошибка при сохранении элемента. Повторите запрос ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-element-add.md)
- [{#T}](./lists-element-get.md)
- [{#T}](./lists-element-delete.md)
- [{#T}](./lists-element-get-file-url.md)
