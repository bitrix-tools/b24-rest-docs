# Установить набор контактов, связанных с указанной компанией crm.company.contact.items.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Изменение» компаний

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.company.update](../../rest-v3/items/crm-entity-update-rest-v3.md) с массивом `contactsId`. Явные `SORT` и `IS_PRIMARY` метод не принимает, для них используйте этот метод.

{% endnote %}

Метод `crm.company.contact.items.set` устанавливает набор контактов, связанных с указанной компанией.

Метод заменяет набор целиком: контакты, которых нет в `items`, отвязываются от компании. У каждого отвязанного контакта поле `COMPANY_ID` переключается на другую его компанию с наименьшим идентификатором или очищается, когда у контакта нет других компаний.

Чтобы добавить или убрать один контакт, не затрагивая остальные, используйте [crm.company.contact.add](./crm-company-contact-add.md) и [crm.company.contact.delete](./crm-company-contact-delete.md). Как устроен объект привязки, описано в [обзоре раздела](./index.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор компании. Должен быть больше `0`.

Идентификатор можно получить с помощью метода [crm.item.list](../../universal/crm-item-list.md) по `entityTypeId = 4`
||
|| **items***
[`object[]`](../../../data-types.md) | Набор объектов, которые описывают контакты, привязанные к компании. Структуру объекта привязки смотрите [ниже](#company_contact_binding).

Пустой массив отвязывает от компании все контакты.

Элементы без `CONTACT_ID` или со значением меньше либо равным `0` метод пропускает без ошибки, но их позиция учитывается при расчете `SORT` у остальных привязок ||
|#

### Параметр items {#company_contact_binding}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CONTACT_ID***
[`crm_entity`](../../data-types.md) | Идентификатор контакта, который будет привязан к компании.

Идентификатор можно получить с помощью метода [crm.item.list](../../universal/crm-item-list.md) по `entityTypeId = 3`.

Метод не проверяет, существует ли контакт: с идентификатором несуществующего контакта привязка все равно создается ||
|| **IS_PRIMARY**
[`char`](../../../data-types.md#standart-types) | Является ли привязка первичной. Возможные значения:
- `Y` — да
- `N` — нет

Флаг относится к контакту и означает, что эта компания для него основная.

Новая привязка всегда получает `IS_PRIMARY = Y` независимо от переданного значения. У прежней основной компании этого контакта флаг сбрасывается в `N`.

У привязок, которые уже были у компании, флаг выставляется по переданному набору: `Y` сохраняется за первой привязкой с `IS_PRIMARY = Y`, а если значение `Y` не передали ни в одной привязке — за первой привязкой в `items`. У остальных ранее существовавших привязок флаг сбрасывается в `N`.

Поэтому, когда в `items` есть и новые, и уже существующие привязки, `IS_PRIMARY = Y` может оказаться сразу у нескольких контактов
||
|| **SORT**
[`integer`](../../../data-types.md) | Индекс сортировки.

Если `SORT` не передан, метод вычисляет его по позиции привязки в `items` как `(n + 1) * 10`, где `n` — порядковый номер привязки в `items`, отсчет начинается с нуля. Первая привязка получает `10`, вторая — `20` и так далее.

Это правило действует и для уже существующих привязок: их прежний индекс сортировки перезаписывается. Чтобы сохранить индекс, передайте `SORT` явно ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":32,"items":[{"CONTACT_ID":8,"IS_PRIMARY":"Y","SORT":100},{"CONTACT_ID":9,"SORT":200},{"CONTACT_ID":10,"SORT":400}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.contact.items.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":32,"items":[{"CONTACT_ID":8,"IS_PRIMARY":"Y","SORT":100},{"CONTACT_ID":9,"SORT":200},{"CONTACT_ID":10,"SORT":400}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.company.contact.items.set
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
        method: 'crm.company.contact.items.set',
        params: {
          id: 32,
          items: [
            {
              CONTACT_ID: 8,
              IS_PRIMARY: 'Y',
              SORT: 100,
            },
            {
              CONTACT_ID: 9,
              SORT: 200,
            },
            {
              CONTACT_ID: 10,
              SORT: 400,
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
        console.info('Company contacts set:', result)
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
      async function setCompanyContactItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.company.contact.items.set',
            params: {
              id: 32,
              items: [
                {
                  CONTACT_ID: 8,
                  IS_PRIMARY: 'Y',
                  SORT: 100,
                },
                {
                  CONTACT_ID: 9,
                  SORT: 200,
                },
                {
                  CONTACT_ID: 10,
                  SORT: 400,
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
          console.info('Company contacts set:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setCompanyContactItems)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.company.contact.items.set(
            bitrix_id=32,
            items=[
                {
                    "CONTACT_ID": 8,
                    "IS_PRIMARY": "Y",
                    "SORT": 100,
                },
                {
                    "CONTACT_ID": 9,
                    "SORT": 200,
                },
                {
                    "CONTACT_ID": 10,
                    "SORT": 400,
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
                'crm.company.contact.items.set',
                [
                    'id'    => 32,
                    'items' => [
                        [
                            'CONTACT_ID' => 8,
                            'IS_PRIMARY' => 'Y',
                            'SORT'       => 100,
                        ],
                        [
                            'CONTACT_ID' => 9,
                            'SORT'       => 200,
                        ],
                        [
                            'CONTACT_ID' => 10,
                            'SORT'       => 400,
                        ],
                    ],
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
    BX24.callMethod(
        'crm.company.contact.items.set',
        {
            id: 32,
            items: [
                {
                    CONTACT_ID: 8,
                    IS_PRIMARY: "Y",
                    SORT: 100,
                },
                {
                    CONTACT_ID: 9,
                    SORT: 200,
                },
                {
                    CONTACT_ID: 10,
                    SORT: 400,
                }
            ],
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
        'crm.company.contact.items.set',
        [
            'id' => 32,
            'items' => [
                [
                    'CONTACT_ID' => 8,
                    'IS_PRIMARY' => 'Y',
                    'SORT' => 100,
                ],
                [
                    'CONTACT_ID' => 9,
                    'SORT' => 200,
                ],
                [
                    'CONTACT_ID' => 10,
                    'SORT' => 400,
                ]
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
    res, err := client.Core().Call(ctx, "crm.company.contact.items.set", b24.Params{
    	"id": 32,
    	"items": []b24.Params{
    		{
    			"CONTACT_ID": 8,
    			"IS_PRIMARY": "Y",
    			"SORT":       100,
    		},
    		{
    			"CONTACT_ID": 9,
    			"SORT":       200,
    		},
    		{
    			"CONTACT_ID": 10,
    			"SORT":       400,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.company.contact.items.set: %w", err)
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
        "id": 32,
        "items": [
            {"CONTACT_ID": 8, "IS_PRIMARY": "Y", "SORT": 100},
            {"CONTACT_ID": 9, "SORT": 200},
            {"CONTACT_ID": 10, "SORT": 400}
        ]
    });
    let result: Value = client.call_json("crm.company.contact.items.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1724139480.073569,
        "finish": 1724139481.016709,
        "duration": 0.9431400299072266,
        "processing": 0.4230809211730957,
        "date_start": "2024-08-20T09:38:00+02:00",
        "date_finish": "2024-08-20T09:38:01+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Корневой элемент ответа. Содержит `true` в случае успеха.

Метод возвращает `true` и в том случае, когда переданный набор совпадает с текущим ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "The parameter items must be array."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| Пустое значение | `The parameter ownerEntityID is invalid or not defined.` | Передан `id` меньше или равен 0 или не передан вовсе ||
|| Пустое значение | `The parameter items must be array.` | В `items` передан не массив ||
|| `ACCESS_DENIED` | `Access denied!` | У пользователя нет прав на изменение компаний ||
|| Пустое значение | `Not found.` | Компания с переданным `id` не найдена ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-company-contact-add.md)
- [{#T}](./crm-company-contact-delete.md)
- [{#T}](./crm-company-contact-items-get.md)
- [{#T}](./crm-company-contact-items-delete.md)
- [{#T}](./crm-company-contact-fields.md)
