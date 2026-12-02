# Обзор событий при работе с КЭДО

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

События позволяют приложениям получать уведомления об изменениях статусов документов и участников подписания.

Интеграция КЭДО с системами кадрового учета через HCM Link отправляет приложению еще пять событий со scope [`humanresources.hcmlink`](../../scopes/permissions.md): `OnHumanResourcesHcmLinkEmployeeListRequested`, `OnHumanResourcesHcmLinkEmployeeListMapped`, `OnHumanResourcesHcmLinkFieldValueRequested`, `OnHumanResourcesHcmLinkPinRequested` и `OnHumanResourcesHcmLinkSalaryVacationRequested`. Когда приходит каждое из них и какими методами на него отвечать, описано в разделе [Интеграция КЭДО с системами кадрового учета](../hcm-link/index.md).

Подробно работа с событиями описана в статье [Концепция и преимущества обработки событий](../../events/index.md).

> Быстрый переход: [все события](#all-events)
>
> Пользовательская документация: [Битрикс24 КЭДО: сервис для подписания кадровых документов](https://helpdesk.bitrix24.ru/open/19740668/)

## Как получать события

Подписаться на события раздела можно через [приложение](../../../settings/app-installation/index.md) и метод [event.bind](../../events/event-bind.md).

Пример кода обработчика для события описан в статье [Как проверить свой обработчик для обработки событий Битрикс24](../../events/test-handler.md).

## Доступность серверов для отправки и получения событий

{% include notitle [Доступность серверов для отправки и получения событий](../../../_includes/events-index.md) %}

## Обзор событий {#all-events}

> Scope: [`sign.b2e`](../../scopes/permissions.md)
>
> Кто может подписаться: пользователь с доступом к КЭДО

#|
|| **Событие** | **Вызывается** ||
|| [OnSignB2eDocumentStatusChanged](./on-sign-b2e-document-status-changed.md) | При изменении статуса документа ||
|| [OnSignB2eMemberStatusChanged](./on-sign-b2e-member-status-changed.md) | При изменении статуса участника подписания ||
|| [OnSignHcmLinkB2eDocumentSigned](./on-sign-hcm-link-b2e-document-signed.md) | При подписании документа, связанного с HCM Link ||
|#
