# Обзор событий при работе с пользовательскими полями коммерческих предложений

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

События дают возможность приложениям реагировать на изменения практически в реальном времени: получать уведомления о создании, обновлении или удалении [пользовательских полей коммерческих предложений](../index.md).

Для отслеживания изменений самих коммерческих предложений используйте [события коммерческих предложений](../../events/index.md).

Подробно работа с событиями описана в статье [Концепция и преимущества обработки событий](../../../../events/index.md).

> Быстрый переход: [все события](#all-events)

## Как получать события

Подписаться на события пользовательских полей коммерческих предложений можно через:

- [исходящий вебхук](../../../../../local-integrations/local-webhooks.md)
- [приложение](../../../../../settings/app-installation/index.md) и метод [event.bind](../../../../events/event-bind.md)

Пример кода обработчика для события описан в статье [Как проверить свой обработчик для обработки событий Битрикс24](../../../../events/test-handler.md).

## Что приходит в обработчик

События пользовательских полей не передают описание поля целиком. В обработчик приходят идентификатор, тип объекта и код поля.

В `data.FIELDS` приходят три значения:

- `ID` — идентификатор пользовательского поля. По нему описание существующего поля возвращает метод [crm.quote.userfield.get](../crm-quote-user-field-get.md)
- `ENTITY_ID` — символьный идентификатор объекта, к которому относится поле. Для коммерческих предложений это всегда `CRM_QUOTE`
- `FIELD_NAME` — полное имя поля с префиксом `UF_CRM_`. Под этим именем значение поля передается в методы [crm.quote.add](../../crm-quote-add.md) и [crm.quote.update](../../crm-quote-update.md)

Все четыре события приходят с одним и тем же набором полей. Различать их нужно по коду события в поле `event`, а не по составу `data.FIELDS`. После удаления поля описание по идентификатору получить уже нельзя.

Пример данных события `onCrmQuoteUserFieldAdd`:

```json
{
    "event": "ONCRMQUOTEUSERFIELDADD",
    "event_handler_id": "753",
    "data": {
        "FIELDS": {
            "ID": "6981",
            "ENTITY_ID": "CRM_QUOTE",
            "FIELD_NAME": "UF_CRM_QUOTE_1743678817"
        }
    },
    "ts": "1743678828",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "crm",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix24.tech/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "a223c6b3710f85df22e9377d6c4f7553",
        "application_token": "51856fefc120afa4b628cc82d3935cce"
    }
}
```

Битрикс24 отправляет запрос с content-type `application/x-www-form-urlencoded`, все значения приходят строками.

При создании списочного поля методом [crm.quote.userfield.add](../crm-quote-user-field-add.md) сначала вызывается `onCrmQuoteUserFieldAdd`, затем `onCrmQuoteUserFieldSetEnumValues`, даже если список значений не передан.

При обновлении списочного поля методом [crm.quote.userfield.update](../crm-quote-user-field-update.md) с массивом `LIST` сначала вызывается `onCrmQuoteUserFieldUpdate`, затем `onCrmQuoteUserFieldSetEnumValues`, в том числе если значения списка не изменились.

## Доступность серверов для отправки и получения событий

{% include notitle [Доступность серверов для отправки и получения событий](../../../../../_includes/events-index.md) %}

## Обзор событий {#all-events}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь, для офлайн-событий нужны права администратора

#|
|| **Событие** | **Вызывается** ||
|| [onCrmQuoteUserFieldAdd](./on-crm-quote-user-field-add.md) | При добавлении пользовательского поля вручную или методом [crm.quote.userfield.add](../crm-quote-user-field-add.md) ||
|| [onCrmQuoteUserFieldUpdate](./on-crm-quote-user-field-update.md) | При изменении пользовательского поля вручную или методом [crm.quote.userfield.update](../crm-quote-user-field-update.md) ||
|| [onCrmQuoteUserFieldDelete](./on-crm-quote-user-field-delete.md) | При удалении пользовательского поля вручную или методом [crm.quote.userfield.delete](../crm-quote-user-field-delete.md) ||
|| [onCrmQuoteUserFieldSetEnumValues](./on-crm-quote-user-field-set-enum-values.md) | При установке значений пользовательского поля списочного типа вручную, при создании поля методом [crm.quote.userfield.add](../crm-quote-user-field-add.md) или при передаче списка значений в метод [crm.quote.userfield.update](../crm-quote-user-field-update.md) ||
|#
