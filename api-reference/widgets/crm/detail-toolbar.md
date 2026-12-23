# Пункт выпадающего меню верхней кнопки карточки элемента CRM_XXX_DETAIL_TOOLBAR, CRM_DYNAMIC_XXX_DETAIL_TOOLBAR

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement, crm`](../../scopes/permissions.md)

Виджет добавляет свой пункт в меню верхней кнопки карточки объекта CRM: [лида](../../crm/leads/index.md), [контакта](../../crm/contacts/index.md), [компании](../../crm/companies/index.md), [сделки](../../crm/deals/index.md), [коммерческого предложения](../../crm/quote/index.md), [нового счета](../../crm/universal/invoice.md) или [пользовательского типа объектов](../../crm/universal/index.md).

Код точки встраивания указывается в параметре `PLACEMENT` метода [placement.bind](../placement-bind.md).

{% note info "" %}

Виджет не отображается в интерфейсе, пока установка приложения не завершена. [Проверьте установку приложения](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Как работает точка

1. Приложение регистрирует обработчик методом [placement.bind](../placement-bind.md), передав в `PLACEMENT` код из [таблицы](#codes). Метод работает только от имени приложения, через вебхук точку не зарегистрировать. Зарегистрировать виджет может администратор или сотрудник с правом создавать приложения
2. В меню верхней кнопки карточки появляется пункт приложения
3. Пользователь нажимает пункт, и Битрикс24 открывает обработчик во фрейме. Контекст вызова описан в разделе [Что получает обработчик](#handler-data)
4. Обработчик использует идентификатор объекта из `PLACEMENT_OPTIONS` для получения данных через REST с токеном `AUTH_ID` текущего пользователя

## Когда использовать

Точка подходит для отдельного действия над открытым элементом. Например:

- передать данные сделки во внешнюю систему
- открыть форму согласования коммерческого предложения

Для постоянного просмотра связанных данных используйте [вкладку карточки](./detail-tab.md), для действия рядом с делами — [кнопку над таймлайном](./detail-activity.md). Для действий над списком в целом подойдет [пункт меню над списком](./list-toolbar.md).

## Куда встраивается виджет {#codes}

#|
|| **Код точки встраивания** | **Место** ||
|| `CRM_LEAD_DETAIL_TOOLBAR` | Пункт выпадающего меню верхней кнопки карточки [лида](../../crm/leads/index.md) ||
|| `CRM_DEAL_DETAIL_TOOLBAR` | Пункт выпадающего меню верхней кнопки карточки [сделки](../../crm/deals/index.md) ||
|| `CRM_CONTACT_DETAIL_TOOLBAR` | Пункт выпадающего меню верхней кнопки карточки [контакта](../../crm/contacts/index.md) ||
|| `CRM_COMPANY_DETAIL_TOOLBAR` | Пункт выпадающего меню верхней кнопки карточки [компании](../../crm/companies/index.md) ||
|| `CRM_QUOTE_DETAIL_TOOLBAR` | Пункт выпадающего меню верхней кнопки карточки [коммерческого предложения](../../crm/quote/index.md) ||
|| `CRM_SMART_INVOICE_DETAIL_TOOLBAR` | Пункт выпадающего меню верхней кнопки карточки [нового счета](../../crm/universal/invoice.md) ||
|| `CRM_DYNAMIC_XXX_DETAIL_TOOLBAR` | Пункт выпадающего меню верхней кнопки карточки пользовательского типа объектов CRM. Вместо XXX необходимо указывать числовой идентификатор конкретного [пользовательского типа объектов](../../crm/universal/index.md). Например, `CRM_DYNAMIC_183_DETAIL_TOOLBAR` ||
|#

### Где находится в интерфейсе

Откройте карточку объекта CRM и раскройте меню кнопки в правом верхнем углу карточки — той, что стоит слева от кнопки *Документ*. Пункт приложения выводится в этом меню рядом с пунктами баз знаний и Маркетплейса.

Для нового счета и элемента пользовательского типа сначала сохраните элемент: в карточке создания меню виджета не отображается.

![Пункт меню верхней кнопки карточки сделки](./_images/CRM_DEAL_DETAIL_TOOLBAR.png "Пункт меню верхней кнопки карточки сделки")

## Что получает обработчик {#handler-data}

Данные передаются POST-запросом: часть параметров — в query-строке адреса обработчика, остальные — в теле запроса {.b24-info}

Пример показан для точки `CRM_DEAL_DETAIL_TOOLBAR`. Для других точек меняется значение `PLACEMENT`; имя ключа с идентификатором зависит от типа объекта, как описано ниже.

```php

Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => ru
    [APP_SID] => cf9799131da897ead1b2579024a13be2
    [AUTH_ID] => 7c3a7166007e9c94001e30ba00000001f0f10716b4e9d02c8f735ae61d09b4f2
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 6b299966007e9c94001e30ba00000001f0f107a5c81f6b3d290e74fca83b5e10
    [SERVER_ENDPOINT] => https://oauth.bitrix24.tech/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => crm,placement
    [member_id] => d897063e1ce7c5eb9f04b9751eef5915
    [status] => L
    [PLACEMENT] => CRM_DEAL_DETAIL_TOOLBAR
    [PLACEMENT_OPTIONS] => {"ID":"8061","URI":"\/crm\/deal\/details\/8061\/?any=details%2F8061%2F"}
)

