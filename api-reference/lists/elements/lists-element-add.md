# Создать элемент универсального списка lists.element.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Добавление» или «Изменение» для нужного списка

Метод `lists.element.add` создает элемент списка.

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
|| **ELEMENT_CODE***
[`string`](../../data-types.md) | Символьный код элемента. Должен быть уникальным внутри списка: если элемент с таким кодом уже есть, метод вернет ошибку `ERROR_ELEMENT_ALREADY_EXISTS`.

По коду элемент можно получить, изменить и удалить без идентификатора ||
|| **FIELDS***
[`object`](../../data-types.md) | Значения полей элемента в формате `{"поле": "значение"}` [(подробное описание)](#parametr-fields) ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Идентификатор раздела, в который добавляется элемент.

Значение по умолчанию — `0`, элемент создается в корне списка. Раздел можно передать и в `FIELDS.IBLOCK_SECTION_ID`, тогда значение из `FIELDS` важнее.

Идентификатор можно получить с помощью метода [lists.section.get](../sections/lists-section-get.md) ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта. Обязателен для типа `lists_socnet`, в группе должен быть включен инструмент «Списки». Для типов `lists` и `bitrix_processes` не передавайте параметр, иначе метод вернет ошибку доступа.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|| **LIST_ELEMENT_URL**
[`string`](../../data-types.md) | Шаблон адреса страницы элемента. Сохраняется для всего списка и используется в ссылках на элементы, например в бизнес-процессах.

Поддерживает замены: `#list_id#`, `#section_id#`, `#element_id#`, `#group_id#` ||
|#

### Параметр FIELDS {#parametr-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME***
[`string`](../../data-types.md) | Название элемента ||
|| **PREVIEW_PICTURE**
[`array`](../../data-types.md) | Изображение для анонса, если поле добавлено в список. Передайте массив из имени файла и его содержимого в [base64](../../files/how-to-upload-files.md), например `["image.png", "iVBORw0KGgo..."]`. Идентификатор файла метод не принимает и возвращает ошибку `ERROR_ELEMENT_FIELD_VALUE` ||
|| **DETAIL_PICTURE**
[`array`](../../data-types.md) | Детальное изображение, если поле добавлено в список. Передается так же, как `PREVIEW_PICTURE` ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Идентификатор раздела. Если передан, заменяет одноименный параметр метода ||
|| **PROPERTY_PropertyId**
[`string`](../../data-types.md) \| [`array`](../../data-types.md) | Значение пользовательского свойства, где `PropertyId` — числовой идентификатор свойства, например `PROPERTY_951`. Символьный код свойства в ключе метод не принимает.

Для множественного свойства передавайте массив, даже если значение одно.

Формат значения зависит от типа свойства:
- `S` Строка, `S:HTML` HTML/текст — строка
- `N` Число — число или строка с числом, запятая допускается как разделитель дробной части
- `L` Список — идентификатор варианта значения
- `S:Date` Дата, `S:DateTime` Дата/Время — дата в формате ISO 8601, например `2024-12-31T23:59:59+03:00`, или `2024-12-31 23:59:59`
- `S:Money` Деньги — строка ```сумма|валюта```, например ```1500.50|RUB```
- `S:map_yandex` Привязка к Яндекс.Карте — строка `широта,долгота`, например `55.751244,37.618423`
- `S:employee` Привязка к сотруднику — идентификатор пользователя
- `E` Привязка к элементам — идентификатор элемента другого списка
- `S:ECrm` Привязка к элементам CRM — идентификатор объекта или идентификатор с префиксом, [подробнее](./index.md#relations)
- `F` Файл — массив из имени файла и содержимого в [base64](../../files/how-to-upload-files.md), например `["contract.pdf", "JVBERi0xLjQ..."]`. Идентификатор файла метод не принимает
- `S:DiskFile` Файл (Диск) — идентификатор файла Диска с префиксом `n`, например `n4213`

Типы и идентификаторы свойств списка возвращает метод [lists.field.get](../fields/lists-field-get.md) ||
|#

{% note info "" %}

Кроме `NAME` передайте все поля, которые отмечены в списке как обязательные. Если обязательное поле не заполнено, метод вернет ошибку `ERROR_ELEMENT_FIELD_VALUE` с названием поля.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","LIST_ELEMENT_URL":"#list_id#/element/#section_id#/#element_id#/","FIELDS":{"NAME":"Закупка ноутбуков","PROPERTY_951":["15","27"],"PROPERTY_1003":"2024-12-31 23:59:59"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","LIST_ELEMENT_URL":"#list_id#/element/#section_id#/#element_id#/","FIELDS":{"NAME":"Закупка ноутбуков","PROPERTY_951":["15","27"],"PROPERTY_1003":"2024-12-31 23:59:59"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'lists.element.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          ELEMENT_CODE: 'laptop_purchase',
          LIST_ELEMENT_URL: '#list_id#/element/#section_id#/#element_id#/',
          FIELDS: {
            NAME: 'Закупка ноутбуков',
            PROPERTY_951: ['15', '27'],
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
        console.info('Created element ID:', result)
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
      async function addListElement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              ELEMENT_CODE: 'laptop_purchase',
              LIST_ELEMENT_URL: '#list_id#/element/#section_id#/#element_id#/',
              FIELDS: {
                NAME: 'Закупка ноутбуков',
                PROPERTY_951: ['15', '27'],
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
          console.info('Created element ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addListElement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Закупка ноутбуков",
        "PROPERTY_951": [
            "15",
            "27",
        ],
        "PROPERTY_1003": "2024-12-31 23:59:59",
    }

    try:
        bitrix_response = client.lists.element.add(
            iblock_type_id="lists",
            iblock_id=47,
            element_code="laptop_purchase",
            list_element_url="#list_id#/element/#section_id#/#element_id#/",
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
                'lists.element.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'ELEMENT_CODE' => 'laptop_purchase',
                    'LIST_ELEMENT_URL' => '#list_id#/element/#section_id#/#element_id#/',
                    'FIELDS' => [
                        'NAME' => 'Закупка ноутбуков',
                        'PROPERTY_951' => ["15", "27"],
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
        echo 'Error adding element: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.element.add',
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            ELEMENT_CODE: 'laptop_purchase',
            LIST_ELEMENT_URL: '#list_id#/element/#section_id#/#element_id#/',
            FIELDS: {
                NAME: 'Закупка ноутбуков',
                PROPERTY_951: ["15", "27"], // Свойство типа Привязка к сотруднику (множественное)
                PROPERTY_1003: "2024-12-31 23:59:59" // Пользовательское свойство типа Дата/Время
            }
        },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                console.log(res.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'ELEMENT_CODE' => 'laptop_purchase',
            'LIST_ELEMENT_URL' => '#list_id#/element/#section_id#/#element_id#/',
            'FIELDS' => [
                'NAME' => 'Закупка ноутбуков',
                'PROPERTY_951' => ["15", "27"],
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
    res, err := client.Core().Call(ctx, "lists.element.add", b24.Params{
    	"IBLOCK_TYPE_ID":   "lists",
    	"IBLOCK_ID":        47,
    	"ELEMENT_CODE":     "laptop_purchase",
    	"LIST_ELEMENT_URL": "#list_id#/element/#section_id#/#element_id#/",
    	"FIELDS": b24.Params{
    		"NAME":          "Закупка ноутбуков",
    		"PROPERTY_951":  []string{"15", "27"},
    		"PROPERTY_1003": "2024-12-31 23:59:59",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.element.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 47,
        "ELEMENT_CODE": "laptop_purchase",
        "LIST_ELEMENT_URL": "#list_id#/element/#section_id#/#element_id#/",
        "FIELDS": {
            "NAME": "Закупка ноутбуков",
            "PROPERTY_951": ["15", "27"],
            "PROPERTY_1003": "2024-12-31 23:59:59"
        }
    });
    let result: Value = client.call_json("lists.element.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 6999,
    "time": {
        "start": 1763654360,
        "finish": 1763654360.814629,
        "duration": 0.814629077911377,
        "processing": 0,
        "date_start": "2025-11-19T13:59:20+03:00",
        "date_finish": "2025-11-19T13:59:20+03:00",
        "operating_reset_at": 1763654960,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданного элемента ||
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
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "ELEMENT_CODE" is missing | Не передан параметр `ELEMENT_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | В `FIELDS` не передано поле `NAME` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с указанным `IBLOCK_ID` или `IBLOCK_CODE` не найден ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка либо `SOCNET_GROUP_ID` передан для списка не типа `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права добавлять элементы в список ||
|| `400` | `ACCESS_DENIED` | Access denied | Раздел `IBLOCK_SECTION_ID` не найден в списке или передан не числом ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе из `SOCNET_GROUP_ID` выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы из `SOCNET_GROUP_ID` или группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_ELEMENT_PARAM_VALUE` | Value of the "ELEMENT_CODE" is not correct | В `ELEMENT_CODE` передан массив или объект вместо строки ||
|| `400` | `ERROR_ELEMENT_ALREADY_EXISTS` | Element already exists | В списке уже есть элемент с таким `ELEMENT_CODE` ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | The field "Ответственный" is required | Не заполнено обязательное поле списка. В тексте ошибки — название поля ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Value of the "Сумма" field is not correct | В свойство типа Число передано не число или в свойство типа Привязка к элементам CRM передан недоступный объект ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Wrong format value of field `PROPERTY_1339`. | В одиночное свойство типа Строка, Число, Список или Привязка к элементам передано несколько значений, или значение свойства передано вложенным массивом. В тексте ошибки — ключ свойства ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Writing file values by ID is not supported | В `PREVIEW_PICTURE`, `DETAIL_PICTURE` или свойство типа Файл передан идентификатор файла. Передайте файл массивом из имени и содержимого в base64 ||
|| `400` | `ERROR_ADD_ELEMENT` | Неверный формат поля "Привязка к сотруднику" | Значение не прошло проверку при сохранении, например в свойство типа Привязка к сотруднику передан не идентификатор пользователя. В тексте ошибки — название типа поля, в конце текста приходит HTML-тег `<br>` ||
|| `400` | `ERROR_ADD_ELEMENT` | Workflow constants need to be configured | У списка есть бизнес-процесс с автозапуском при создании элемента, и в нем не настроены константы ||
|| `400` | `0` | Internal error adding list element. Try adding again. | Внутренняя ошибка при сохранении элемента. Повторите запрос ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-element-update.md)
- [{#T}](./lists-element-get.md)
- [{#T}](./lists-element-delete.md)
- [{#T}](./lists-element-get-file-url.md)
- [{#T}](../fields/lists-field-get.md)
