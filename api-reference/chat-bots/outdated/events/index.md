# О событиях

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note warning "" %}

**DEPRECATED**

Развитие событий старого Bot API остановлено.
Используйте [События `imbot.v2`](../../chat-bots-v2/imbot.v2/events/index.md).

{% endnote %}

## События

#|
|| **Событие** | **Вызывается** ||
|| [ONAPPINSTALL](../../../common/events/on-app-install.md) | Событие на установку приложения с чат-ботом ||
|| [ONAPPUPDATE](../../../common/events/on-app-update.md) | Событие на обновление приложения ||
|| [ONIMBOTMESSAGEADD](../messages/events/on-imbot-message-add.md) | Событие после отправки сообщения от пользователя к чат-боту ||
|| [ONIMBOTMESSAGEUPDATE](../messages/events/on-imbot-message-update.md) | Событие после обновления сообщения чат-бота ||
|| [ONIMBOTMESSAGEDELETE](../messages/events/on-imbot-message-delete.md) | Событие после удаления сообщения чат-бота ||
|| [ONIMCOMMANDADD](../commands/events/on-im-command-add.md) | Событие после отправки команды от пользователя к чат-боту ||
|| [ONIMBOTJOINCHAT](../chats/events/on-imbot-join-chat.md) | Событие при подключении чат-бота к чату или личному диалогу ||
|| [ONIMBOTDELETE](./on-imbot-delete.md) | Событие после удаления приложения ||
|#
