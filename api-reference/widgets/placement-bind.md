# Зарегистрировать обработчик виджета placement.bind

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`, `в зависимости от точки встраивания`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор или сотрудник с правом создавать приложения

Метод `placement.bind` регистрирует обработчик виджета в точке встраивания.

Метод работает только в контексте приложения. Вызов через вебхук вернет ошибку `WRONG_AUTH_TYPE`.

Зарегистрировать виджет может:

- администратор Битрикс24 — в любом приложении
- сотрудник с правом *Кому разрешить создавать приложения для всех* — в локальном приложении, к которому у него есть доступ. Право настраивается в разделе [Как настроить доступ к созданию приложений](../../local-integrations/local-apps.md#local-app-access)
- владелец персонального приложения — в своем приложении, если у него есть право *Встройки в свои приложения*. По умолчанию право есть у всех пользователей. В коробочной версии администратор ограничивает его в настройках модуля `rest`

Сотрудник без прав администратора регистрирует виджет для всех пользователей или для себя: другой `USER_ID` вернет ошибку `ACCESS_DENIED`.

Он может быть вызван в любой момент во время работы приложения, однако чаще всего, удобнее регистрировать свои виджеты во время [установки приложения](../../settings/app-installation/index.md).

Пока установка приложения не завершена, зарегистрированные виджеты не отображаются в интерфейсе Битрикс24 — ни обычным пользователям, ни администраторам.
[Проверьте установку приложения](../../settings/app-installation/installation-finish.md).

## Параметры метода {#params}

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **PLACEMENT***
[`string`](../data-types.md) | Код точки встраивания. Метод приводит его к верхнему регистру. Код должен быть доступен приложению с учетом его scope ||
|| **HANDLER***
[`string`](../data-types.md) | URL обработчика виджета. Укажите адрес со схемой `http` или `https` и именем хоста, содержащим точку ||
|| **TITLE**
[`string`](../data-types.md) | Название виджета в интерфейсе. В зависимости от точки встраивания это может быть название вкладки в форме, название пункта меню и т.д. ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание виджета в интерфейсе. На практике не используется ||
|| **GROUP_NAME**
[`string`](../data-types.md) | Позволяет объединять элементы пользовательского интерфейса для нескольких обработчиков одного и того же типа виджета в группу. Например, несколько пунктов выпадающего меню в [верхней кнопке карточки CRM](./crm/detail-toolbar.md). Поддерживается только некоторыми типами виджетов ||
|| **LANG_ALL**
[`object`](../data-types.md) | Объект с параметрами `TITLE`, `DESCRIPTION` и `GROUP_NAME` для указанных языков. Если передан непустой `LANG_ALL`, метод использует его вместо одноименных параметров верхнего уровня. Пользователи, у которых в интерфейсе Битрикс24 выбран один из таких языков, увидят локализованные версии названия, описания и группы:

```json
{
    "en": {
        "TITLE": "title",
        "DESCRIPTION": "description",
        "GROUP_NAME": "group"
    },
    "ru": {
        "TITLE": "заголовок",
        "DESCRIPTION": "описание",
        "GROUP_NAME": "группа"
    }
}
```

||
|| **OPTIONS**
[`object`](../data-types.md) | Дополнительные параметры отображения виджета. Конкретные значения зависят от точки встраивания. На текущий момент используется в виджетах для мессенджера, в виджете [`PAGE_BACKGROUND_WORKER`](./universal/background-worker.md) и в виджете [CRM_XXX_DETAIL_ACTIVITY](../widgets/crm/detail-activity-area.md). Точки встраивания, которые не принимают `OPTIONS`, например `CRM_DEAL_DETAIL_TAB`, отбрасывают параметр без ошибки.

Длина `OPTIONS` после JSON-кодирования — не больше 2048 символов. Кириллица и символ `/` при кодировании экранируются и занимают больше места, чем латиница. Лимит считается вместе со значениями по умолчанию, которые подставляет точка встраивания. Например, у `IM_TEXTAREA` они занимают 96 символов, поэтому под переданные значения остается 1952 символа. Длина проверяется раньше содержимого полей. Если лимит превышен, метод вернет ошибку `ERROR_ARGUMENT`

||
|| **ICON**
[`object`](../data-types.md) | Изображение обработчика. Передайте поле `fileData` — массив из имени файла и его содержимого в кодировке base64. Метод сохранит файл как иконку зарегистрированного обработчика ||
|| **USER_ID**
[`integer`](../data-types.md) | Идентификатор пользователя Битрикс24, для которого будет доступен зарегистрированный виджет. Возможные значение можно получить с помощью метода [user.get](../user/user-get.md)

На текущий момент этот параметр поддерживается только виджетом [`PAGE_BACKGROUND_WORKER`](./universal/background-worker.md).

Если передать положительный `USER_ID` для точки без персональной регистрации, метод вернет ошибку `ERROR_PLACEMENT_USER_MODE`.

||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PLACEMENT":"PLACEMENT_CODE","HANDLER":"http://myapp.com/handler/?type=1","OPTIONS":{"errorHandlerUrl":"http://myapp.com/error/"},"TITLE":"title","DESCRIPTION":"description","GROUP_NAME":"group","LANG_ALL":{"en":{"TITLE":"title","DESCRIPTION":"description","GROUP_NAME":"group"},"ru":{"TITLE":"заголовок","DESCRIPTION":"описание","GROUP_NAME":"группа"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/placement.bind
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
        method: 'placement.bind',
        params: {
          PLACEMENT: 'PLACEMENT_CODE',
          HANDLER: 'http://myapp.com/handler/?type=1',
          OPTIONS: {
            errorHandlerUrl: 'http://myapp.com/error/',
          },
          TITLE: 'title',
          DESCRIPTION: 'description',
          GROUP_NAME: 'group',
          LANG_ALL: {
            en: {
              TITLE: 'title',
              DESCRIPTION: 'description',
              GROUP_NAME: 'group',
            },
            ru: {
              TITLE: 'заголовок',
              DESCRIPTION: 'описание',
              GROUP_NAME: 'группа',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Handler registered:', result)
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
      async function bindPlacement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'PLACEMENT_CODE',
              HANDLER: 'http://myapp.com/handler/?type=1',
              OPTIONS: {
                errorHandlerUrl: 'http://myapp.com/error/',
              },
              TITLE: 'title',
              DESCRIPTION: 'description',
              GROUP_NAME: 'group',
              LANG_ALL: {
                en: {
                  TITLE: 'title',
                  DESCRIPTION: 'description',
                  GROUP_NAME: 'group',
                },
                ru: {
                  TITLE: 'заголовок',
                  DESCRIPTION: 'описание',
                  GROUP_NAME: 'группа',
                },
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
          console.info('Handler registered:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bindPlacement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.placement.bind(
            placement="PLACEMENT_CODE",
            handler="http://myapp.com/handler/?type=1",
            options={
                "errorHandlerUrl": "http://myapp.com/error/",
            },
            title="title",
            description="description",
            group_name="group",
            lang_all={
                "en": {
                    "TITLE": "title",
                    "DESCRIPTION": "description",
                    "GROUP_NAME": "group",
                },
                "ru": {
                    "TITLE": "заголовок",
                    "DESCRIPTION": "описание",
                    "GROUP_NAME": "группа",
                },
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
                'placement.bind',
                [
                    'PLACEMENT' => 'PLACEMENT_CODE',
                    'HANDLER' => 'http://myapp.com/handler/?type=1',
                    'OPTIONS' => [
                        'errorHandlerUrl' => 'http://myapp.com/error/'
                    ],
                    'TITLE' => 'title',
                    'DESCRIPTION' => 'description',
                    'GROUP_NAME' => 'group',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'title',
                            'DESCRIPTION' => 'description',
                            'GROUP_NAME' => 'group',
                        ],
                        'ru' => [
                            'TITLE' => 'заголовок',
                            'DESCRIPTION' => 'описание',
                            'GROUP_NAME' => 'группа',
                        ]
                    ]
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
        "placement.bind",
        { 
            "PLACEMENT": "PLACEMENT_CODE",
            "HANDLER": "http://myapp.com/handler/?type=1",
            "OPTIONS": {
                "errorHandlerUrl": "http://myapp.com/error/"
            },
            "TITLE": "title",
            "DESCRIPTION": "description",
            "GROUP_NAME": "group",
            "LANG_ALL": {
                "en": {
                    "TITLE": "title",
                    "DESCRIPTION": "description",
                    "GROUP_NAME": "group",
                },
                "ru": {
                    "TITLE": "заголовок",
                    "DESCRIPTION": "описание",
                    "GROUP_NAME": "группа",
                }
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'placement.bind',
        [
            'PLACEMENT' => 'PLACEMENT_CODE',
            'HANDLER' => 'http://myapp.com/handler/?type=1',
            'OPTIONS' => [
                'errorHandlerUrl' => 'http://myapp.com/error/'
            ],
            'TITLE' => 'title',
            'DESCRIPTION' => 'description',
            'GROUP_NAME' => 'group',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'title',
                    'DESCRIPTION' => 'description',
                    'GROUP_NAME' => 'group'
                ],
                'ru' => [
                    'TITLE' => 'заголовок',
                    'DESCRIPTION' => 'описание',
                    'GROUP_NAME' => 'группа'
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
    res, err := client.Core().Call(ctx, "placement.bind", b24.Params{
    	"PLACEMENT": "PLACEMENT_CODE",
    	"HANDLER":   "http://myapp.com/handler/?type=1",
    	"OPTIONS": b24.Params{
    		"errorHandlerUrl": "http://myapp.com/error/",
    	},
    	"TITLE":       "title",
    	"DESCRIPTION": "description",
    	"GROUP_NAME":  "group",
    	"LANG_ALL": b24.Params{
    		"en": b24.Params{
    			"TITLE":       "title",
    			"DESCRIPTION": "description",
    			"GROUP_NAME":  "group",
    		},
    		"ru": b24.Params{
    			"TITLE":       "заголовок",
    			"DESCRIPTION": "описание",
    			"GROUP_NAME":  "группа",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("placement.bind: %w", err)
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
        "PLACEMENT": "PLACEMENT_CODE",
        "HANDLER": "https://app.example/handler/?type=1",
        "OPTIONS": {"errorHandlerUrl": "https://app.example/error/"},
        "TITLE": "title",
        "DESCRIPTION": "description",
        "GROUP_NAME": "group",
        "LANG_ALL": {
            "en": {
                "TITLE": "title",
                "DESCRIPTION": "description",
                "GROUP_NAME": "group"
            },
            "ru": {
                "TITLE": "заголовок",
                "DESCRIPTION": "описание",
                "GROUP_NAME": "группа"
            }
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

{% note tip "Частые кейсы и сценарии" %}

- [{#T}](../../tutorials/crm/crm-widgets/widget-as-detail-tab.md)
- [{#T}](../../tutorials/crm/crm-widgets/widget-as-field-in-lead-page.md)

{% endnote %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1712132792.910734,
        "finish": 1712132793.530359,
        "duration": 0.6196250915527344,
        "processing": 0.032338857650756836,
        "date_start": "2024-04-03T10:26:32+02:00",
        "date_finish": "2024-04-03T10:26:33+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../data-types.md) | `true` — обработчик успешно зарегистрирован. При ошибке метод возвращает код и описание ошибки ||
|| **time**
[`time`](../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**, **200**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "The value of an argument 'TITLE' must be of type string",
    "argument": "TITLE"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Статус** ||
|| `ERROR_PLACEMENT_MAX_COUNT` | Превышено число регистраций обработчика для точки встраивания, например `PAGE_BACKGROUND_WORKER` или [`REST_APP_URI`](./universal/app-url.md) | 400 ||
|| `ERROR_PLACEMENT_USER_MODE` | Параметр `USER_ID` передан для точки встраивания, которая не поддерживает регистрацию для отдельного пользователя | 400 ||
|| `INVALID_ERROR_ICON_NAME` | `Field iconName is invalid.` — при регистрации виджета [`IM_SIDEBAR`](./im/sidebar.md) в `OPTIONS[iconName]` передано недопустимое значение, например пустая строка | 200 ||
|| `EMPTY_ERROR_HANDLER_URL` | При регистрации виджета `PAGE_BACKGROUND_WORKER` не передан обязательный параметр `OPTIONS[errorHandlerUrl]` | 200 ||
|| `ERROR_PLACEMENT_NOT_FOUND` | Код в `PLACEMENT` не найден среди точек встраивания, доступных приложению с учетом его scope | 400 ||
|| `ERROR_WRONG_HANDLER_URL` | В `HANDLER` указан адрес без имени хоста с точкой, например `localhost` | 400 ||
|| `ERROR_UNSUPPORTED_PROTOCOL` | В `HANDLER` указана схема, отличная от `http` и `https` | 400 ||
|| `ERROR_ARGUMENT` | Не указан обязательный параметр или параметр передан в неверном типе. Имя некорректного параметра возвращается в `argument` | 400 ||
|| `ERROR_ARGUMENT` | `OPTIONS exceeds 2048 characters after JSON encoding` — длина `OPTIONS` после JSON-кодирования превышает 2048 символов | 400 ||
|| `WRONG_AUTH_TYPE` | Метод вызван вне контекста приложения, например через вебхук | 403 ||
|| `ACCESS_DENIED` | У пользователя нет права регистрировать виджеты приложения или в `USER_ID` передан другой пользователь | 403 ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Обработчик виджета

Укажите в параметре `HANDLER` URL обработчика виджета. После успешного вызова `placement.bind` Битрикс24 зарегистрирует обработчик для выбранной точки встраивания.

{% note warning "" %}

При регистрации метод проверяет схему `http` или `https` и наличие точки в имени хоста. Адрес `localhost` проверку не проходит. Убедитесь, что Битрикс24 сможет обратиться к обработчику из внешней сети: доступность сервера метод не проверяет.

{% endnote %}

Для большинства точек Битрикс24 обращается к обработчику POST-запросом. Данные вызова содержат авторизацию приложения и контекст точки встраивания. Например, для вкладки в карточке сделки в `PLACEMENT_OPTIONS` приходит идентификатор сделки. Некоторые точки вызывают обработчик иначе или не передают данные.

Формат запроса, состав данных и исключения описаны на страницах [точек встраивания](./placements.md).

## Продолжите изучение

- [{#T}](./placements.md)
- [{#T}](./placement-list.md)
- [{#T}](./placement-unbind.md)
- [{#T}](./ui-interaction/index.md)
