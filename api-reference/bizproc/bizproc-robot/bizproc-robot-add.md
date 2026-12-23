# Зарегистрировать нового робота bizproc.robot.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `bizproc.robot.add` регистрирует нового робота.

Работает только в контексте [приложения](../../../settings/app-installation/index.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание**||
|| **CODE***
[`string`](../../data-types.md) | Внутренний идентификатор робота. Уникален среди роботов и действий приложения: если у приложения уже есть действие с таким `CODE`, метод вернет ошибку `ERROR_ACTIVITY_ALREADY_INSTALLED`.

Допустимые символы — `a-z`, `A-Z`, `0-9`, точка, дефис и нижнее подчеркивание `_` ||
|| **HANDLER***
[`string`](../../data-types.md) | Адрес обработчика, на который Битрикс24 отправляет данные робота через сервер очередей.

Он должен начинаться с `http://` или `https://`, а имя хоста — содержать точку, например `https://example.com/robot.php` ||
|| **AUTH_USER_ID**
[`integer`](../../data-types.md) | Идентификатор пользователя, токен которого Битрикс24 передаст обработчику по умолчанию. Администратор может выбрать другого пользователя в настройках робота. Если параметр не передать, пользователь не задан ||
|| **USE_SUBSCRIPTION**
[`boolean`](../../data-types.md) | Должен ли робот ожидать ответа от приложения. Возможные значения:
- `Y` — да
- `N` — нет

Если параметр не передать, по умолчанию робот ответа не ждет, а включить ожидание можно в его настройках. Значение `Y` включает ожидание для всех запусков робота, `N` — отключает
||
|| **NAME***
[`string` \| `object`](../../data-types.md) | Название робота.

Может быть строкой или ассоциативным массивом локализированных строк вида:

```js
'NAME': {
    'ru': 'название робота',
    'en': 'robot name',
    ...
},
```

 ||
|| **DESCRIPTION**
[`string` \| `object`](../../data-types.md) | Описание робота.

Может быть строкой или ассоциативным массивом локализированных строк вида:

```js
'DESCRIPTION': {
    'ru': 'описание робота',
    'en': 'robot description',
    ...
},
```
 ||
|| **PROPERTIES**
[`object`](../../data-types.md) | Объект с параметрами робота. Содержит объекты, каждый из которых описывает [параметр робота](#property).

Системное название параметра должно начинаться с буквы и может содержать символы `a-z`, `A-Z`, `0-9` и нижнее подчеркивание `_` ||
|| **RETURN_PROPERTIES**
[`object`](../../data-types.md) | Объект с дополнительными результатами робота. Содержит объекты, каждый из которых описывает [параметр робота](#property).

Значения этих параметров приложение возвращает методом [bizproc.event.send](./bizproc-event-send.md), и они становятся доступны следующим шагам. Ждать ли ответа, задает параметр `USE_SUBSCRIPTION`.

Системное название параметра должно начинаться с буквы и может содержать символы `a-z`, `A-Z`, `0-9` и нижнее подчеркивание `_`
||
|| **DOCUMENT_TYPE**
[`array`](../../data-types.md) | Тип документа, который будет определять типы данных для параметров `PROPERTIES` и `RETURN_PROPERTIES`. Состоит из трех элементов типа строка:
- идентификатор модуля
- идентификатор объекта
- тип документа

Возможные варианты значений:

- Модуль CRM
    `['crm', 'CCrmDocumentLead', 'LEAD']` — лиды
    `['crm', 'CCrmDocumentDeal', 'DEAL']` — сделки
    `['crm', 'Bitrix\Crm\Integration\BizProc\Document\Quote', 'QUOTE']` — коммерческие предложения
    `['crm', 'Bitrix\Crm\Integration\BizProc\Document\SmartInvoice', 'SMART_INVOICE']` — счета
    `['crm', 'Bitrix\Crm\Integration\BizProc\Document\Dynamic', 'DYNAMIC_XXX']` — смарт-процессы, где XXX — идентификатор смарт-процесса

||
|| **FILTER**
[`object`](../../data-types.md) | Объект с правилами ограничения робота по типу документа и редакции.

Может содержать ключи:
- `INCLUDE` — массив правил, где робот будет отображен
- `EXCLUDE` — массив правил, где робот будет скрыт

Каждое правило в массиве может быть строкой или массивом типа документа в полном или частичном варианте.

Чтобы ограничить роботов по редакции Битрикс24 укажите:
- `b24` — для облака
- `box` — для коробки

Примеры:
1. Исключить робота для коробочного Битрикс24
    ```js
    'FILTER': {
        EXCLUDE: [ 'box' ]
    }
    ```
2. Отображать робота только для сделок и лидов CRM
    ```js
    'FILTER': {
        INCLUDE: [
            ['crm', 'CCrmDocumentDeal'],
            ['crm', 'CCrmDocumentLead']
        ]
    }
    ```
||
|| **USE_PLACEMENT**
[`boolean`](../../data-types.md) | Дает возможность открывать дополнительные настройки робота в слайдере приложения. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию `N` ||
|| **PLACEMENT_HANDLER**
[`string`](../../data-types.md) | URL обработчика встройки на стороне приложения. Обязательное, если `USE_PLACEMENT = 'Y'`. Проверяется так же, как `HANDLER`. У каждого робота и действия приложения должен быть свой адрес ||
|#

### Объект PROPERTY {#property}

#|
|| **Название**
`тип` | **Описание**||
|| **Name***
[`string` \| `object`](../../data-types.md) | Название параметра. Без него метод вернет ошибку `Empty property NAME` ||
|| **Description**
[`string` \| `object`](../../data-types.md) | Описание параметра ||
|| **Type**
[`string`](../../data-types.md) | Тип параметра. Базовые значения:
  - `bool` — да или нет
  - `date` — дата
  - `datetime` — дата и время
  - `double` — число
  - `file` — файл
  - `int` — целое число
  - `select` — список
  - `string` — строка
  - `text` — текст
  - `user` — пользователь ||
|| **Options**
[`object`](../../data-types.md) | Варианты значений для параметра типа список `Type: 'select'`. Ключ — значение варианта, значение — его название:

```js
{
    'value1': 'title1',
    'value2': 'title2',
    'value3': 'title3',
    'value4': 'title4'
}
```
||
|| **Required**
[`boolean`](../../data-types.md) | Обязательность параметра. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **Multiple**
[`boolean`](../../data-types.md) | Множественность параметра. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **Default**
[`any`](../../data-types.md) | Значение параметра по умолчанию. Для `Type = 'select'` указывайте ключ из `Options`.

Для параметра из `RETURN_PROPERTIES` значение остается, если [bizproc.event.send](./bizproc-event-send.md#empty-value) не передал ключ этого параметра или передал `null` ||
|#

#### Примеры объектов

Ниже приведены примеры объектов `PROPERTY` для разных типов параметров.

- `select`

  ```js
  'docType': {
      'Name': {
          'ru': 'Тип документа',
          'en': 'Document type'
      },
      'Required': 'Y',
      'Multiple': 'N',
      'Default': 'pdf',
      'Type': 'select',
      'Options': {
          'pdf': 'PDF',
          'docx': 'DOCX'
      }
  }
  ```

- `bool`

  ```js
  'saveDoc': {
      'Name': {
          'ru': 'Сохранить документ',
          'en': 'Save document'
      },
      'Description': {
          'ru': 'Присвоить порядковый номер',
          'en': 'Assign a sequential number'
      },
      'Type': 'bool',
      'Required': 'Y',
      'Multiple': 'N',
      'Default': 'Y'
  }
  ```

- `file`

  ```js
  'attachment': {
      'Name': {
          'ru': 'Файл',
          'en': 'File'
      },
      'Description': {
          'ru': 'Файл для отправки',
          'en': 'File to send'
      },
      'Type': 'file',
      'Required': 'N',
      'Multiple': 'Y'
  }
  ```

- `string`

  ```js
  'Parameters': {
      'Name': {
          'ru': 'Параметры шаблона',
          'en': 'Template\'s parameters'
      },
      'Description': {
          'ru': 'ParamID={=ParamValue}',
          'en': 'ParamID={=ParamValue}'
      },
      'Type': 'string',
      'Required': 'N',
      'Multiple': 'Y'
  }
  ```


## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"test_robot","HANDLER":"https://example.com/robot.php","AUTH_USER_ID":1,"USE_SUBSCRIPTION":"Y","NAME":"Отправить сообщение","PROPERTIES":{"datetime":{"Name":"Во сколько","Type":"datetime"},"text":{"Name":"Текст","Type":"text"},"user":{"Name":"Кому","Type":"user","Default":"Автор;"}},"FILTER":{"INCLUDE":[["crm","CCrmDocumentDeal"],["crm","CCrmDocumentLead"]]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.robot.add
    ```

- JS


    ```js
    try
    {
    	const response = await $b24.actions.v2.call.make({
    		method: 'bizproc.robot.add',
    		params: {
    			'CODE': 'test_robot',
    			'HANDLER': 'https://example.com/robot.php',
    			'AUTH_USER_ID': 1,
    			'USE_SUBSCRIPTION': 'Y',
    			'NAME': 'Отправить сообщение',
    			'PROPERTIES': {
    				'datetime': {
    					'Name': 'Во сколько',
    					'Type': 'datetime'
    				},
    				'text': {
    					'Name': 'Текст',
    					'Type': 'text'
    				},
    				'user': {
    					'Name': 'Кому',
    					'Type': 'user',
    					'Default': 'Автор;'
    				}
    			},
    			'FILTER': {
    				INCLUDE: [
    					['crm', 'CCrmDocumentDeal'],
    					['crm', 'CCrmDocumentLead']
    				]
    			}
    		}
    	});

    	if (!response.isSuccess)
    		console.error(response.getErrorMessages().join('; '));
    	else
    		console.log('Success:', response.getData().result);
    }
    catch( error )
    {
    	alert("Error: " + error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.robot.add(
            code="test_robot",
            handler="https://example.com/robot.php",
            name="Отправить сообщение",
            auth_user_id=1,
            use_subscription=True,
            properties={
                "datetime": {
                    "Name": "Во сколько",
                    "Type": "datetime",
                },
                "text": {
                    "Name": "Текст",
                    "Type": "text",
                },
                "user": {
                    "Name": "Кому",
                    "Type": "user",
                    "Default": "Автор;",
                },
            },
            filter={
                "INCLUDE": [
                    [
                        "crm",
                        "CCrmDocumentDeal",
                    ],
                    [
                        "crm",
                        "CCrmDocumentLead",
                    ],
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
    try {
        $result = $serviceBuilder
            ->getBizProcScope()
            ->robot()
            ->add(
                'robot_code', // string $code
                'https://example.com/handler', // string $handlerUrl
                1, // int $b24AuthUserId
                ['en' => 'Robot Name'], // array $localizedRobotName
                true, // bool $isUseSubscription
                [], // array $properties
                false, // bool $isUsePlacement
                [] // array $returnProperties
            );

        if ($result->isSuccess()) {
            print_r($result->getCoreResponse()->getResponseData()->getResult());
        } else {
            print("Failed to add robot.");
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage());
    }
    ```

- BX24.js

	```js
    BX24.callMethod(
        'bizproc.robot.add',
        {
            'CODE': 'test_robot',
            'HANDLER': 'https://example.com/robot.php',
            'AUTH_USER_ID': 1,
            'USE_SUBSCRIPTION': 'Y',
            'NAME': 'Отправить сообщение',
            'PROPERTIES': {
                'datetime': {
                    'Name': 'Во сколько',
                    'Type': 'datetime'
                },
                'text': {
                    'Name': 'Текст',
                    'Type': 'text'
                },
                'user': {
                    'Name': 'Кому',
                    'Type': 'user',
                    'Default': 'Автор;'
                }
            },
            'FILTER': {
                INCLUDE: [
                    ['crm', 'CCrmDocumentDeal'],
                    ['crm', 'CCrmDocumentLead']
                ]
            }
        },
        function(result)
        {
            if(result.error())
                alert("Error: " + result.error());
            else
                alert("Успешно: " + result.data());
        }
    );
	```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'bizproc.robot.add',
        [
            'CODE' => 'test_robot',
            'HANDLER' => 'https://example.com/robot.php',
            'AUTH_USER_ID' => 1,
            'USE_SUBSCRIPTION' => 'Y',
            'NAME' => 'Отправить сообщение',
            'PROPERTIES' => [
                'datetime' => [
                    'Name' => 'Во сколько',
                    'Type' => 'datetime'
                ],
                'text' => [
                    'Name' => 'Текст',
                    'Type' => 'text'
                ],
                'user' => [
                    'Name' => 'Кому',
                    'Type' => 'user',
                    'Default' => 'Автор;'
                ]
            ],
            'FILTER' => [
                'INCLUDE' => [
                    ['crm', 'CCrmDocumentDeal'],
                    ['crm', 'CCrmDocumentLead']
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
    res, err := client.Core().Call(ctx, "bizproc.robot.add", b24.Params{
    	"CODE":             "test_robot",
    	"HANDLER":          "https://example.com/robot.php",
    	"AUTH_USER_ID":     1,
    	"USE_SUBSCRIPTION": "Y",
    	"NAME":             "Отправить сообщение",
    	"PROPERTIES": b24.Params{
    		"datetime": b24.Params{
    			"Name": "Во сколько",
    			"Type": "datetime",
    		},
    		"text": b24.Params{
    			"Name": "Текст",
    			"Type": "text",
    		},
    		"user": b24.Params{
    			"Name":    "Кому",
    			"Type":    "user",
    			"Default": "Автор;",
    		},
    	},
    	"FILTER": b24.Params{
    		"INCLUDE": []any{
    			[]string{"crm", "CCrmDocumentDeal"},
    			[]string{"crm", "CCrmDocumentLead"},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("bizproc.robot.add: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "CODE": "test_robot",
        "HANDLER": "https://example.com/robot.php",
        "AUTH_USER_ID": 1,
        "USE_SUBSCRIPTION": "Y",
        "NAME": "Отправить сообщение",
        "PROPERTIES": {
            "datetime": {"Name": "Во сколько", "Type": "datetime"},
            "text": {"Name": "Текст", "Type": "text"},
            "user": {"Name": "Кому", "Type": "user", "Default": "Автор;"}
        },
        "FILTER": {
            "INCLUDE": [
                ["crm", "CCrmDocumentDeal"],
                ["crm", "CCrmDocumentLead"]
            ]
        }
    });
    let result: Value = client.call_json("bizproc.robot.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1738148752.692647,
        "finish": 1738148752.749058,
        "duration": 0.056411027908325195,
        "processing": 0.018677949905395508,
        "date_start": "2025-01-29T14:05:52+03:00",
        "date_finish": "2025-01-29T14:05:52+03:00",
        "operating_reset_at": 1738149352,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если робот добавлен успешно ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_ACTIVITY_VALIDATION_FAILURE",
    "error_description": "Empty activity code!"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Необходим контекст приложения ||
|| `403` | `ACCESS_DENIED` | Access denied! | Метод вызвал не администратор ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty data! | Не указаны поля с информацией ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty activity code! | Не указан код робота ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity code! | Некорректный код робота ||
|| `400` | `ERROR_UNSUPPORTED_PROTOCOL` | Unsupported handler protocol | Некорректный протокол хендлера http, https ||
|| `400` | `ERROR_WRONG_HANDLER_URL` | Wrong handler URL | Невалидный урл хендлера ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty activity NAME! | Не указано название робота ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong properties array! | Некорректно заполнены параметры `PROPERTIES` или `RETURN_PROPERTIES` ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong property key (<ключ>)! | Некорректный идентификатор свойства ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty property NAME (<ключ>)! | Не указано название свойства ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity FILTER! | Некорректный фильтр ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity DOCUMENT_TYPE! | Некорректный `DOCUMENT_TYPE` ||
|| `400` | `ERROR_ACTIVITY_ALREADY_INSTALLED` | Activity or Robot already installed! | У приложения уже есть робот или действие с таким `CODE` ||
|| `400` | `ERROR_ACTIVITY_ADD_FAILURE` | Activity or Robot already added! | Робот уже был добавлен ||
|| `400` | `ERROR_ACTIVITY_ADD_FAILURE` | Activity save error! | Не удалось сохранить робота, системная ошибка ||
|| `400` | `ERROR_CORE` | Unable to set placement handler: Handler already binded | Адрес уже используется обработчиком настроек другого робота или действия этого приложения: у каждого `CODE` должен быть свой адрес ||
|| `400` | `ERROR_CORE` | Unable to set placement handler: <текст ошибки> | Не удалось сохранить обработчик встройки ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./bizproc-robot-update.md)
- [{#T}](./bizproc-robot-list.md)
- [{#T}](./bizproc-robot-delete.md)
- [{#T}](./bizproc-event-send.md)
