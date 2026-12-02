# Доступные скоупы Битрикс24

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Скоуп — это код группы методов. Он определяет, к каким инструментам Битрикс24 приложение или вебхук может обращаться через REST API. Как подобрать скоупы под сценарий приложения и чем скоуп отличается от прав пользователя — в статье [Права на методы и скоупы](./index.md).

> Быстрый переход: [коды скоупов](#codes)

## Где указывается скоуп

Для приложения скоупы выбирают при добавлении, а место зависит от вида решения.

- Тиражное решение добавляют в кабинете разработчика, в разделе *Мои приложения > Добавить приложение*. Скоупы указывают в технических характеристиках, как разделы системы, с которыми работает приложение. Порядок описан в статье [Как добавить решение в кабинет разработчика](../../market/preparing-to-publish/how-to-add-app.md).
- Локальное приложение добавляют в Битрикс24, в разделе *Разработчикам*. Порядок описан в статье [Локальные приложения](../../local-integrations/local-apps.md).

Для вебхука скоупы выбирают при создании, на шаге *Укажите права доступа*. Запросы выполняются в рамках выбранных скоупов и с правами сотрудника, который создал вебхук. Подробнее — в статье [Входящие и исходящие вебхуки](../../local-integrations/local-webhooks.md).

## Что будет, если вызвать метод вне выданного скоупа

Если приложение или вебхук вызовет метод, скоуп которого не выдан, Битрикс24 вернет ошибку `insufficient_scope` и не выполнит запрос. Ответ на вызов от приложения:

```json
{
    "error": "insufficient_scope",
    "error_description": "The request requires higher privileges than provided by the access token"
}
```

У вебхука отличается только `error_description` — в нем будет `provided by the webhook token`.

Чтобы вызов прошел, добавьте нужный скоуп в настройки приложения или вебхука. Остальные системные ошибки собраны в статье [Коды ошибок](../../error-codes.md).

## Когда одного скоупа недостаточно

Часть методов работает только в контексте приложения. При вызове такого метода вебхуком Битрикс24 вернет ошибку `WRONG_AUTH_TYPE` с пояснением `Application context required`. Так ведет себя, например, метод [placement.bind](../widgets/placement-bind.md).

## Коды скоупов {#codes}

#|
|| **Код скоупа** | **Название скоупа**| **Инструмент Битрикс24**||
|| **ai_admin** | [Канал для регистрации пользовательского сервиса для обработки запросов](../ai/index.md)| Копилот ||
|| **biconnector** | [Коннектор BI-аналитики](../biconnector/index.md) | BIconnector ||
|| **bizproc** | [Бизнес-процессы](../bizproc/index.md) | Бизнес-процессы, RPA, роботы CRM ||
|| **booking** | [Онлайн-запись](../booking/index.md) | Онлайн-запись ||
|| **calendar** | [Календарь](../calendar/index.md) | Календарь ||
|| **call** | Телефония (совершение звонков). В скоуп входят методы: [voximplant.callback.start](../telephony/voximplant/voximplant-callback-start.md), [voximplant.infocall.startwithsound](../telephony/voximplant/voximplant-infocall-start-with-sound.md), [voximplant.infocall.startwithtext](../telephony/voximplant/voximplant-infocall-start-with-text.md) и методы [Follow-up звонков](../telephony/follow-up/index.md) | Телефония ||
|| **cashbox** | [Кассы](../sale/cashbox/index.md) | Кассы ||
|| **catalog** | [Торговый каталог](../catalog/index.md) | Торговый каталог, складской учет ||
|| **contact_center** | [Виджет Контакт-центра](../widgets/contact-center.md) | Контакт-центр ||
|| **crm** | [CRM](../crm/index.md) | CRM ||
|| **documentgenerator** | [Генератор документов](../document-generator/index.md), [Генератор документов CRM](../crm/document-generator/index.md) | Генератор документов ||
|| **delivery** | [Доставки](../sale/delivery/index.md) | Интернет-магазин, CRM ||
|| **department** | [Структура компании](../departments/index.md) | Структура компании ||
|| **disk** | [Диск](../disk/index.md) | Битрикс24.Диск ||
|| **entity** | [Хранилище данных](../entity/index.md) | Хранилище данных ||
|| **forum** | [Форум](../forum/index.md) | Форум, комментарии ||
|| **humanresources** | [Структура компании REST 3.0](../departments/index.md) | Структура компании ||
|| **humanresources.hcmlink** | [Интеграция КЭДО с системами кадрового учета](../sign/hcm-link/index.md) | КЭДО ||
|| **iblock** | [Инфоблоки](../iblock/index.md) | Информационные блоки ||
|| **im** | [Чат и уведомления](../chats/index.md) | Чат и уведомления ||
|| **imbot** | [Создание и управление Чат-ботами](../chat-bots/index.md) | Боты для чата ||
|| **imopenlines** | [Открытые линии](../imopenlines/index.md), [Коннекторы для внешних мессенджеров](../imopenlines/imconnector/index.md) | Открытые линии ||
|| **intranet** | [Виджеты](../widgets/index.md) | Виджеты ||
|| **landing** | [Сайты](../landing/index.md) | Сайты ||
|| **lists** | [Списки](../lists/index.md) | Универсальные списки ||
|| **log** | [Живая лента](../log/index.md) | Лента новостей ||
|| **mailservice** | [Почтовые сервисы](../mailservice/index.md) | Почтовые сервисы ||
|| **main** | [Журнал событий](../event-log/index.md) | Журнал событий ||
|| **messageservice** | [Служба сообщений](../messageservice/index.md) | Служба сообщений ||
|| **mobile** | [Мобильное приложение](../widgets/mobile-app.md) | Мобильное приложение ||
|| **pay_system** | [Платежные системы](../pay-system/index.md) | Платежные системы ||
|| **placement** | [Виджеты](../widgets/index.md) | Встраивание приложений ||
|| **pull** | [Push&Pull](../../settings/interactivity/index.md) | Push&Pull ||
|| **rpa** | [Роботизация бизнеса](../outdated/rpa/index.md) | Роботизация бизнеса ||
|| **sale** | [Интернет-магазин](../sale/index.md) | Интернет-магазин ||
|| **salescenter** | [CRM. Оплата](../crm/universal/payment/index.md) | Продажи в чате ||
|| **sign.b2e** | [КЭДО + Госключ](../sign/index.md) | КЭДО ||
|| **[sonet_group](*ключ_sonet)** | [Рабочие группы соцсети](../sonet-group/sonet-group-create.md) | Рабочие группы соцсети ||
|| **stafftrack** | [Чекин](../stafftrack/index.md) | Чекин ||
|| **syncconnector** | [Follow-up звонков Битрикс24 Синк](../telephony/follow-up/index.md#sync) | Битрикс24 Синк ||
|| **[task](*ключ_task)** | [Задачи](../tasks/index.md) | Задачи ||
|| **telephony** | [Телефония](../telephony/index.md) | Телефония ||
|| **timeman** | [Учет рабочего времени](../timeman/index.md) | Учет рабочего времени ||
|| **user** | [Пользователи](../user/index.md)
Версии:
- **user_brief** — Пользователи (минимальный)
- **user_basic** — Пользователи (базовый) | Пользователи ||
|| **user.userfield** | [Пользовательские поля пользователя](../user/userfields/index.md) | Пользовательские поля ||
|| **userfieldconfig** | [Настройки пользовательских полей](../crm/universal/userfieldconfig/index.md) | Настройки пользовательских полей ||
|| **userconsent** | [Работа с соглашениями](../user-consent/index.md) | Работа с соглашениями ||
|| **vote** | [Опросы](../vote/index.md) | Работа с опросами, голосованиями ||
|#

## Служебные скоупы

`rest.developer` — служебный скоуп Битрикс24 Вайбкод. Он выдается системным вебхукам, которые Вайбкод создает для синхронизации приложений и AI-агентов с каталогом Битрикс24.

[*ключ_task]: Кроме этого, доступны еще три устаревших скоупа — tasks, tasks_extended, tasksmobile. Их не нужно использовать.

[*ключ_sonet]: Скоуп socialnetwork используется методами socialnetwork.api.workgroup.*. Для методов sonet_group.* указывайте sonet_group.
