# Событие при изменении статуса документа OnSignB2eDocumentStatusChanged

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sign.b2e`](../../scopes/permissions.md)
>
> Кто может подписаться: пользователь с доступом к КЭДО

Событие `ONSIGNB2EDOCUMENTSTATUSCHANGED` срабатывает, когда документ КЭДО переходит в статус «подписывается», «остановлен» или «подписан».

{% note info "" %}

События не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Что получает обработчик

Данные передаются в виде POST-запроса {.b24-info}

```json
{
    "event": "ONSIGNB2EDOCUMENTSTATUSCHANGED",
    "event_handler_id": "1213",
    "data": {
        "documentUid": "R-LK-50JI-3AAK-WS1A",
        "statusCode": "signing",
        "statusName": "Signing in progress"
    },
    "ts": "1770374899",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "sign.b2e",
        "domain": "some-domain.bitrix24.ru",
        "server_endpoint": "https://oauth.bitrix24.tech/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.ru/rest/",
        "member_id": "60133c09d1f5d0fd6d7884a11fad4585",
        "refresh_token": "4s386p3q0tr8dy89xvmt96234v3dljg8",
        "application_token": "81905784dd6e05280c9a2015e0e61e68"
    }
}
```

#|
|| **Параметр**
`тип` | **Описание** ||
|| **event**
[`string`](../../data-types.md) | Символьный код события.

В данном случае — `ONSIGNB2EDOCUMENTSTATUSCHANGED` ||
|| **event_handler_id**
[`integer`](../../data-types.md) | Идентификатор обработчика события ||
|| **data**
[`object`](../../data-types.md) | Объект, содержащий информацию о документе ||
|| **data.documentUid**
[`string`](../../data-types.md) | Уникальный идентификатор документа ||
|| **data.companyUid**
[`string`](../../data-types.md) | Код компании [HCM Link](../hcm-link/index.md), по данным которой отправлен документ. Приходит, если документ связан с HCM Link ||
|| **data.statusCode**
[`string`](../../data-types.md) | Код нового статуса документа. Возможные значения описаны [ниже](#status) ||
|| **data.statusName**
[`string`](../../data-types.md) | Название статуса документа. Всегда приходит на английском языке, независимо от языка портала ||
|| **ts**
[`timestamp`](../../data-types.md) | Дата и время отправки события из [очереди событий](../../events/index.md) ||
|| **auth**
[`object`](../../data-types.md) | Объект с параметрами авторизации и данными Битрикс24.

Структура описана [ниже](#auth) ||
|#

### Статусы документа {#status}

#|
|| **statusCode** | **statusName** | **Когда приходит** ||
|| `signing` | `Signing in progress` | Документ отправлен участникам и подписывается ||
|| `stopped` | `Stopped` | Подписание документа остановлено ||
|| `done` | `Signed` | Все участники подписали документ ||
|#

При других изменениях документа, например при создании или загрузке файла, событие не приходит.

### Параметр auth {#auth}

{% include notitle [Таблица с ключами в массиве auth](../../../_includes/auth-params-in-events.md) %}

## Как обработать событие

Событие сообщает только код нового статуса. Чтобы получить данные документа и статусы всех участников, передайте `data.documentUid` в параметр `uid` метода [sign.b2e.document.get](../sign-b2e-document-get.md).

Статусы отдельных участников приходят в событии [OnSignB2eMemberStatusChanged](./on-sign-b2e-member-status-changed.md).

## Продолжите изучение

- [{#T}](../sign-b2e-document-get.md)

- [{#T}](../../events/index.md)
- [{#T}](../../events/event-bind.md)
- [{#T}](./on-sign-b2e-member-status-changed.md)
- [{#T}](./on-sign-hcm-link-b2e-document-signed.md)
