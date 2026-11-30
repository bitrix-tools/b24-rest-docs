# Обзор событий при работе с коннекторами открытых линий

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

События коннекторов открытых линий уведомляют приложение о сообщениях внешнего канала, начале и завершении диалогов, отключении статуса канала и удалении линии.

Подробно работа с событиями описана в статье [Концепция и преимущества обработки событий](../../../events/index.md).

> Быстрый переход: [все события](#all-events)

## Как получать события

Подписаться на события коннектора можно через [приложение](../../../../settings/app-installation/index.md) и метод [event.bind](../../../events/event-bind.md).

Пример кода обработчика для события описан в статье [Как проверить свой обработчик для обработки событий Битрикс24](../../../events/test-handler.md).

## Доступность серверов для отправки и получения событий

{% include notitle [Доступность серверов для отправки и получения событий](../../../../_includes/events-index.md) %}

## Форма данных событий

Обработчик получает POST-запрос с кодом события в `event`, данными события в `data`, временем отправки в `ts` и параметрами авторизации в `auth`. Структура `data` зависит от события:

- события сообщений `OnImConnectorMessageAdd`, `OnImConnectorMessageUpdate`, `OnImConnectorMessageDelete` передают `CONNECTOR`, `LINE` и массив `MESSAGES`
- события диалогов `OnImConnectorDialogStart`, `OnImConnectorDialogFinish` передают `CONNECTOR`, `LINE` и массив `DATA`
- событие `OnImConnectorStatusDelete` передает строчные ключи `connector` и `line`
- событие `OnImConnectorLineDelete` передает идентификатор удаленной открытой линии числом непосредственно в `data`

Сокращенный пример запроса для `OnImConnectorMessageAdd`:

```json
{
  "event": "ONIMCONNECTORMESSAGEADD",
  "event_handler_id": 555,
  "data": {
    "CONNECTOR": "myconnector",
    "LINE": 107,
    "MESSAGES": [
      {
        "im": { "chat_id": 1807, "message_id": 86497 },
        "message": { "user_id": 27, "text": "Добрый день!" },
        "chat": { "id": "channel-123" }
      }
    ]
  },
  "ts": 1773759161,
  "auth": { "domain": "example.bitrix24.ru", "user_id": 27 }
}
```

Полный состав вложенных объектов и параметров `auth` приведен на странице каждого события.

## Обзор событий {#all-events}

> Scope: [`imopenlines`](../../../scopes/permissions.md)
>
> Кто может подписаться: любой пользователь

#|
|| **Событие** | **Вызывается** ||
|| [OnImConnectorMessageAdd](on-im-connector-message-add.md) | При отправке сообщения из Битрикс24 во внешний канал ||
|| [OnImConnectorDialogStart](on-im-connector-dialog-start.md) | При создании диалога во внешнем канале ||
|| [OnImConnectorMessageUpdate](on-im-connector-message-update.md) | При изменении сообщения во внешнем канале ||
|| [OnImConnectorMessageDelete](on-im-connector-message-delete.md) | При удалении сообщения во внешнем канале ||
|| [OnImConnectorDialogFinish](on-im-connector-dialog-finish.md) | При закрытии диалога во внешнем канале ||
|| [OnImConnectorStatusDelete](on-im-connector-status-delete.md) | При отключении статуса канала ||
|| [OnImConnectorLineDelete](on-im-connector-line-delete.md) | При удалении открытой линии ||
|#
