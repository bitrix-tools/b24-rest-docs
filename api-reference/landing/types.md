# Работа с типами сайтов и скоупами

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Тип сайта определяет, для чего он нужен и как с ним работает Битрикс24. От этого зависит, как создается сайт, какие страницы, блоки и настройки для него доступны и какие методы `landing` можно использовать. Например, для базы знаний и интернет-магазина доступны разные возможности.

{% note info "" %}

Параметр `scope` в методах лендингов не связан с REST-скоупом `landing`, который вы выдаете приложению или вебхуку

{% endnote %}

## Типы сайтов

#|
|| **Тип** | **Что это** | **Значение `scope` в запросе** | **Публичный путь** ||
|| `PAGE` | Сайт или лендинг | Не передавать | Зависит от домена и настроек сайта ||
|| `STORE` | Интернет-магазин | Не передавать | Зависит от домена и настроек сайта ||
|| `SMN` | Сайт раздела Сайты24 в 1С-Битрикс: Управление сайтом | Не передавать | Зависит от домена и настроек сайта ||
|| `VIBE` | Главная страница Битрикс24, вайб. Прежнее значение — `MAINPAGE` | Не передавать, `VIBE` или `MAINPAGE`. С `VIBE` или `MAINPAGE` методы работают только с этим типом | `/vibe/` ||
|| `KNOWLEDGE` | База знаний | `KNOWLEDGE` | `/knowledge/` ||
|| `GROUP` | База знаний группы. Тип доступен только на порталах, где поддерживаются базы знаний групп | `GROUP` | `/knowledge/group/` ||
|#

## Как работает scope

Без параметра `scope` методы работают в стандартном режиме с типами `PAGE`, `STORE`, `SMN` и `VIBE`. Если передать `scope`, методы переключаются на соответствующий тип сайтов. Например, при `scope = "KNOWLEDGE"` списки сайтов, страницы, права и доступные блоки работают только для баз знаний.

Параметр `scope` передают на верхнем уровне запроса. В методе [landing.site.fullExport](./site/landing-site-full-export.md) его можно передать и внутри `params`, как `params.scope`.

Для существующего сайта `scope` должен совпадать с его текущим типом. Если сайт не относится к переданному `scope`, методы изменения возвращают ошибку `ACCESS_DENIED`, а методы получения данных не находят сайт.

## Какие методы принимают scope

Верхнеуровневый параметр `scope` принимают все методы `landing.*`: перед вызовом метода Битрикс24 переключает внутренний скоуп по этому параметру. Без `scope` метод работает в стандартном режиме, даже если предыдущая команда в [batch](../../settings/how-to-call-rest-api/batch.md) передавала `scope`.

Результат зависит от `scope` в группах методов, которые работают с сайтами, страницами, блоками и правами:

#|
|| **Группа методов** | **Что ограничивает scope** ||
|| [landing.site.*](./site/index.md) | Сайты, папки, публикация, права и экспорт сайтов выбранного типа ||
|| [landing.landing.*](./page/methods/index.md) | Страницы сайтов выбранного типа и блоки на них ||
|| [landing.block.*](./block/methods/index.md) | Блоки страниц и набор блоков в репозитории ||
|| [landing.syspage.*](./page/special-pages/index.md) | Служебные страницы сайтов выбранного типа ||
|| [landing.repo.*](./user-blocks/index.md) | Пользовательские блоки, доступные в выбранном типе сайтов ||
|| [landing.role.*](./rights/role-model/index.md) | Роли и права раздела выбранного типа ||
|#

## Что меняется в специальных скоупах

Специальные скоупы меняют не только выборку сайтов и страниц, но и набор доступных блоков и [дополнительных полей сайта](./site/additional-fields.md). Поля недоступных групп методы молча пропускают при записи и не возвращают при чтении.

#|
|| **Скоуп** | **Что меняется** | **Недоступные группы полей `ADDITIONAL_FIELDS`** ||
|| `KNOWLEDGE` | Методы работают только с базами знаний | `B24BUTTON_*` — виджет Битрикс24, `COOKIES_*` — баннер cookies, `COPYRIGHT_*` — подпись Битрикс24, `CSSBLOCK_*` и `HEADBLOCK_*` — пользовательский код, `FAVICON_*`, `GACOUNTER_*`, `GTM_*`, `YACOUNTER_*`, `PIXELFB_*`, `PIXELVK_*` — аналитика и пиксели, `METAMAIN_*`, `METAROBOTS_*`, `METAGOOGLEVERIFICATION_*`, `METAYANDEXVERIFICATION_*`, `ROBOTS_*` — SEO, `SETTINGS_*` — настройки магазина, `SPEED_*` — оптимизация ||
|| `GROUP` | Методы работают только с базами знаний групп | Те же группы, что у `KNOWLEDGE` ||
|| `VIBE` | Методы работают только с главной страницей и вайбом | Все группы, недоступные в `KNOWLEDGE`, а также `THEMEFONTS_*` — шрифты, `TRANSITION_*` — анимация перехода между страницами, `UP_*` — кнопка возврата вверх ||
|#

## Что важно знать

- При создании сайта `fields.TYPE` должен быть доступен в текущем `scope`, иначе метод [landing.site.add](./site/landing-site-add.md) вернет ошибку `ACCESS_DENIED`. Для баз знаний значение `scope` должно совпадать с `fields.TYPE`. Например, запрос с `"scope": "KNOWLEDGE"` и `"TYPE": "PAGE"` вернет HTTP-статус 400 и ответ:

  ```json
  {
      "error": "ACCESS_DENIED",
      "error_description": "Доступ на создание сайта запрещен."
  }
  ```

