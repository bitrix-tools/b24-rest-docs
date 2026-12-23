# Установить параметры карточки элементов crm.item.details.configuration.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: проверка прав при выполнении метода зависит от переданных данных:
>   - Любой пользователь имеет право установить свои личные настройки
>   - Пользователь имеет право устанавливать общие и чужие настройки только если он является администратором

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.detailpagelayout.update](../../rest-v3/detail-page-layout/crm-entity-detail-page-layout-update-rest-v3.md).

{% endnote %}


Метод `crm.item.details.configuration.set` сохраняет личную или общую конфигурацию разделов карточки объекта CRM. Переданный `data` полностью заменяет текущую конфигурацию: разделы и поля, которых нет в `data`, исчезают из карточки.

{% include [Памятка о extras](./_includes/extras_notice.md) %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId***
[`integer`](../../../data-types.md) | Идентификатор [системного](./../../index.md) или [пользовательского типа](./../user-defined-object-types/index.md) объектов CRM ||
|| **data***
[`section[]`](#section) | Массив разделов карточки в порядке вывода [(подробное описание)](#section).

Передавайте конфигурацию целиком, а не только изменения: метод не объединяет `data` с сохраненной конфигурацией. Чтобы изменить один раздел, получите текущую конфигурацию методом [crm.item.details.configuration.get](./crm-item-details-configuration-get.md), измените ее и передайте полностью ||
|| **userId**
[`user`](../../../data-types.md) | Идентификатор пользователя, для которого вы хотите установить конфигурацию.

Если параметр не передан, то будет взят `userId` пользователя, вызывающего этот метод.

Нужен только при запросе личных настроек
||
|| **scope**
[`string`](../../../data-types.md) | Область применения настроек. Допустимые значения:
- `'P'` — личные настройки
- `'C'` — общие настройки

По умолчанию значение равно `'P'`

||
|| **extras**
[`object`](../../../data-types.md) | Дополнительные параметры. Возможные значения и их структура описана [ниже](#extras) ||
|#

### section

Описывает отдельно взятый раздел с полями внутри карточки элемента.

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../data-types.md) | Уникальное название раздела ||
|| **title***
[`string`](../../../data-types.md) | Название раздела. Отображается в карточке элемента ||
|| **type**
[`string`](../../../data-types.md) | Тип раздела. Допустимо только значение `section`.

Если параметр не передан, используется `section` ||
|| **elements**
[`section_element[]`](#section_element) | Массив полей раздела в порядке вывода [(подробное описание)](#section_element).

Если параметр не передан, раздел сохраняется без полей ||
|#

#### section_element

Конфигурация отдельно взятого поля внутри раздела.

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../data-types.md) | Идентификатор поля. Список доступных полей можно узнать с помощью [`crm.item.fields`](../crm-item-fields.md) ||
|| **optionFlags**
[`integer`](../../../data-types.md) | Нужно ли показывать поле всегда:
- `1` — да
- `0` — нет

По умолчанию значение равно `0` ||
|| **options**
[`object`](../../../data-types.md) | Дополнительный [список опций](#section_elementoptions) для поля ||
|#

#### section_element.options

#|
|| **Название**
`тип` | **Поля, где доступна опция** | **Описание** | **По умолчанию** ||
|| **defaultAddressType**
[`integer`](../../../data-types.md) | `ADDRESS` | Идентификатор типа адреса по умолчанию. Чтобы узнать возможные типы адресов, используйте [`crm.enum.addresstype`](../../auxiliary/enum/crm-enum-address-type.md) | `Вычисляемое` ||
|| **defaultCountry** 
[`string`](../../../data-types.md) | `PHONE`
`CLIENT`
`COMPANY`
`CONTACT`
`MYCOMPANY_ID` | Код страны для формата телефонного номера по умолчанию — строка из двух латинских букв. Например `"RU"`              | `Вычисляемое` ||
|| **isPayButtonVisible**
[`boolean`](../../../data-types.md) | `OPPORTUNITY_WITH_CURRENCY` | Показана ли кнопка принятия оплаты.

Возможные значения:
- `'true'` — показана
- `'false'` — скрыта 
| `'true'` ||
|| **isPaymentDocumentsVisible**
[`boolean`](../../../data-types.md) | `OPPORTUNITY_WITH_CURRENCY` | Показан ли блок «Оплата и доставка».

Возможные значения: 
- `'true'` — показан
- `'false'` — скрыт 
| `'true'` ||
|#

### extras

Параметр в `extras` зависит от объекта CRM.

#|
|| **Объект CRM** | **Название** | **Описание** ||
|| **Смарт-процесс** | `categoryId` | Идентификатор воронки смарт-процессов. Можно получить с помощью [`crm.category.list`](./../category/crm-category-list.md).

Если не указано, то берется идентификатор воронки по умолчанию для данного смарт-процесса ||
|| **Сделка** | `dealCategoryId` | Идентификатор воронки сделок. Можно получить с помощью [`crm.category.list`](./../category/crm-category-list.md).

Если не указан, то берется идентификатор воронки по умолчанию для сделок ||
|| **Лид** | `leadCustomerType` | Тип лидов. 

Возможные значения:
- `1` — простые лиды
- `2` — повторные лиды
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Для пользователя с `id = 1` в контактах установить следующую конфигурацию карточки элементов

- Раздел 1 - **Личные данные**
    - **Имя**
        - Показывать всегда
    - **Фамилия**
        - Показывать всегда
    - **Отчество**
    - **Дата рождения**
    - **Телефон**
        - Показывать всегда
        - Страна по умолчанию: **Великобритания(+44)**
    - **Адрес**
        - Показывать всегда
        - Тип адреса по умолчанию: **Адрес регистрации** (см. [`crm.enum.addresstype`](../../auxiliary/enum/crm-enum-address-type.md))
- Раздел 2 - **Основная информация**
    - **Тип контакта**
    - **Источник**
    - **Должность**
- Раздел 3 - **Дополнительная информация**
    - **Фотография**
    - **Комментарий**
    - **Пользовательское поле #1**

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":3,"userId":1,"data":[{"name":"section_1","title":"Личные данные","type":"section","elements":[{"name":"NAME","optionFlags":1},{"name":"LAST_NAME","optionFlags":1},{"name":"SECOND_NAME"},{"name":"BIRTHDATE"},{"name":"PHONE","optionFlags":1,"options":{"defaultCountry":"GB"}},{"name":"ADDRESS","optionFlags":1,"options":{"defaultAddressType":4}}]},{"name":"section_2","title":"Основная информация","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"POST"}]},{"name":"section_3","title":"Дополнительная информация","type":"section","elements":[{"name":"PHOTO"},{"name":"COMMENTS"},{"name":"UF_CRM_1720697698689"}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.details.configuration.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":3,"userId":1,"data":[{"name":"section_1","title":"Личные данные","type":"section","elements":[{"name":"NAME","optionFlags":1},{"name":"LAST_NAME","optionFlags":1},{"name":"SECOND_NAME"},{"name":"BIRTHDATE"},{"name":"PHONE","optionFlags":1,"options":{"defaultCountry":"GB"}},{"name":"ADDRESS","optionFlags":1,"options":{"defaultAddressType":4}}]},{"name":"section_2","title":"Основная информация","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"POST"}]},{"name":"section_3","title":"Дополнительная информация","type":"section","elements":[{"name":"PHOTO"},{"name":"COMMENTS"},{"name":"UF_CRM_1720697698689"}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.details.configuration.set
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
        method: 'crm.item.details.configuration.set',
        params: {
          entityTypeId: 3,
          userId: 1,
          data: [
            {
              name: 'section_1',
              title: 'Personal data',
              type: 'section',
              elements: [
                {
                  name: 'NAME',
                  optionFlags: 1,
                },
                {
                  name: 'LAST_NAME',
                  optionFlags: 1,
                },
                {
                  name: 'SECOND_NAME',
                },
                {
                  name: 'BIRTHDATE',
                },
                {
                  name: 'PHONE',
                  optionFlags: 1,
                  options: {
                    defaultCountry: 'GB',
                  },
                },
                {
                  name: 'ADDRESS',
                  optionFlags: 1,
                  options: {
                    defaultAddressType: 4,
                  },
                },
              ],
            },
            {
              name: 'section_2',
              title: 'Main information',
              type: 'section',
              elements: [
                { name: 'TYPE_ID' },
                { name: 'SOURCE_ID' },
                { name: 'POST' },
              ],
            },
            {
              name: 'section_3',
              title: 'Additional information',
              type: 'section',
              elements: [
                { name: 'PHOTO' },
                { name: 'COMMENTS' },
                { name: 'UF_CRM_1720697698689' },
              ],
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Configuration saved successfully:', result)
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
      async function setDetailsConfiguration() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.details.configuration.set',
            params: {
              entityTypeId: 3,
              userId: 1,
              data: [
                {
                  name: 'section_1',
                  title: 'Personal data',
                  type: 'section',
                  elements: [
                    {
                      name: 'NAME',
                      optionFlags: 1,
                    },
                    {
                      name: 'LAST_NAME',
                      optionFlags: 1,
                    },
                    {
                      name: 'SECOND_NAME',
                    },
                    {
                      name: 'BIRTHDATE',
                    },
                    {
                      name: 'PHONE',
                      optionFlags: 1,
                      options: {
                        defaultCountry: 'GB',
                      },
                    },
                    {
                      name: 'ADDRESS',
                      optionFlags: 1,
                      options: {
                        defaultAddressType: 4,
                      },
                    },
                  ],
                },
                {
                  name: 'section_2',
                  title: 'Main information',
                  type: 'section',
                  elements: [
                    { name: 'TYPE_ID' },
                    { name: 'SOURCE_ID' },
                    { name: 'POST' },
                  ],
                },
                {
                  name: 'section_3',
                  title: 'Additional information',
                  type: 'section',
                  elements: [
                    { name: 'PHOTO' },
                    { name: 'COMMENTS' },
                    { name: 'UF_CRM_1720697698689' },
                  ],
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Configuration saved successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setDetailsConfiguration)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.details.configuration.set(
            entity_type_id=3,
            user_id=1,
            data=[
                {
                    "name": "section_1",
                    "title": "Личные данные",
                    "type": "section",
                    "elements": [
                        {
                            "name": "NAME",
                            "optionFlags": 1,
                        },
                        {
                            "name": "LAST_NAME",
                            "optionFlags": 1,
                        },
                        {
                            "name": "SECOND_NAME",
                        },
                        {
                            "name": "BIRTHDATE",
                        },
                        {
                            "name": "PHONE",
                            "optionFlags": 1,
                            "options": {
                                "defaultCountry": "GB",
                            },
                        },
                        {
                            "name": "ADDRESS",
                            "optionFlags": 1,
                            "options": {
                                "defaultAddressType": 4,
                            },
                        },
                    ],
                },
                {
                    "name": "section_2",
                    "title": "Основная информация",
                    "type": "section",
                    "elements": [
                        {
                            "name": "TYPE_ID",
                        },
                        {
                            "name": "SOURCE_ID",
                        },
                        {
                            "name": "POST",
                        },
                    ],
                },
                {
                    "name": "section_3",
                    "title": "Дополнительная информация",
                    "type": "section",
                    "elements": [
                        {
                            "name": "PHOTO",
                        },
                        {
                            "name": "COMMENTS",
                        },
                        {
                            "name": "UF_CRM_1720697698689",
                        },
                    ],
                },
            ],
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
                'crm.item.details.configuration.set',
                [
                    'entityTypeId' => 3,
                    'userId'       => 1,
                    'data'         => [
                        [
                            'name'     => "section_1",
                            'title'    => "Личные данные",
                            'type'     => "section",
                            'elements' => [
                                [
                                    'name'        => "NAME",
                                    'optionFlags' => 1,
                                ],
                                [
                                    'name'        => "LAST_NAME",
                                    'optionFlags' => 1,
                                ],
                                [
                                    'name' => "SECOND_NAME",
                                ],
                                [
                                    'name' => "BIRTHDATE",
                                ],
                                [
                                    'name'     => "PHONE",
                                    'optionFlags' => 1,
                                    'options'  => [
                                        'defaultCountry' => "GB",
                                    ],
                                ],
                                [
                                    'name'     => "ADDRESS",
                                    'optionFlags' => 1,
                                    'options'  => [
                                        'defaultAddressType' => 4,
                                    ],
                                ],
                            ],
                        ],
                        [
                            'name'     => "section_2",
                            'title'    => "Основная информация",
                            'type'     => "section",
                            'elements' => [
                                ['name' => "TYPE_ID"],
                                ['name' => "SOURCE_ID"],
                                ['name' => "POST"],
                            ],
                        ],
                        [
                            'name'     => "section_3",
                            'title'    => "Дополнительная информация",
                            'type'     => "section",
                            'elements' => [
                                ['name' => "PHOTO"],
                                ['name' => "COMMENTS"],
                                ['name' => "UF_CRM_1720697698689"],
                            ],
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting details configuration: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
        BX24.callMethod(
            'crm.item.details.configuration.set',
            {
                entityTypeId: 3,
                userId: 1,
                data: [
                    {
                        name: "section_1",
                        title: "Личные данные",
                        type: "section",
                        elements: [
                            {
                                name: "NAME",
                                optionFlags: 1,
                            },
                            {
                                name: "LAST_NAME",
                                optionFlags: 1,
                            },
                            {
                                name: "SECOND_NAME",
                            },
                            {
                                name: "BIRTHDATE",
                            },
                            {
                                name: "PHONE",
                                optionFlags: 1,
                                options: {
                                    defaultCountry: "GB",
                                },
                            },
                            {
                                name: "ADDRESS",
                                optionFlags: 1,
                                options: {
                                    defaultAddressType: 4,
                                },
                            },
                        ],
                    },
                    {
                        name: "section_2",
                        title: "Основная информация",
                        type: "section",
                        elements: [
                            { name: "TYPE_ID" },
                            { name: "SOURCE_ID" },
                            { name: "POST" },
                        ],
                    },
                    {
                        name: "section_3",
                        title: "Дополнительная информация",
                        type: "section",
                        elements: [
                            { name: "PHOTO" },
                            { name: "COMMENTS" },
                            { name: "UF_CRM_1720697698689" },
                        ],
                    },
                ],
            },
            (result) => {
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.details.configuration.set',
        [
            'entityTypeId' => 3,
            'userId' => 1,
            'data' => [
                [
                    'name' => "section_1",
                    'title' => "Личные данные",
                    'type' => "section",
                    'elements' => [
                        [
                            'name' => "NAME",
                            'optionFlags' => 1,
                        ],
                        [
                            'name' => "LAST_NAME",
                            'optionFlags' => 1,
                        ],
                        [
                            'name' => "SECOND_NAME",
                        ],
                        [
                            'name' => "BIRTHDATE",
                        ],
                        [
                            'name' => "PHONE",
                            'optionFlags' => 1,
                            'options' => [
                                'defaultCountry' => "GB",
                            ],
                        ],
                        [
                            'name' => "ADDRESS",
                            'optionFlags' => 1,
                            'options' => [
                                'defaultAddressType' => 4,
                            ],
                        ],
                    ],
                ],
                [
                    'name' => "section_2",
                    'title' => "Основная информация",
                    'type' => "section",
                    'elements' => [
                        ['name' => "TYPE_ID"],
                        ['name' => "SOURCE_ID"],
                        ['name' => "POST"],
                    ],
                ],
                [
                    'name' => "section_3",
                    'title' => "Дополнительная информация",
                    'type' => "section",
                    'elements' => [
                        ['name' => "PHOTO"],
                        ['name' => "COMMENTS"],
                        ['name' => "UF_CRM_1720697698689"],
                    ],
                ],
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
    res, err := client.Core().Call(ctx, "crm.item.details.configuration.set", b24.Params{
    	"entityTypeId": 3,
    	"userId":       1,
    	"data": []b24.Params{
    		{
    			"name":  "section_1",
    			"title": "Личные данные",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name":        "NAME",
    					"optionFlags": 1,
    				},
    				{
    					"name":        "LAST_NAME",
    					"optionFlags": 1,
    				},
    				{
    					"name": "SECOND_NAME",
    				},
    				{
    					"name": "BIRTHDATE",
    				},
    				{
    					"name":        "PHONE",
    					"optionFlags": 1,
    					"options": b24.Params{
    						"defaultCountry": "GB",
    					},
    				},
    				{
    					"name":        "ADDRESS",
    					"optionFlags": 1,
    					"options": b24.Params{
    						"defaultAddressType": 4,
    					},
    				},
    			},
    		},
    		{
    			"name":  "section_2",
    			"title": "Основная информация",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "TYPE_ID",
    				},
    				{
    					"name": "SOURCE_ID",
    				},
    				{
    					"name": "POST",
    				},
    			},
    		},
    		{
    			"name":  "section_3",
    			"title": "Дополнительная информация",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "PHOTO",
    				},
    				{
    					"name": "COMMENTS",
    				},
    				{
    					"name": "UF_CRM_1720697698689",
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.item.details.configuration.set: %w", err)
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
        "entityTypeId": 3,
        "userId": 1,
        "data": [
            {
                "name": "section_1",
                "title": "Личные данные",
                "type": "section",
                "elements": [
                    {"name": "NAME", "optionFlags": 1},
                    {"name": "LAST_NAME", "optionFlags": 1},
                    {"name": "SECOND_NAME"},
                    {"name": "BIRTHDATE"},
                    {
                        "name": "PHONE",
                        "optionFlags": 1,
                        "options": {"defaultCountry": "GB"}
                    },
                    {
                        "name": "ADDRESS",
                        "optionFlags": 1,
                        "options": {"defaultAddressType": 4}
                    }
                ]
            },
            {
                "name": "section_2",
                "title": "Основная информация",
                "type": "section",
                "elements": [
                    {"name": "TYPE_ID"},
                    {"name": "SOURCE_ID"},
                    {"name": "POST"}
                ]
            },
            {
                "name": "section_3",
                "title": "Дополнительная информация",
                "type": "section",
                "elements": [
                    {"name": "PHOTO"},
                    {"name": "COMMENTS"},
                    {"name": "UF_CRM_1720697698689"}
                ]
            }
        ]
    });
    let result: Value = client.call_json("crm.item.details.configuration.set", &params).await?;
    ```

{% endlist %}

### Результат

![Пример получившейся конфигурации](./_images/result-item-details-configuration-example.png)

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1720699969.76157,
        "finish": 1720699970.153406,
        "duration": 0.39183592796325684,
        "processing": 0.02178215980529785,
        "date_start": "2024-07-11T14:12:49+02:00",
        "date_finish": "2024-07-11T14:12:50+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Корневой элемент ответа. Возвращает `true` в случае успеха ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Element at index 0 in section at index 1 does not have name."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Parameter 'entityTypeID' is not defined | Не передан обязательный параметр `entityTypeId` или передан несуществующий тип объекта CRM ||
|| `400` | Пустое значение | The entity type '`entityTypeName`' is not supported in current context. | Тип объекта CRM не поддерживает настройку карточки, например `ACTIVITY` ||
|| `400` | Пустое значение | Access denied. | Изменяются общие настройки или личные настройки другого пользователя, а у пользователя нет прав администратора ||
|| `400` | Пустое значение | Parameter 'data' must be array. | В `data` передан не массив ||
|| `400` | Пустое значение | The data must be indexed array. | В `data` передан не индексированный массив ||
|| `400` | Пустое значение | There are no data to write. | В `data` передан пустой массив ||
|| `400` | Пустое значение | Section at index `i` have type `data[i].type`. The expected type is 'section'. | В `data[i].type` находится значение отличное от `'section'` ||
|| `400` | Пустое значение | Section at index `i` does not have name. | В `data[i].name` передано пустое значение ||
|| `400` | Пустое значение | Section at index `i` does not have title. | В `data[i].title` передано пустое значение ||
|| `400` | Пустое значение | Element at index `j` in section at index `i` does not have name. | В `data[i].elements[j].name` передано пустое значение ||
|#

{% include [системные ошибки](./../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-item-details-configuration-get.md)
- [{#T}](./crm-item-details-configuration-reset.md)
- [{#T}](./crm-item-details-configuration-forceCommonScopeForAll.md)
