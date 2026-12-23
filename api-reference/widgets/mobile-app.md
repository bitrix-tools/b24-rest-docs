# Виджет в чате мобильного приложения IMMOBILE_CONTEXT_MENU

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement, im`](../scopes/permissions.md)

Виджет добавляет свой пункт в меню *Приложения* над полем ввода в чате мобильного приложения Битрикс24. Обработчик получает идентификатор чата, из которого его открыли.

Точке не нужен свой скоуп: для регистрации достаточно скоупа `placement`. Скоуп `im` нужен обработчику, чтобы работать с чатом по полученному `dialogId`.

Код точки встраивания указывается в параметре `PLACEMENT` метода [placement.bind](./placement-bind.md).

Это единственная точка встраивания мобильного приложения. Все остальные виджеты выводятся только в веб-интерфейсе Битрикс24.

{% note info "" %}

Виджет не отображается в интерфейсе, пока установка приложения не завершена. [Проверьте установку приложения](../../settings/app-installation/installation-finish.md)

{% endnote %}

## Как работает точка

1. Приложение регистрирует обработчик методом [placement.bind](./placement-bind.md) с кодом `IMMOBILE_CONTEXT_MENU`. Метод работает только от имени приложения, через вебхук точку не зарегистрировать. Кто может регистрировать виджеты, описано на странице метода
2. В меню *Приложения* над полем ввода в мобильном чате появляется пункт
3. Пользователь нажимает пункт, и мобильное приложение открывает обработчик отдельной страницей поверх переписки. Обработчик получает POST-запрос с идентификатором чата, который описан в разделе [Что получает обработчик](#handler-data)
4. Обработчик вызывает REST от имени текущего пользователя с токеном из `AUTH_ID`: например, получает данные чата методом [im.dialog.get](../chats/im-dialog-get.md)

## Когда использовать

Точка подходит приложениям, которые работают с текущей перепиской в мобильном приложении. Например:

- шаблоны ответов клиенту
- подсказки по диалогу
- карточка клиента из внешней системы

Для веб-версии мессенджера есть свои точки, например [IM_CONTEXT_MENU](./im/context-menu.md) и [IM_TEXTAREA](./im/textarea.md).

## Куда встраивается виджет

#|
|| **Код точки встраивания** | **Место** ||
|| `IMMOBILE_CONTEXT_MENU` | Пункт меню *Приложения* над полем ввода в чате мобильного приложения ||
|#

### Где находится в интерфейсе

Откройте чат в мобильном приложении Битрикс24 и посмотрите на ряд кнопок над полем ввода. Нажмите кнопку *Приложения* — откроется меню со всеми приложениями, которые зарегистрировали эту точку. Пункт называется по параметру `TITLE`, а если он пустой — по названию приложения.

Кнопка выводится в обычном чате, в чате BitrixGPT и в чате AI-ассистента.

Если доступных сотруднику приложений с этой точкой нет, кнопки *Приложения* может не быть вовсе.

Кнопка есть не в каждом Битрикс24: ее показ включается на стороне Битрикс24 и не зависит ни от настроек приложения, ни от параметров регистрации. Пока кнопки нет, зарегистрированный виджет не выводится, хотя сама регистрация работает.

![Пункт приложения в меню Приложения над полем ввода в чате](./_images/IMMOBILE_CONTEXT_MENU.png "Пункт приложения в меню Приложения над полем ввода в чате")

## Что получает обработчик {#handler-data}

Данные передаются POST-запросом: часть параметров — в query-строке адреса обработчика, остальные — в теле запроса {.b24-info}

```php

Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => ru
    [APP_SID] => 52df2309b7ca57fa93c8545c3650fa57
    [AUTH_ID] => 83fd7166007e9c94001e30ba00000001f0f107a52e6ad7ef9a1b8c3d5e2f4061
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 737c9966007e9c94001e30ba00000001f0f1072b8d4e6f01a3c57d9e8b2f4160
    [SERVER_ENDPOINT] => https://oauth.bitrix24.tech/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => im,placement
    [member_id] => d897063e1ce7c5eb9f04b9751eef5915
    [status] => L
    [PLACEMENT] => IMMOBILE_CONTEXT_MENU
    [PLACEMENT_OPTIONS] => {"dialogId":"chat1"}
)

