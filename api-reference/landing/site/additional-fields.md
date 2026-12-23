# Дополнительные поля сайта

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Дополнительные поля сайта передаются в объекте `ADDITIONAL_FIELDS` при вызове методов [landing.site.add](./landing-site-add.md) и [landing.site.update](./landing-site-update.md).

Заполненные значения можно получить через метод [landing.site.getadditionalfields](./landing-site-get-additional-fields.md).

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может получить поля: пользователь с правом «просмотр» сайтов. Для изменения полей нужно право «изменение настроек» сайта

{% note info "" %}

Для записи используйте коды полей в объекте `ADDITIONAL_FIELDS`, например:

```json
{
    "ADDITIONAL_FIELDS": {
        "THEME_CODE": "1construction",
        "BACKGROUND_USE": "Y",
        "BACKGROUND_COLOR": "#f4f7fb"
    }
}
```

{% endnote %}

## Что нужно знать

- код поля состоит из кода группы настроек и кода параметра через `_`, например `THEME_CODE`, `BACKGROUND_COLOR`
- все значения передаются строками, кроме полей с типом `integer` и массивов, указанных в таблицах
- для полей-флагов используются значения `Y` и `N`
- по умолчанию поля вне [настроек магазина](#settings) не заданы и не сохраняются, пока их не передали, и метод `landing.site.getadditionalfields` их не возвращает. «По умолчанию» в описании такого поля — это значение, которое сайт использует, пока поле не задано
- флаги `*_USE` и `UP_SHOW` без значения работают как `N`. Исключения:
  - `SPEED_USE_LAZY`, `SPEED_USE_WEBPACK` и `COPYRIGHT_SHOW` без значения работают как `Y`, отключить их можно только значением `N`
  - `B24BUTTON_USE` без значения: виджет подключается, если заполнено поле `B24BUTTON_CODE`
- набор полей зависит от типа сайта, тарифа и установленных модулей. В специальных [скоупах](../types.md) часть групп недоступна, и поля этих групп методы молча пропускают:
  - `KNOWLEDGE` и `GROUP` — `B24BUTTON_*`, `COOKIES_*`, `COPYRIGHT_*`, `CSSBLOCK_*`, `FAVICON_*`, `GACOUNTER_*`, `GTM_*`, `HEADBLOCK_*`, `METAGOOGLEVERIFICATION_*`, `METAMAIN_*`, `METAROBOTS_*`, `METAYANDEXVERIFICATION_*`, `PIXELFB_*`, `PIXELVK_*`, `ROBOTS_*`, `SETTINGS_*`, `SPEED_*`, `YACOUNTER_*`
  - `VIBE` — те же группы, а также `THEMEFONTS_*`, `TRANSITION_*` и `UP_*`
- метод `landing.site.update` меняет только переданные в `ADDITIONAL_FIELDS` коды, остальные дополнительные поля сохраняются
- значения полей не проверяются. Неизвестный код поля методы `landing.site.add` и `landing.site.update` молча пропускают, а недопустимое значение перечислимого поля сохраняют как есть и не возвращают ошибку. Сайт с таким значением может работать не так, как ожидается, поэтому после записи проверьте поля методом `landing.site.getadditionalfields`
- поля SEO и мета-тегов `METAMAIN_*`, `METAOG_*`, `METAROBOTS_INDEX` описаны в статье [Дополнительные поля страницы](../page/additional-fields.md)
- поля с файлами `BACKGROUND_PICTURE` и `FAVICON_PICTURE` при записи принимают идентификатор файла. При чтении методом `landing.site.getadditionalfields` из приложения возвращается URL файла, при вызове через вебхук — идентификатор файла
- в полях с HTML-кодом, например `HEADBLOCK_CODE` и `METAGOOGLEVERIFICATION_META`, при вызове через вебхук фильтр безопасности портала может изменить теги: `<script>` сохраняется как `<sc ript>`, `<meta` — как `<met a`. Такой код не работает на сайте, поэтому после записи проверьте значение методом `landing.site.getadditionalfields`

## Пример записи и чтения полей

Запрос меняет шрифт основного текста и включает кнопку возврата вверх у сайта с идентификатором `333` методом [landing.site.update](./landing-site-update.md). Остальные дополнительные поля сайта не меняются.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "id": 333,
        "fields": {
          "ADDITIONAL_FIELDS": {
            "THEMEFONTS_CODE": "Roboto",
            "UP_SHOW": "Y"
          }
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "id": 333,
        "fields": {
          "ADDITIONAL_FIELDS": {
            "THEMEFONTS_CODE": "Roboto",
            "UP_SHOW": "Y"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/landing.site.update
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
        method: 'landing.site.update',
        params: {
          id: 333,
          fields: {
            ADDITIONAL_FIELDS: {
              THEMEFONTS_CODE: 'Roboto',
              UP_SHOW: 'Y',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        // Values are not validated: read the fields back with landing.site.getadditionalfields
        console.info('Site updated:', response.getData()!.result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.update(
            bitrix_id=333,
            fields={
                "ADDITIONAL_FIELDS": {
                    "THEMEFONTS_CODE": "Roboto",
                    "UP_SHOW": "Y",
                },
            },
        ).response
        print(bitrix_response.result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'landing.site.update',
                [
                    'id' => 333,
                    'fields' => [
                        'ADDITIONAL_FIELDS' => [
                            'THEMEFONTS_CODE' => 'Roboto',
                            'UP_SHOW' => 'Y',
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating site: ' . $e->getMessage();
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 333,
        "fields": {
            "ADDITIONAL_FIELDS": {"THEMEFONTS_CODE": "Roboto", "UP_SHOW": "Y"}
        }
    });
    let result: Value = client.call_json("landing.site.update", &params).await?;
    ```

{% endlist %}

Метод вернет `"result": true`. Ответ метода [landing.site.getadditionalfields](./landing-site-get-additional-fields.md) для этого сайта после записи — в нем заполненные поля сайта и поля `SETTINGS_*` со значениями по умолчанию:

```json
{
    "result": {
        "BACKGROUND_USE": "Y",
        "BACKGROUND_COLOR": "#f4f7fb",
        "SETTINGS_HIDE_NOT_AVAILABLE": "L",
        "SETTINGS_HIDE_NOT_AVAILABLE_OFFERS": "N",
        "SETTINGS_PRODUCT_SUBSCRIPTION": "Y",
        "SETTINGS_USE_PRODUCT_QUANTITY": "Y",
        "SETTINGS_DISPLAY_COMPARE": "Y",
        "SETTINGS_PRICE_CODE": ["BASE"],
        "SETTINGS_USE_PRICE_COUNT": "N",
        "SETTINGS_SHOW_PRICE_COUNT": 1,
        "SETTINGS_CURRENCY_ID": "RUB",
        "SETTINGS_PRICE_VAT_INCLUDE": "Y",
        "SETTINGS_SHOW_OLD_PRICE": "Y",
        "SETTINGS_SHOW_DISCOUNT_PERCENT": "Y",
        "SETTINGS_USE_ENHANCED_ECOMMERCE": "Y",
        "SETTINGS_DATA_LAYER_NAME": "dataLayer",
        "SETTINGS_BRAND_PROPERTY": "BRAND_REF",
        "SETTINGS_CART_POSITION": "BL",
        "THEME_CODE": "1construction",
        "THEMEFONTS_CODE": "Roboto",
        "UP_SHOW": "Y"
    },
    "time": {
        "start": 1796928471,
        "finish": 1796928471.119262,
        "duration": 0.1192619800567627,
        "processing": 0,
        "date_start": "2026-12-10T21:47:51+03:00",
        "date_finish": "2026-12-10T21:47:51+03:00",
        "operating_reset_at": 1796929020,
        "operating": 0
    }
}
```

Если сайта с таким `id` нет, у пользователя нет права «изменение настроек» сайта или сайт не относится к переданному `scope`, метод `landing.site.update` не сохранит поля и вернет HTTP-статус 400:

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Доступ на изменение сайта запрещен."
}
```

Остальные ошибки записи приведены на странице метода [landing.site.update](./landing-site-update.md).

## Тема и шрифты

#|
|| **Поле**
`тип` | **Описание** ||
|| **THEME_CODE**
[`string`](../../data-types.md) | Код цветовой темы сайта, например `1construction`. Доступные значения перечислены в статье [Цветовые темы страницы](../page/color-themes.md) ||
|| **THEME_USE**
[`string`](../../data-types.md) | Флаг собственной цветовой палитры: `Y` или `N`. На уровне сайта тема применяется независимо от флага: если заполнено `THEME_COLOR`, используется этот цвет, иначе цвет темы `THEME_CODE`. Флаг учитывается только в [дополнительных полях страницы](../page/additional-fields.md) ||
|| **THEME_COLOR**
[`string`](../../data-types.md) | Пользовательский цвет темы в формате HEX, например `#34bcf2` ||
|| **THEMEFONTS_USE**
[`string`](../../data-types.md) | Флаг собственных настроек шрифтов: `Y` или `N`. На уровне сайта поля `THEMEFONTS_*` применяются независимо от флага, на уровне страницы — только при `Y` ||
|| **THEMEFONTS_CODE**
[`string`](../../data-types.md) | Название шрифта основного текста, например `Open Sans`, `Roboto`, `Roboto Slab`, `Montserrat`, `PT Sans`. По умолчанию `Open Sans` ||
|| **THEMEFONTS_CODE_H**
[`string`](../../data-types.md) | Название шрифта заголовков в том же формате, что `THEMEFONTS_CODE`. По умолчанию `Open Sans` ||
|| **THEMEFONTS_SIZE**
[`string`](../../data-types.md) | Базовый размер текста: `0.92857` — мелкий, `1` — средний, `1.14286` — крупный. По умолчанию `1` ||
|| **THEMEFONTS_COLOR**
[`string`](../../data-types.md) | Цвет основного текста в формате HEX, например `#000000` ||
|| **THEMEFONTS_COLOR_H**
[`string`](../../data-types.md) | Цвет заголовков в формате HEX, например `#000000` ||
|| **THEMEFONTS_LINE_HEIGHT**
[`string`](../../data-types.md) | Межстрочный интервал: `0.7`, `0.8`, `0.9`, `1`, `1.1`, `1.2`, `1.3`, `1.4`, `1.5`, `1.6`, `1.7`, `1.8`, `2`. По умолчанию `1.6` ||
|| **THEMEFONTS_FONT_WEIGHT**
[`string`](../../data-types.md) | Насыщенность основного текста: от `100` до `900` с шагом `100`. По умолчанию `400` ||
|| **THEMEFONTS_FONT_WEIGHT_H**
[`string`](../../data-types.md) | Насыщенность заголовков: от `100` до `900` с шагом `100`. По умолчанию `400` ||
|#

## Виджет Битрикс24

#|
|| **Поле**
`тип` | **Описание** ||
|| **B24BUTTON_USE**
[`string`](../../data-types.md) | Включить виджет Битрикс24: `Y` или `N` ||
|| **B24BUTTON_CODE**
[`string`](../../data-types.md) | URL скрипта виджета Битрикс24, например `https://cdn-ru.bitrix24.ru/b123456/crm/site_button/loader_3_abcdef.js`. Его можно получить в настройках виджета в CRM. Значение `N` — виджет не выбран ||
|| **B24BUTTON_COLOR**
[`string`](../../data-types.md) | Источник цвета виджета: `site` — цвет темы сайта, `button` — цвет из настроек виджета, `custom` — цвет из `B24BUTTON_COLOR_VALUE`. Без значения работает как `site` ||
|| **B24BUTTON_COLOR_VALUE**
[`string`](../../data-types.md) | Пользовательский цвет виджета в формате HEX. Используется, если `B24BUTTON_COLOR = custom`. По умолчанию `#03c1fe` ||
|#

## Кнопка возврата вверх

#|
|| **Поле**
`тип` | **Описание** ||
|| **UP_SHOW**
[`string`](../../data-types.md) | Показывать кнопку возврата вверх: `Y` или `N` ||
|#

## Фон сайта

#|
|| **Поле**
`тип` | **Описание** ||
|| **BACKGROUND_USE**
[`string`](../../data-types.md) | Включить настройки фона сайта: `Y` или `N` ||
|| **BACKGROUND_PICTURE**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Фоновое изображение сайта. При записи передается идентификатор файла. При чтении из приложения возвращается URL файла, при вызове через вебхук — идентификатор файла, например `"27849"` ||
|| **BACKGROUND_POSITION**
[`string`](../../data-types.md) | Режим вывода фонового изображения: `center` — на весь экран, `repeat` — мозаика, `center_repeat_y` — по ширине, `no_repeat` — без повторов. Без значения работает как `center_repeat_y` ||
|| **BACKGROUND_COLOR**
[`string`](../../data-types.md) | Цвет фона сайта в формате HEX, например `#ffffff` ||
|#

## Аналитика

Поля аналитики доступны не на всех тарифах. Если на вашем тарифе недоступны интеграции аналитики, включение этих полей не подключит счетчики.

#|
|| **Поле**
`тип` | **Описание** ||
|| **YACOUNTER_USE**
[`string`](../../data-types.md) | Включить Яндекс Метрику: `Y` или `N` ||
|| **YACOUNTER_COUNTER**
[`string`](../../data-types.md) | Идентификатор счетчика Яндекс Метрики ||
|| **GACOUNTER_USE**
[`string`](../../data-types.md) | Включить Google Analytics: `Y` или `N` ||
|| **GACOUNTER_COUNTER**
[`string`](../../data-types.md) | Идентификатор счетчика старого формата `UA-...`. Для актуального счетчика GA4 используйте поле `GACOUNTER_COUNTER_GA4` ||
|| **GACOUNTER_COUNTER_GA4**
[`string`](../../data-types.md) | Идентификатор счетчика Google Analytics 4 в формате `G-...` ||
|| **GACOUNTER_SEND_CLICK**
[`string`](../../data-types.md) | Отправлять события по кликам: `Y` или `N` ||
|| **GACOUNTER_CLICK_TYPE**
[`string`](../../data-types.md) | Какие данные передавать в событии клика: `href` — адрес ссылки, `text` — текст ссылки. Без значения работает как `text` ||
|| **GACOUNTER_SEND_SHOW**
[`string`](../../data-types.md) | Отправлять события показа блоков: `Y` или `N` ||
|| **GTM_USE**
[`string`](../../data-types.md) | Включить Google Tag Manager: `Y` или `N` ||
|| **GTM_COUNTER**
[`string`](../../data-types.md) | Идентификатор контейнера Google Tag Manager ||
|| **PIXELFB_USE**
[`string`](../../data-types.md) | Включить пиксель Facebook: `Y` или `N` ||
|| **PIXELFB_COUNTER**
[`string`](../../data-types.md) | Идентификатор пикселя Facebook ||
|| **PIXELVK_USE**
[`string`](../../data-types.md) | Включить пиксель VK: `Y` или `N` ||
|| **PIXELVK_COUNTER**
[`string`](../../data-types.md) | Идентификатор пикселя VK, например `VK-AAAA-123456-BBBBB` ||
|#

## Карты

#|
|| **Поле**
`тип` | **Описание** ||
|| **GMAP_USE**
[`string`](../../data-types.md) | Включить Google Maps API: `Y` или `N` ||
|| **GMAP_CODE**
[`string`](../../data-types.md) | API-ключ Google Maps. Карты подключаются только если `GMAP_USE = Y` и это поле заполнено ||
|| **YMAP_USE**
[`string`](../../data-types.md) | Включить API Яндекс Карт: `Y` или `N` ||
|| **YMAP_CODE**
[`string`](../../data-types.md) | API-ключ Яндекс Карт. Карты подключаются только если `YMAP_USE = Y` и это поле заполнено ||
|#

## Представление сайта

#|
|| **Поле**
`тип` | **Описание** ||
|| **VIEW_USE**
[`string`](../../data-types.md) | Включить индивидуальное представление страниц сайта: `Y` или `N` ||
|| **VIEW_TYPE**
[`string`](../../data-types.md) | Тип представления: `no` — без отступов, `ltr` — отступ вверху и по бокам, `all` — отступы со всех сторон, `mobile` — для мобильных устройств, `adaptive` — адаптивный контейнер. Применяется, если `VIEW_USE = Y`. Без значения работает как `no` ||
|#

## Подтверждение прав на сайт

Поля задают мета-тег, которым сервисы для веб-мастеров подтверждают права на сайт. Мета-тег выводится на сайте, только если значение совпадает с форматом из описания поля.

#|
|| **Поле**
`тип` | **Описание** ||
|| **METAGOOGLEVERIFICATION_USE**
[`string`](../../data-types.md) | Подключить мета-тег Google Search Console: `Y` или `N` ||
|| **METAGOOGLEVERIFICATION_META**
[`string`](../../data-types.md) | Мета-тег Google Search Console в формате `<meta name="google-site-verification" content="код" />`. Код может содержать латинские буквы, цифры, `_` и `-` ||
|| **METAYANDEXVERIFICATION_USE**
[`string`](../../data-types.md) | Подключить мета-тег Яндекс Вебмастера: `Y` или `N` ||
|| **METAYANDEXVERIFICATION_META**
[`string`](../../data-types.md) | Мета-тег Яндекс Вебмастера в формате `<meta name="yandex-verification" content="код" />`. Код может содержать латинские буквы, цифры, `_` и `-` ||
|#

## Robots.txt

#|
|| **Поле**
`тип` | **Описание** ||
|| **ROBOTS_USE**
[`string`](../../data-types.md) | Включить пользовательский `robots.txt`: `Y` или `N` ||
|| **ROBOTS_CONTENT**
[`string`](../../data-types.md) | Содержимое пользовательского `robots.txt` ||
|#

## Пользовательский код

Поля `HEADBLOCK_*` доступны не на всех тарифах.

#|
|| **Поле**
`тип` | **Описание** ||
|| **HEADBLOCK_USE**
[`string`](../../data-types.md) | Включить пользовательский HTML или JavaScript в `head`: `Y` или `N` ||
|| **HEADBLOCK_CODE**
[`string`](../../data-types.md) | Произвольный HTML или JavaScript, который добавляется в `head` сайта ||
|| **CSSBLOCK_USE**
[`string`](../../data-types.md) | Включить пользовательский CSS: `Y` или `N` ||
|| **CSSBLOCK_CODE**
[`string`](../../data-types.md) | Произвольный CSS-код сайта ||
|| **CSSBLOCK_FILE**
[`string`](../../data-types.md) | URL внешнего CSS-файла, например `https://example.com/styles.css`. Файл подключается на страницах сайта тегом `<link rel="stylesheet">` ||
|#

## Иконка и переход между страницами

#|
|| **Поле**
`тип` | **Описание** ||
|| **FAVICON_PICTURE**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Значок сайта во вкладке браузера. При записи передайте идентификатор файла. При чтении из приложения возвращается URL файла, при вызове через вебхук — идентификатор файла ||
|| **TRANSITION_COLOR**
[`string`](../../data-types.md) | Цвет фона для анимации перехода между страницами сайта в формате HEX, например `#ffffff` ||
|#

## Cookies и подпись Битрикс24

#|
|| **Поле**
`тип` | **Описание** ||
|| **COOKIES_USE**
[`string`](../../data-types.md) | Показывать баннер cookies: `Y` или `N` ||
|| **COOKIES_AGREEMENT_ID**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Идентификатор соглашения, текст которого показывает баннер cookies. Список соглашений возвращает метод [userconsent.agreement.list](../../user-consent/user-consent-agreement-list.md) ||
|| **COOKIES_COLOR_BG**
[`string`](../../data-types.md) | Цвет фона баннера cookies в формате HEX. По умолчанию `#03c1fe` ||
|| **COOKIES_COLOR_TEXT**
[`string`](../../data-types.md) | Цвет текста баннера cookies в формате HEX. По умолчанию `#fff` ||
|| **COOKIES_POSITION**
[`string`](../../data-types.md) | Положение баннера cookies: `bottom_left` — слева внизу, `bottom_right` — справа внизу. По умолчанию `bottom_left` ||
|| **COOKIES_MODE**
[`string`](../../data-types.md) | Режим баннера cookies: `A` — нужно согласие посетителя, `I` — только сообщение о сборе cookies. По умолчанию `A` ||
|| **COPYRIGHT_SHOW**
[`string`](../../data-types.md) | Показывать подпись «Заряжено Битрикс24»: `Y` или `N`. Отключить подпись можно не на всех тарифах ||
|| **COPYRIGHT_CODE**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Служебный номер варианта текста подписи от `1` до `32`. Битрикс24 выбирает его случайно и сохраняет сам, передавать поле не нужно ||
|#

## Скорость загрузки

#|
|| **Поле**
`тип` | **Описание** ||
|| **SPEED_USE_LAZY**
[`string`](../../data-types.md) | Откладывать загрузку изображений: `Y` или `N` ||
|| **SPEED_USE_WEBPACK**
[`string`](../../data-types.md) | Оптимизировать время загрузки страниц за счет сборки ресурсов: `Y` или `N` ||
|| **SPEED_ASSETS**
[`string`](../../data-types.md) | Служебное поле со списком ресурсов для оптимизации. Передавать его не нужно ||
|#

## Настройки магазина {#settings}

Поля `SETTINGS_*` задают параметры витрины и корзины магазина. Метод `landing.site.getadditionalfields` возвращает большинство из них со значениями по умолчанию для сайта любого типа, даже если поля не заполняли. Поля с пустым значением по умолчанию, например `SETTINGS_SECTION_ID`, в ответ не попадают.

#|
|| **Поле**
`тип` | **Описание** ||
|| **SETTINGS_SECTION_ID**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Идентификатор раздела каталога, товары которого выводятся на витрине. По умолчанию пустая строка ||
|| **SETTINGS_HIDE_NOT_AVAILABLE**
[`string`](../../data-types.md) | Как показывать товары, которых нет в наличии: `Y` — не показывать, `L` — показывать в конце списка, `N` — показывать вместе с остальными. По умолчанию `L` ||
|| **SETTINGS_HIDE_NOT_AVAILABLE_OFFERS**
[`string`](../../data-types.md) | Скрывать торговые предложения, которых нет в наличии: `Y` или `N`. По умолчанию `N` ||
|| **SETTINGS_PRODUCT_SUBSCRIPTION**
[`string`](../../data-types.md) | Разрешить подписку на поступление товара: `Y` или `N`. По умолчанию `Y` ||
|| **SETTINGS_USE_PRODUCT_QUANTITY**
[`string`](../../data-types.md) | Показывать выбор количества товара: `Y` или `N`. По умолчанию `Y` ||
|| **SETTINGS_ADD_TO_BASKET_ACTION**
[`string`](../../data-types.md) | Действие кнопки добавления в корзину. Поддерживается одно значение `AUTO` — действие по умолчанию ||
|| **SETTINGS_DISPLAY_COMPARE**
[`string`](../../data-types.md) | Показывать сравнение товаров: `Y` или `N`. По умолчанию `Y` ||
|| **SETTINGS_PRICE_CODE**
[`string[]`](../../data-types.md) | Коды типов цен, которые выводятся на витрине. По умолчанию `["BASE"]` ||
|| **SETTINGS_CURRENCY_ID**
[`string`](../../data-types.md) | Код валюты витрины, например `RUB`. По умолчанию базовая валюта Битрикс24 ||
|| **SETTINGS_PRICE_VAT_INCLUDE**
[`string`](../../data-types.md) | Включать НДС в цену: `Y` или `N`. По умолчанию `Y` ||
|| **SETTINGS_SHOW_OLD_PRICE**
[`string`](../../data-types.md) | Показывать старую цену: `Y` или `N`. По умолчанию `Y` ||
|| **SETTINGS_SHOW_DISCOUNT_PERCENT**
[`string`](../../data-types.md) | Показывать процент скидки: `Y` или `N`. По умолчанию `Y` ||
|| **SETTINGS_USE_PRICE_COUNT**
[`string`](../../data-types.md) | Использовать цены с диапазонами количества: `Y` или `N`. По умолчанию `N` ||
|| **SETTINGS_SHOW_PRICE_COUNT**
[`integer`](../../data-types.md) | Количество товара, для которого выводится цена. По умолчанию `1` ||
|| **SETTINGS_USE_ENHANCED_ECOMMERCE**
[`string`](../../data-types.md) | Отправлять данные электронной торговли в `dataLayer`: `Y` или `N`. По умолчанию `Y` ||
|| **SETTINGS_DATA_LAYER_NAME**
[`string`](../../data-types.md) | Имя контейнера данных электронной торговли. По умолчанию `dataLayer` ||
|| **SETTINGS_BRAND_PROPERTY**
[`string`](../../data-types.md) | Код свойства товара с брендом. По умолчанию `BRAND_REF` ||
|| **SETTINGS_CART_POSITION**
[`string`](../../data-types.md) | Положение кнопки корзины на странице: `TL` — слева вверху, `TC` — вверху по центру, `TR` — справа вверху, `CL` — слева по центру, `CR` — справа по центру, `BL` — слева внизу, `BC` — внизу по центру, `BR` — справа внизу. По умолчанию `BL` ||
|| **SETTINGS_AGREEMENT_USE**
[`string`](../../data-types.md) | Запрашивать согласие покупателя при оформлении заказа: `Y` или `N`. Без значения работает как `Y`, если задано соглашение в `SETTINGS_AGREEMENT_ID` или `SETTINGS_AGREEMENTS`, иначе как `N`. При `N` соглашения сбрасываются ||
|| **SETTINGS_AGREEMENTS**
[`object[]`](../../data-types.md) | Список соглашений, которые показываются при оформлении заказа, например `[{"ID": 30, "CHECKED": "Y", "REQUIRED": "N"}]`. Элементы с пустым или повторяющимся `ID` не сохраняются [(подробное описание)](#agreements) ||
|| **SETTINGS_AGREEMENT_ID**
[`integer`](../../data-types.md) | Идентификатор соглашения для оформления заказа. По умолчанию `0`. Чтобы задать несколько соглашений, используйте `SETTINGS_AGREEMENTS` ||
|#

### Объект соглашения {#agreements}

#|
|| **Поле**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../data-types.md) | Идентификатор соглашения. Список соглашений возвращает метод [userconsent.agreement.list](../../user-consent/user-consent-agreement-list.md) ||
|| **CHECKED**
[`string`](../../data-types.md) | Отмечен ли чекбокс согласия по умолчанию: `Y` или `N`. Любое значение, кроме `Y`, сохраняется как `N` ||
|| **REQUIRED**
[`string`](../../data-types.md) | Обязательно ли согласие для оформления заказа: `Y` или `N`. Любое значение, кроме `Y`, сохраняется как `N` ||
|#

## Продолжите изучение

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-additional-fields.md)
- [{#T}](./base-fields.md)
- [{#T}](../page/additional-fields.md)
- [{#T}](../page/color-themes.md)
