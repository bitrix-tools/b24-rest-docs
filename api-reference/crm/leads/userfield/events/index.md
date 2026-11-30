# Обзор событий при работе с пользовательскими полями лидов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

События дают возможность приложениям получать уведомления об изменении настроек пользовательских полей лидов: добавлении, изменении и удалении поля, а также установке значений для поля списочного типа.

Подробно работа с событиями описана в статье [Концепция и преимущества обработки событий](../../../../events/index.md).

> Быстрый переход: [все события](#all-events)

## Как получать события

Подписаться на события пользовательских полей лидов можно через:

- [исходящий вебхук](../../../../../local-integrations/local-webhooks.md)
- [приложение](../../../../../settings/app-installation/index.md) и метод [event.bind](../../../../events/event-bind.md)

Пример кода обработчика для события описан в статье [Как проверить свой обработчик для обработки событий Битрикс24](../../../../events/test-handler.md).

## Что приходит в обработчик

События передают в объекте `data.FIELDS` идентификатор пользовательского поля, объект, к которому оно относится, и его код:

```json
{
    "event": "ONCRMLEADUSERFIELDUPDATE",
    "data": {
        "FIELDS": {
            "ID": "6977",
            "ENTITY_ID": "CRM_LEAD",
            "FIELD_NAME": "UF_CRM_1742999523"
        }
    }
}
```

Состав `FIELDS` одинаковый у всех четырех событий. Тип поля, его настройки и список значений в событии не передаются — запросите их методом [crm.lead.userfield.get](../crm-lead-userfield-get.md) по пришедшему `ID`. После события `onCrmLeadUserFieldDelete` этот метод вернет ошибку `ERROR_NOT_FOUND`: поля в Битрикс24 уже нет.

При создании списочного поля методом [crm.lead.userfield.add](../crm-lead-userfield-add.md) сначала вызывается `onCrmLeadUserFieldAdd`, затем — `onCrmLeadUserFieldSetEnumValues`. Это происходит и без параметра `LIST`: метод устанавливает пустой список.

При успешном вызове [crm.lead.userfield.update](../crm-lead-userfield-update.md) с параметром `LIST` для списочного поля сначала вызывается `onCrmLeadUserFieldUpdate`, затем — `onCrmLeadUserFieldSetEnumValues`. Второе событие вызывается, даже если набор значений не изменился.

## Доступность серверов для отправки и получения событий

{% include notitle [Доступность серверов для отправки и получения событий](../../../../../_includes/events-index.md) %}

## Обзор событий {#all-events}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

#|
|| **Событие** | **Вызывается** ||
|| [onCrmLeadUserFieldAdd](./on-crm-lead-user-field-add.md) | При добавлении пользовательского поля вручную или методом [crm.lead.userfield.add](../crm-lead-userfield-add.md) ||
|| [onCrmLeadUserFieldUpdate](./on-crm-lead-user-field-update.md) | При изменении пользовательского поля вручную или методом [crm.lead.userfield.update](../crm-lead-userfield-update.md) ||
|| [onCrmLeadUserFieldDelete](./on-crm-lead-user-field-delete.md) | При удалении пользовательского поля вручную или методом [crm.lead.userfield.delete](../crm-lead-userfield-delete.md) ||
|| [onCrmLeadUserFieldSetEnumValues](./on-crm-lead-user-field-set-enum-values.md) | При установке значений для пользовательского поля списочного типа вручную, при создании списочного поля методом [crm.lead.userfield.add](../crm-lead-userfield-add.md) или при вызове [crm.lead.userfield.update](../crm-lead-userfield-update.md) с параметром `LIST` ||
|#