```

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

{% include notitle [описание стандартных данных](./_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

Значение `PLACEMENT_OPTIONS` передается как JSON-строка с контекстом вызова.

#|
|| **Ключ**
`тип` | **Описание** ||
|| **dialogId***
[`string`](../data-types.md) | Идентификатор чата, из которого открыт виджет: `chatNNN` для группового чата, идентификатор пользователя для личной переписки. Получить чат по нему можно методом [im.dialog.get](../chats/im-dialog-get.md) ||
|#

На универсальный ключ `URI` не рассчитывайте: Битрикс24 подставляет его из адреса страницы, с которой открыт виджет, а в мобильном приложении такого адреса обычно нет.

## OPTIONS при регистрации через placement.bind

Параметры `OPTIONS` разработчик передает при регистрации обработчика — это не те данные, которые Битрикс24 отправляет обработчику при вызове точки.

Для `IMMOBILE_CONTEXT_MENU` метод `placement.bind` поддерживает три параметра, все необязательные.

#|
|| **Параметр**
`тип` | **Описание** ||
|| **context**
[`string`](../data-types.md) | Типы чатов, в которых показывать пункт, по умолчанию `ALL`. Несколько значений перечисляются через `;`, например `CHAT;LINES`.

Возможные значения:
- `ALL` — все чаты
- `USER` — личная переписка
- `CHAT` — групповой чат
- `LINES` — чат открытой линии
- `CRM` — чат, связанный с элементом CRM

Другое значение приведет к ошибке `INVALID_ERROR_CONTEXT`
||
|| **extranet**
[`string`](../data-types.md) | Доступ в экстранете, по умолчанию `N`.

Возможные значения:
- `N` — приложение недоступно для экстранет-пользователей
- `Y` — приложение доступно для экстранет-пользователей

Другое значение приведет к ошибке `INVALID_ERROR_EXTRANET`
||
|| **role**
[`string`](../data-types.md) | Роль пользователя, по умолчанию `USER`.

Возможные значения:
- `USER` — приложение доступно всем пользователям
- `ADMIN` — приложение доступно только администраторам портала

Другое значение приведет к ошибке `INVALID_ERROR_ROLE`
||
|#

Ограничения по этим параметрам применяет веб-версия мессенджера. Мобильное приложение запрашивает список встроек без фильтрации по `context`, `role` и `extranet`, поэтому проверяйте права и тип чата в самом обработчике, а не полагайтесь на параметры регистрации. Пользователям экстранета мобильное приложение список виджетов не показывает, даже при `extranet: 'Y'`.

Другие параметры точка не поддерживает. Имя иконки задать нельзя: у всех пунктов меню она одинаковая, а переданное значение `iconName` Битрикс24 не сохранит. Персональная привязка обработчика тоже не поддерживается — с идентификатором пользователя в `USER_ID` метод вернет ошибку `ERROR_PLACEMENT_USER_MODE`. Значение `0` дает обычную общую привязку.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "IMMOBILE_CONTEXT_MENU",
        "HANDLER": "https://your-domain.com/widgets/immobile-context-menu-handler.php",
        "TITLE": "Шаблоны ответов",
        "LANG_ALL": {
          "ru": {
            "TITLE": "Шаблоны ответов"
          },
          "en": {
            "TITLE": "Reply templates"
          }
        },
        "OPTIONS": {
          "context": "CHAT;LINES",
          "role": "USER",
          "extranet": "N"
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
          PLACEMENT: 'IMMOBILE_CONTEXT_MENU',
          HANDLER: 'https://your-domain.com/widgets/immobile-context-menu-handler.php',
          TITLE: 'Reply templates',
          LANG_ALL: {
            ru: {
              TITLE: 'Шаблоны ответов',
            },
            en: {
              TITLE: 'Reply templates',
            },
          },
          OPTIONS: {
            context: 'CHAT;LINES',
            role: 'USER',
            extranet: 'N',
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
      async function bindImmobileContextMenu() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'IMMOBILE_CONTEXT_MENU',
              HANDLER: 'https://your-domain.com/widgets/immobile-context-menu-handler.php',
              TITLE: 'Reply templates',
              LANG_ALL: {
                ru: {
                  TITLE: 'Шаблоны ответов',
                },
                en: {
                  TITLE: 'Reply templates',
                },
              },
              OPTIONS: {
                context: 'CHAT;LINES',
                role: 'USER',
                extranet: 'N',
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

      document.addEventListener('DOMContentLoaded', bindImmobileContextMenu)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'placement.bind',
                [
                    'PLACEMENT' => 'IMMOBILE_CONTEXT_MENU',
                    'HANDLER' => 'https://your-domain.com/widgets/immobile-context-menu-handler.php',
                    'TITLE' => 'Шаблоны ответов',
                    'LANG_ALL' => [
                        'ru' => [
                            'TITLE' => 'Шаблоны ответов',
                        ],
                        'en' => [
                            'TITLE' => 'Reply templates',
                        ],
                    ],
                    'OPTIONS' => [
                        'context' => 'CHAT;LINES',
                        'role' => 'USER',
                        'extranet' => 'N',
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
            PLACEMENT: 'IMMOBILE_CONTEXT_MENU',
            HANDLER: 'https://your-domain.com/widgets/immobile-context-menu-handler.php',
            TITLE: 'Шаблоны ответов',
            LANG_ALL: {
                ru: { TITLE: 'Шаблоны ответов' },
                en: { TITLE: 'Reply templates' }
            },
            OPTIONS: {
                context: 'CHAT;LINES',
                role: 'USER',
                extranet: 'N'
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
            'PLACEMENT' => 'IMMOBILE_CONTEXT_MENU',
            'HANDLER' => 'https://your-domain.com/widgets/immobile-context-menu-handler.php',
            'TITLE' => 'Шаблоны ответов',
            'LANG_ALL' => [
                'ru' => [
                    'TITLE' => 'Шаблоны ответов',
                ],
                'en' => [
                    'TITLE' => 'Reply templates',
                ],
            ],
            'OPTIONS' => [
                'context' => 'CHAT;LINES',
                'role' => 'USER',
                'extranet' => 'N',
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
    	"PLACEMENT": "IMMOBILE_CONTEXT_MENU",
    	"HANDLER":   "https://your-domain.com/widgets/immobile-context-menu-handler.php",
    	"TITLE":     "Шаблоны ответов",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "Шаблоны ответов",
    		},
    		"en": b24.Params{
    			"TITLE": "Reply templates",
    		},
    	},
    	"OPTIONS": b24.Params{
    		"context":  "CHAT;LINES",
    		"role":     "USER",
    		"extranet": "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("placement.bind: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его по форме ответа
    // метода placement.bind, см. раздел «Обработка ответа» на его странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "PLACEMENT": "IMMOBILE_CONTEXT_MENU",
        "HANDLER": "https://app.example/widgets/immobile-context-menu-handler.php",
        "TITLE": "Шаблоны ответов",
        "LANG_ALL": {
            "ru": {"TITLE": "Шаблоны ответов"},
            "en": {"TITLE": "Reply templates"}
        },
        "OPTIONS": {"context": "CHAT;LINES", "role": "USER", "extranet": "N"}
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Связь с другими объектами

**Чат.** Ключ `dialogId` указывает, из какого чата открыт виджет. Данные чата вернет метод [im.dialog.get](../chats/im-dialog-get.md), историю сообщений — [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md), отправить сообщение в тот же чат можно методом [im.message.add](../chats/messages/im-message-add.md).

**Пользователь.** Для личной переписки `dialogId` равен идентификатору собеседника, поэтому его данные вернет метод [user.get](../user/user-get.md).

## Типовые ошибки

#|
|| **Ошибка** | **Как решить** ||
|| Кнопки *Приложения* нет в чате | Проверьте, что виджет зарегистрирован и у сотрудника есть доступ к приложению: без доступных приложений кнопки может не быть. Обновите мобильное приложение: в старых версиях ряда кнопок над полем ввода нет вовсе. Если кнопки нет и в свежей версии, ее показ еще не включен для этого Битрикс24 — вывести виджет в этом случае нельзя ||
|| Меню открывается, но пункта приложения в нем нет | Завершите [установку приложения](../../settings/app-installation/installation-finish.md). Пока установка не завершена, виджет не выводится ||
|| Пункт ищут в веб-версии мессенджера | Точка работает только в мобильном приложении. Для веб-интерфейса есть свои точки: [IM_CONTEXT_MENU](./im/context-menu.md), [IM_SIDEBAR](./im/sidebar.md), [IM_TEXTAREA](./im/textarea.md) ||
|| Обработчик ждет ключ `URI` | На `URI` у этой точки не рассчитывайте. Чат определяйте по ключу `dialogId` ||
|| Доступ ограничивают параметрами `role` и `context` | Мобильное приложение их не применяет. Проверяйте права и тип чата в обработчике ||
|#

## Вебинар

Запись вебинара 2024 года о разработке решений для мобильного приложения Битрикс24.

<iframe width="720" height="405" src="https://rutube.ru/play/embed/102bb566090fb50fda60fe5b96b67b0e/" style="border: none;" allow="clipboard-write; autoplay" allowFullScreen></iframe>

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./im/index.md)
- [{#T}](./placement-bind.md)
- [{#T}](./placement-unbind.md)
- [{#T}](./bx24-widget-methods.md)
- [{#T}](../chats/im-dialog-get.md)
- [{#T}](../../settings/app-installation/installation-finish.md)
