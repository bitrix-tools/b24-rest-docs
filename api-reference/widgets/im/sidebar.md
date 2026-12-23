# Виджет для сайдбара IM_SIDEBAR

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement, im`](../../scopes/permissions.md)

Виджет добавляет свой пункт в сайдбар чата. По клику приложение открывается внутри сайдбара, рядом с перепиской. Точку можно использовать, чтобы:

- показать карточку клиента или сделки, связанной с чатом
- вывести сводку по чату из своей системы: участники, файлы, задачи
- дать инструменты для работы с чатом целиком, например настройки интеграции

Выберите эту точку, если приложению нужен отдельный экран с данными по чату. Для действия над одним сообщением используйте [{#T}](./context-menu.md), а для быстрого действия в переписке — [{#T}](./textarea.md).

Код точки встраивания указывается в параметре `PLACEMENT` метода [placement.bind](../placement-bind.md). Метод работает только от имени приложения, через вебхук точку не зарегистрировать. Зарегистрировать виджет может администратор Битрикс24, а в локальном приложении — еще и сотрудник с правом создавать приложения.

{% note info "" %}

Виджет не отображается в интерфейсе, пока установка приложения не завершена. [Проверьте установку приложения](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Куда встраивается виджет

#|
|| **Код точки встраивания** | **Место** ||
|| `IM_SIDEBAR` | Пункт в сайдбаре чата ||
|#

### Где находится в интерфейсе

Откройте чат и нажмите кнопку сайдбара в правой части верхней панели чата. В открывшемся сайдбаре внизу есть блок *Приложения*, в котором отображается пункт приложения с `PLACEMENT=IM_SIDEBAR`.

![Пункт в сайдбаре чата](./_images/IM_SIDEBAR.png "Пункт в сайдбаре чата")

## Что получает обработчик

Данные передаются POST-запросом: часть параметров — в query-строке адреса обработчика, остальные — в теле запроса {.b24-info}

```php
Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => ru
    [APP_SID] => 99c80eff6378726287350416ee5fef0
    [AUTH_ID] => 6061e72600631fcd00005a4b00000001f0f1076700000000f69dd5fc643d9ce2fdbc1
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 50e00aa340631fcd00005a4b00000001f0f1071111116580a5b83c2de639ef28c12
    [SERVER_ENDPOINT] => https://oauth.bitrix24.tech/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => im,placement
    [member_id] => da45a03b265ed12127f8a258d793cc5d
    [status] => L
    [PLACEMENT] => IM_SIDEBAR
    [PLACEMENT_OPTIONS] => {"dialogId":"chat1","URI":"\/online\/"}
)
```

Строка `PLACEMENT_OPTIONS` из этого примера после разбора выглядит так:

```json
{
    "dialogId": "chat1",
    "URI": "/online/"
}
```

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

{% include notitle [описание стандартных данных](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

Значение `PLACEMENT_OPTIONS` передается как JSON-строка с контекстом вызова.

#|
|| **Параметр**
`тип` | **Описание** ||
|| **dialogId***
[`string`](../../data-types.md) | Идентификатор чата, в сайдбаре которого открыт виджет: `chatNNN` для группового чата, идентификатор пользователя для личной переписки. Получить чат по нему можно методом [im.dialog.get](../../chats/im-dialog-get.md). Для личной переписки данные собеседника, в том числе бота, вернет метод [im.user.get](../../chats/users/im-user-get.md) ||
|| **URI**
[`string`](../../data-types.md) | Путь страницы, с которой открыт виджет, вместе с query-строкой, если она есть, например `/online/` или `/online/?IM_DIALOG=chat1`. Ключа нет, если браузер не передал заголовок `Referer` ||
|#

## OPTIONS при регистрации через placement.bind

Для `IM_SIDEBAR` метод [placement.bind](../placement-bind.md) поддерживает параметры `OPTIONS`.

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Параметр**
`тип` | **Описание** ||
|| **iconName***
[`string`](../../data-types.md) | Имя иконки Font Awesome 4, например `fa-file-text-o`. Класс набора `fa` Битрикс24 подставляет сам. До 50 символов, значение должно содержать латинские буквы, пробел или `-` ||
|| **extranet**
[`string`](../../data-types.md) | Доступ в экстранете, по умолчанию `N`.

Возможные значения:
- `N` — приложение недоступно для экстранет-пользователей
- `Y` — приложение доступно для экстранет-пользователей
||
|| **context**
[`string`](../../data-types.md) | Контекст показа, по умолчанию `ALL`. Можно передать несколько значений через `;`.

Возможные значения:
- `ALL` — все чаты
- `USER` — личные чаты, в том числе с ботами
- `CHAT` — групповые чаты, каналы и другие чаты, кроме `LINES` и `CRM`
- `LINES` — чаты открытых линий
- `CRM` — чаты, созданные в рамках CRM

Если передан `ALL` вместе с другими значениями, используется только `ALL`. Неверное значение вызывает ошибку регистрации
||
|| **role**
[`string`](../../data-types.md) | Роль пользователя, по умолчанию `USER`.

Возможные значения:
- `USER` — приложение доступно всем пользователям
- `ADMIN` — приложение доступно только администраторам портала
||
|| **color**
[`string`](../../data-types.md) | Цвет фона под иконкой — значение из палитры IM. Сама иконка белая. Если параметр не передан, цвет выбирается автоматически.

Возможные значения:
- `RED` — красный
- `GREEN` — зеленый
- `MINT` — мятный
- `LIGHT_BLUE` — светло-голубой
- `DARK_BLUE` — темно-синий
- `PURPLE` — фиолетовый
- `AQUA` — аквамариновый
- `PINK` — розовый
- `LIME` — лаймовый
- `BROWN` — коричневый
- `AZURE` — лазурный
- `KHAKI` — хаки
- `SAND` — песочный
- `ORANGE` — оранжевый
- `MARENGO` — маренго
- `GRAY` — серый
- `GRAPHITE` — графитовый
- `COPILOT` — фиолетовый
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "IM_SIDEBAR",
        "HANDLER": "https://your-domain.com/widgets/im-sidebar-handler.php",
        "TITLE": "Мой пункт сайдбара",
        "LANG_ALL": {
          "ru": {
            "TITLE": "Мой пункт сайдбара"
          },
          "en": {
            "TITLE": "My sidebar item"
          }
        },
        "OPTIONS": {
          "iconName": "fa-file-text-o",
          "context": "ALL",
          "role": "USER",
          "extranet": "N",
          "color": "LIGHT_BLUE"
        },
        "auth": "**put_access_token_here**"
      }' \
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
          PLACEMENT: 'IM_SIDEBAR',
          HANDLER: 'https://your-domain.com/widgets/im-sidebar-handler.php',
          TITLE: 'My sidebar item',
          LANG_ALL: {
            ru: {
              TITLE: 'Мой пункт сайдбара',
            },
            en: {
              TITLE: 'My sidebar item',
            },
          },
          OPTIONS: {
            iconName: 'fa-file-text-o',
            context: 'ALL',
            role: 'USER',
            extranet: 'N',
            color: 'LIGHT_BLUE',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Placement bound successfully:', result)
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
      async function bindImSidebar() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'IM_SIDEBAR',
              HANDLER: 'https://your-domain.com/widgets/im-sidebar-handler.php',
              TITLE: 'My sidebar item',
              LANG_ALL: {
                ru: {
                  TITLE: 'Мой пункт сайдбара',
                },
                en: {
                  TITLE: 'My sidebar item',
                },
              },
              OPTIONS: {
                iconName: 'fa-file-text-o',
                context: 'ALL',
                role: 'USER',
                extranet: 'N',
                color: 'LIGHT_BLUE',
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
          console.info('Placement bound successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bindImSidebar)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.placement.bind(
            placement='IM_SIDEBAR',
            handler='https://your-domain.com/widgets/im-sidebar-handler.php',
            title='Мой пункт сайдбара',
            lang_all={
                "ru": {
                    "TITLE": "Мой пункт сайдбара",
                },
                "en": {
                    "TITLE": "My sidebar item",
                },
            },
            options={
                "iconName": "fa-file-text-o",
                "context": "ALL",
                "role": "USER",
                "extranet": "N",
                "color": "LIGHT_BLUE",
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
                    'PLACEMENT' => 'IM_SIDEBAR',
                    'HANDLER' => 'https://your-domain.com/widgets/im-sidebar-handler.php',
                    'TITLE' => 'Мой пункт сайдбара',
                    'LANG_ALL' => [
                        'ru' => [
                            'TITLE' => 'Мой пункт сайдбара',
                        ],
                        'en' => [
                            'TITLE' => 'My sidebar item',
                        ],
                    ],
                    'OPTIONS' => [
                        'iconName' => 'fa-file-text-o',
                        'context' => 'ALL',
                        'role' => 'USER',
                        'extranet' => 'N',
                        'color' => 'LIGHT_BLUE',
                    ],
                ]
            );

        $result = $response->getResponseData()->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'placement.bind',
        {
            PLACEMENT: 'IM_SIDEBAR',
            HANDLER: 'https://your-domain.com/widgets/im-sidebar-handler.php',
            TITLE: 'Мой пункт сайдбара',
            LANG_ALL: {
                ru: { TITLE: 'Мой пункт сайдбара' },
                en: { TITLE: 'My sidebar item' }
            },
            OPTIONS: {
                iconName: 'fa-file-text-o',
                context: 'ALL',
                role: 'USER',
                extranet: 'N',
                color: 'LIGHT_BLUE'
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'placement.bind',
        [
            'PLACEMENT' => 'IM_SIDEBAR',
            'HANDLER' => 'https://your-domain.com/widgets/im-sidebar-handler.php',
            'TITLE' => 'Мой пункт сайдбара',
            'LANG_ALL' => [
                'ru' => [
                    'TITLE' => 'Мой пункт сайдбара',
                ],
                'en' => [
                    'TITLE' => 'My sidebar item',
                ],
            ],
            'OPTIONS' => [
                'iconName' => 'fa-file-text-o',
                'context' => 'ALL',
                'role' => 'USER',
                'extranet' => 'N',
                'color' => 'LIGHT_BLUE',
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
    res, err := client.Core().Call(ctx, "placement.bind", b24.Params{
    	"PLACEMENT": "IM_SIDEBAR",
    	"HANDLER":   "https://your-domain.com/widgets/im-sidebar-handler.php",
    	"TITLE":     "Мой пункт сайдбара",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "Мой пункт сайдбара",
    		},
    		"en": b24.Params{
    			"TITLE": "My sidebar item",
    		},
    	},
    	"OPTIONS": b24.Params{
    		"iconName": "fa-file-text-o",
    		"context":  "ALL",
    		"role":     "USER",
    		"extranet": "N",
    		"color":    "LIGHT_BLUE",
    	},
    })
    if err != nil {
    	return fmt.Errorf("placement.bind: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа из раздела «Обработка ответа» страницы placement.bind.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "PLACEMENT": "IM_SIDEBAR",
        "HANDLER": "https://app.example/widgets/im-sidebar-handler.php",
        "TITLE": "Мой пункт сайдбара",
        "LANG_ALL": {
            "ru": {"TITLE": "Мой пункт сайдбара"},
            "en": {"TITLE": "My sidebar item"}
        },
        "OPTIONS": {
            "iconName": "fa-file-text-o",
            "context": "ALL",
            "role": "USER",
            "extranet": "N",
            "color": "LIGHT_BLUE"
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Типовые ошибки

#|
|| **Ошибка** | **Как решить** ||
|| [placement.bind](../placement-bind.md) возвращает `WRONG_AUTH_TYPE` с описанием `Application context required` | Регистрируйте точку от имени приложения. Вебхуком точку не привязать ||
|| [placement.bind](../placement-bind.md) возвращает `ERROR_ARGUMENT` | Не передан обязательный параметр `OPTIONS[iconName]` или у параметра неверный тип — например, `LANG_ALL` передан строкой. Имя параметра приходит в `argument` ||
|| [placement.bind](../placement-bind.md) возвращает `INVALID_ERROR_ICON_NAME` с описанием `Field iconName is invalid.` и HTTP-статусом 200 | В `OPTIONS[iconName]` передана пустая строка или недопустимое значение. Передайте имя иконки из латинских букв, пробелов и `-`, не длиннее 50 символов ||
|| Пункт не появился в блоке *Приложения* сайдбара чата | Завершите установку приложения и заново откройте чат ||
|| [placement.bind](../placement-bind.md) возвращает `INVALID_ERROR_CONTEXT` | В `OPTIONS[context]` передано недопустимое значение. Используйте только `ALL`, `USER`, `CHAT`, `LINES`, `CRM` ||
|| Пункт виден не в тех чатах, для которых задан `context` | Вместе с другими значениями передан `ALL`, и остальные значения не учитываются. Передавайте либо `ALL`, либо список конкретных контекстов через `;` ||
|#

Другие коды ошибок регистрации перечислены в разделе «Возможные коды ошибок» страницы [placement.bind](../placement-bind.md).

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./textarea.md)
- [{#T}](./context-menu.md)
- [{#T}](./navigation.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../bx24-widget-methods.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../../../sdk/b24jssdk/iframe-messenger-textarea.md)