- Метод [landing.site.update](./site/landing-site-update.md) новый `fields.TYPE` с `scope` не сверяет: тип можно сменить, например, с `PAGE` на `KNOWLEDGE`, и после этого сайт доступен только с `scope` равным `KNOWLEDGE`
- Значение `MAINPAGE` принимает только параметр `scope`. В `fields.TYPE` оно не работает: [landing.site.add](./site/landing-site-add.md) вернет ошибку `ACCESS_DENIED`, [landing.site.update](./site/landing-site-update.md) — ошибку `BX_INVALID_VALUE`. Для главной страницы передавайте в `fields.TYPE` значение `VIBE`
- В фильтре по типу точное значение работает, только если оно одно и доступно в текущем `scope`. Если передан массив или тип вне текущего `scope`, фильтр по типу не применяется и метод возвращает все типы этого `scope`. Для баз знаний передавайте `scope` с тем же значением, что и в фильтре по типу
- Значение `STORE` в фильтре [landing.site.getList](./site/landing-site-get-list.md) метод заменяет массивом `["STORE", "SMN"]`, поэтому фильтр `"TYPE": "STORE"` возвращает все сайты типов `PAGE`, `STORE`, `SMN` и `VIBE`. Чтобы получить только магазины, используйте `{"@TYPE": ["STORE", "SMN"]}`

## Как передавать scope в REST

Для обычных сайтов параметр `scope` не нужен. Пример запроса к методу [landing.site.getList](./site/landing-site-get-list.md):

```json
{
    "params": {
        "filter": {
            "TYPE": "PAGE"
        }
    }
}
```

Для базы знаний передавайте верхнеуровневый `scope`. Пример запроса к методу [landing.site.getList](./site/landing-site-get-list.md):

```json
{
    "scope": "KNOWLEDGE",
    "params": {
        "filter": {
            "TYPE": "KNOWLEDGE"
        }
    }
}
```

При создании базы знаний `scope` и `fields.TYPE` должны совпадать. Пример запроса к методу [landing.site.add](./site/landing-site-add.md):

```json
{
    "scope": "KNOWLEDGE",
    "fields": {
        "TITLE": "База знаний компании",
        "CODE": "company-knowledge",
        "TYPE": "KNOWLEDGE"
    }
}
```

### Полный пример запроса со scope

Запрос получает первые две страницы базы знаний с идентификатором `45` методом [landing.landing.getList](./page/methods/landing-landing-get-list.md). Параметр `scope` передается на верхнем уровне тела запроса, рядом с `params`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "params": {
          "select": ["ID", "TITLE", "SITE_ID"],
          "filter": {"SITE_ID": 45},
          "order": {"ID": "asc"},
          "limit": 2
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.landing.getList
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "params": {
          "select": ["ID", "TITLE", "SITE_ID"],
          "filter": {"SITE_ID": 45},
          "order": {"ID": "asc"},
          "limit": 2
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/landing.landing.getList
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type KnowledgePage = {
      ID: string
      TITLE: string
      SITE_ID: string
      DOMAIN_ID: string
    }

    try {
      const response = await $b24.actions.v2.call.make<KnowledgePage[]>({
        method: 'landing.landing.getList',
        params: {
          // scope is a top-level parameter, next to params
          scope: 'KNOWLEDGE',
          params: {
            select: ['ID', 'TITLE', 'SITE_ID'],
            filter: { SITE_ID: 45 },
            order: { ID: 'asc' },
            limit: 2,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        // An empty array usually means that scope is missing or does not match the site type
        console.info(response.getData()!.result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'landing.landing.getList',
                [
                    // scope передается на верхнем уровне, рядом с params
                    'scope' => 'KNOWLEDGE',
                    'params' => [
                        'select' => ['ID', 'TITLE', 'SITE_ID'],
                        'filter' => ['SITE_ID' => 45],
                        'order' => ['ID' => 'asc'],
                        'limit' => 2,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting pages: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.landing.getList',
        {
            scope: 'KNOWLEDGE',
            params: {
                select: ['ID', 'TITLE', 'SITE_ID'],
                filter: { SITE_ID: 45 },
                order: { ID: 'asc' },
                limit: 2
            }
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "scope": "KNOWLEDGE",
        "params": {
            "select": ["ID", "TITLE", "SITE_ID"],
            "filter": {"SITE_ID": 45},
            "order": {"ID": "asc"},
            "limit": 2
        }
    });
    let result: Value = client.call_json("landing.landing.getList", &params).await?;
    ```

{% endlist %}

Ответ со страницами базы знаний:

```json
{
    "result": [
        {
            "ID": "287",
            "TITLE": "База знаний в светлой теме",
            "SITE_ID": "45",
            "DOMAIN_ID": "0"
        },
        {
            "ID": "289",
            "TITLE": "Результаты поиска",
            "SITE_ID": "45",
            "DOMAIN_ID": "0"
        }
    ],
    "time": {
        "start": 1796928379,
        "finish": 1796928379.871743,
        "duration": 0.8717429637908936,
        "processing": 0,
        "date_start": "2026-12-10T21:46:19+03:00",
        "date_finish": "2026-12-10T21:46:19+03:00",
        "operating_reset_at": 1796928960,
        "operating": 0
    }
}
```

Если тот же запрос отправить без `scope`, метод не найдет страницы базы знаний и вернет пустой массив `"result": []`. Ошибки при этом не будет, поэтому пустой результат для базы знаний обычно означает, что `scope` не передан или не совпадает с типом сайта.

## Продолжите изучение

- [{#T}](./site/landing-site-add.md)
- [{#T}](./site/landing-site-get-list.md)
- [{#T}](./page/methods/landing-landing-get-list.md)
- [{#T}](./block/methods/landing-block-get-repository.md)
- [{#T}](./page/block-methods/landing-landing-add-block.md)