```

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

{% include notitle [описание стандартных данных](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

Значение `PLACEMENT_OPTIONS` передается как JSON-строка с идентификатором объекта.

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Параметр** | **Описание** ||
|| **ID*** или **ENTITY_ID***
[`string`](../../data-types.md) | Идентификатор объекта CRM, для которого был открыт виджет.

Для лида, сделки, контакта, компании, коммерческого предложения, нового счета или элемента пользовательского типа используйте [crm.item.get](../../crm/universal/crm-item-get.md), указав `entityTypeId` и `id`.

Имя ключа зависит от типа объекта: у лида, сделки, контакта и компании идентификатор приходит в ключе `ID`, у коммерческого предложения, нового счета и пользовательского типа объектов — в ключе `ENTITY_ID`.

Идентификатор типа объекта отдельным ключом не приходит. Для пользовательского типа объектов его можно взять из значения параметра `PLACEMENT`: например, у кода `CRM_DYNAMIC_183_DETAIL_TOOLBAR` идентификатор типа равен `183`

||
|#

## OPTIONS при регистрации через placement.bind

Параметры `OPTIONS` точка не поддерживает. Переданные значения не сохраняются: метод [placement.get](../placement-get.md) возвращает для такой регистрации пустой массив.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "CRM_DEAL_DETAIL_TOOLBAR",
        "HANDLER": "https://your-domain.com/widgets/crm-detail-toolbar-handler.php",
        "TITLE": "Мой пункт в карточке сделки",
        "LANG_ALL": {
          "ru": {
            "TITLE": "Мой пункт в карточке сделки"
          },
          "en": {
            "TITLE": "My deal card item"
          }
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
          PLACEMENT: 'CRM_DEAL_DETAIL_TOOLBAR',
          HANDLER: 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
          TITLE: 'Мой пункт в карточке сделки',
          LANG_ALL: {
            ru: {
              TITLE: 'Мой пункт в карточке сделки',
            },
            en: {
              TITLE: 'My deal card item',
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
      async function bindCrmDealDetailToolbar() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'CRM_DEAL_DETAIL_TOOLBAR',
              HANDLER: 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
              TITLE: 'Мой пункт в карточке сделки',
              LANG_ALL: {
                ru: {
                  TITLE: 'Мой пункт в карточке сделки',
                },
                en: {
                  TITLE: 'My deal card item',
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
          console.info('Placement bound successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bindCrmDealDetailToolbar)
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
                    'PLACEMENT' => 'CRM_DEAL_DETAIL_TOOLBAR',
                    'HANDLER' => 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
                    'TITLE' => 'Мой пункт в карточке сделки',
                    'LANG_ALL' => [
                        'ru' => [
                            'TITLE' => 'Мой пункт в карточке сделки',
                        ],
                        'en' => [
                            'TITLE' => 'My deal card item',
                        ],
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
            PLACEMENT: 'CRM_DEAL_DETAIL_TOOLBAR',
            HANDLER: 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
            TITLE: 'Мой пункт в карточке сделки',
            LANG_ALL: {
                ru: { TITLE: 'Мой пункт в карточке сделки' },
                en: { TITLE: 'My deal card item' }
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
            'PLACEMENT' => 'CRM_DEAL_DETAIL_TOOLBAR',
            'HANDLER' => 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
            'TITLE' => 'Мой пункт в карточке сделки',
            'LANG_ALL' => [
                'ru' => [
                    'TITLE' => 'Мой пункт в карточке сделки',
                ],
                'en' => [
                    'TITLE' => 'My deal card item',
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
    res, err := client.Core().Call(ctx, "placement.bind", b24.Params{
    	"PLACEMENT": "CRM_DEAL_DETAIL_TOOLBAR",
    	"HANDLER":   "https://your-domain.com/widgets/crm-detail-toolbar-handler.php",
    	"TITLE":     "Мой пункт в карточке сделки",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "Мой пункт в карточке сделки",
    		},
    		"en": b24.Params{
    			"TITLE": "My deal card item",
    		},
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
        "PLACEMENT": "CRM_DEAL_DETAIL_TOOLBAR",
        "HANDLER": "https://app.example/widgets/crm-detail-toolbar-handler.php",
        "TITLE": "Мой пункт в карточке сделки",
        "LANG_ALL": {
            "ru": {"TITLE": "Мой пункт в карточке сделки"},
            "en": {"TITLE": "My deal card item"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Типовые ошибки

#|
|| **Ошибка** | **Как решить** ||
|| `placement.bind` возвращает `WRONG_AUTH_TYPE` с описанием `Application context required` | Регистрируйте точку от имени приложения. Вебхуком точку не привязать ||
|| `placement.bind` возвращает `ERROR_PLACEMENT_NOT_FOUND` | Код собран для типа объекта, который эта точка не поддерживает, или приложению не выдан скоуп `crm`. Сверьте код с таблицей в начале страницы ||
|#

Другие коды ошибок регистрации перечислены в разделе «Возможные коды ошибок» страницы [placement.bind](../placement-bind.md).

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./detail-tab.md)
- [{#T}](./list-toolbar.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../bx24-widget-methods.md)
