# Создать элемент справочника crm.status.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами администратора CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Для справочников используйте метод REST 3.0 [crm.dictionary.<справочник>.add](../rest-v3/dictionaries/crm-dictionary-add-rest-v3.md), для стадий сделок и смарт-процессов — [crm.<тип>.category.stage.add](../rest-v3/categories/crm-entity-category-stage-add-rest-v3.md). Стадий лидов, предложений и счетов и справочника статусов списков обзвона в REST 3.0 нет, для них используйте этот метод.

{% endnote %}

Метод `crm.status.add` создает новый элемент в указанном справочнике CRM: стадия сделки, источник, тип компании и другие.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields*** 
[`object`](../../data-types.md) | Объект с полями нового элемента справочника. Список доступных полей описан [ниже](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY_ID*** 
[`string`](../../data-types.md) | Тип справочника, например `DEAL_STAGE`, `SOURCE`. Получить список типов можно методом [crm.status.entity.types](./crm-status-entity-types.md) ||
|| **STATUS_ID*** 
[`string`](../../data-types.md) | Код значения статуса. Код должен быть уникальным в рамках справочника. Ограничения по длине и символам зависят от типа справочника||
|| **NAME*** 
[`string`](../../data-types.md) | Название ||
|| **SORT** 
[`integer`](../../data-types.md) | Сортировка. По умолчанию 10 ||
|| **COLOR** 
[`string`](../../data-types.md) | Цвет hex-код, например `#39A8EF`. Используйте для статусов-стадий ||
|| **SEMANTICS** 
[`string`](../../data-types.md) | Группа стадий:
- `"S"` — «Успех», 
- `"F"` — «Провал», 
- `""` — «В работе».

Используйте для статусов-стадий. По умолчанию передается группа «В работе» ||
|#

### Особенности полей

**Ограничения для `STATUS_ID`**

Соблюдайте ограничения по длине и используемым символам для разных типов справочников:

- **STATUS** стадии лида. Макс. длина: 21, может содержать только латинские буквы, цифры, знаки тире и подчеркивания.
- **QUOTE_STATUS** стадии предложения. Макс. длина: 22, может содержать только латинские буквы, цифры, знаки тире и подчеркивания.
- **DEAL_STAGE** стадии сделки. Макс. длина: 22, может содержать только латинские буквы, цифры, знаки тире и подчеркивания.
- **DEAL_STAGE_xx** стадии сделки в воронках не по умолчанию. xx — идентификатор воронки. Макс. длина зависит от идентификатора воронки. Может содержать только латинские буквы, цифры, знаки тире и подчеркивания.
- Для остальных `ENTITY_ID`, максимальная длина `STATUS_ID` - 50 символов, содержать может любые символы.

Если добавляется стадия для пользовательской воронки сделок, то к идентификатору статуса будет автоматически добавлен префикс воронки. Это нужно, чтобы определить воронку по идентификатору стадии.

Например, значение `DECISION` для воронки сделок с идентификатором `1` будет сохранено как `С1:DECISION`. Система автоматически добавит префикс `C1:`, соответствующий идентификатору воронки сделок. 
При передаче в поле значения сразу с префиксом `С1:DECISION` оно будет сохранено как `С1:DECISION`, дополнительный префикс не добавится. 

Для смарт-процессов с воронками действует аналогичная логика формирования `STATUS_ID` из значения и префикса. Префикс воронки можно узнать методом [crm.status.entity.types](./crm-status-entity-types.md).

**Ограничения для `SORT`**

Для корректной работы статусов-стадий сортировка должна соблюдать порядок: 
1. Стадии группы «В работе»
2. Стадия группы «Успех»
3. Стадии группы «Провал»

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"fields":{"ENTITY_ID":"DEAL_STAGE_1","STATUS_ID":"DECISION","NAME":"Принятие решения","SORT":70,"COLOR":"#FFA900"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_ID":"DEAL_STAGE_1","STATUS_ID":"DECISION","NAME":"Принятие решения","SORT":70,"COLOR":"#FFA900"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.add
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
        method: 'crm.status.add',
        params: {
          fields: {
            ENTITY_ID: 'DEAL_STAGE_1',
            STATUS_ID: 'DECISION',
            NAME: 'Decision',
            SORT: 70,
            COLOR: '#FFA900',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created status id:', result)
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
      async function addStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.add',
            params: {
              fields: {
                ENTITY_ID: 'DEAL_STAGE_1',
                STATUS_ID: 'DECISION',
                NAME: 'Decision',
                SORT: 70,
                COLOR: '#FFA900',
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
          console.info('Created status id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addStatus)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.add(
            fields={
                "ENTITY_ID": "DEAL_STAGE_1",
                "STATUS_ID": "DECISION",
                "NAME": "Принятие решения",
                "SORT": 70,
                "COLOR": "#FFA900",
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
                'crm.status.add',
                [
                    'fields' => [
                        'ENTITY_ID' => 'DEAL_STAGE_1',
                        'STATUS_ID' => 'DECISION',
                        'NAME'     => 'Принятие решения',
                        'SORT'     => 70,
                        'COLOR'    => '#FFA900',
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
        "crm.status.add",
        {
            fields: {
                ENTITY_ID: "DEAL_STAGE_1",
                STATUS_ID: "DECISION",
                NAME: "Принятие решения",
                SORT: 70,
                COLOR: "#FFA900"
            }
        },
        function(result) {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.status.add',
        [
            'fields' => [
                'ENTITY_ID' => 'DEAL_STAGE_1',
                'STATUS_ID' => 'DECISION',
                'NAME' => 'Принятие решения',
                'SORT' => 70,
                'COLOR' => '#FFA900'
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
    res, err := client.Core().Call(ctx, "crm.status.add", b24.Params{
    	"fields": b24.Params{
    		"ENTITY_ID": "DEAL_STAGE_1",
    		"STATUS_ID": "DECISION",
    		"NAME":      "Принятие решения",
    		"SORT":      70,
    		"COLOR":     "#FFA900",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.status.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 773,
    "time": {
        "start": 1752215174.862923,
        "finish": 1752215174.916697,
        "duration": 0.053774118423461914,
        "processing": 0.014070987701416016,
        "date_start": "2025-07-11T09:26:14+03:00",
        "date_finish": "2025-07-11T09:26:14+03:00",
        "operating_reset_at": 1752215774,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result** 
[`integer`](../../data-types.md) | Идентификатор созданного элемента справочника ||
|| **time** 
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "The field STATUS_ID is required."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | The field ENTITY_ID is required., The field STATUS_ID is required. | Не передано обязательное поле `ENTITY_ID` или `STATUS_ID`. Если не переданы оба, обе строки приходят в одном ответе ||
|| `400` | Пустое значение | Parameter 'fields' must be array. | В параметр `fields` передан не объект ||
|| `400` | Пустое значение | Specified entity type is not supported. | В поле `ENTITY_ID` передан справочник, которого нет в CRM ||
|| `400` | Пустое значение | Не заполнено обязательное поле "Заголовок" | Не передано название элемента `NAME` ||
|| `400` | Пустое значение | Нельзя создать промежуточную стадию после успешной | Для справочника `DEAL_STAGE` в поле `SORT` указано значение больше, чем у стадии `WON` ||
|| `400` | Пустое значение | Access denied. | У пользователя нет права изменять настройки CRM ||
|| `400` | Пустое значение | Error on creating status. | Элемент справочника не создан, причину система не вернула ||
|| `400` | `ERROR_CORE` | Указанный идентификатор статуса, уже существует. | В справочнике `ENTITY_ID` уже есть элемент с таким `STATUS_ID` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}


## Продолжите изучение

- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md)
- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-entity-types.md) 
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)