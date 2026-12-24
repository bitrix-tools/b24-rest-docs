# Взаимодействие с UI: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Методы `BX24.placement.*` дают виджету доступ к интерфейсу Битрикс24: возвращают контекст вызова, показывают доступные команды и события, вызывают команды и регистрируют обработчики. Работают они в той точке встраивания, где открыт виджет, и обмениваются данными с окном Битрикс24 через `postMessage`.

{% note warning "" %}

Это методы js-библиотеки, а не REST API. Их вызывают в браузере из кода виджета — через [BX24.js](../../../sdk/bx24-js-sdk/index.md) или библиотеку [b24jssdk](../../../sdk/b24jssdk/index.md). Методов REST [placement.call](bx24-placement-call.md) и [placement.bindEvent](bx24-placement-bind-event.md) не существует: запрос к `/rest/` с такими именами вернет ошибку. Через REST регистрируют только саму точку встраивания — методом [placement.bind](../placement-bind.md).

{% endnote %}

У отдельных точек встраивания есть собственные команды и события — например, у карточки звонка. Их описывают дочерние разделы.

> Быстрый переход: [все методы](#all-methods)

## Как начать работу

1. Зарегистрируйте виджет в нужной точке встраивания. Для большинства точек это делают методом [placement.bind](../placement-bind.md), способ для остальных указан на странице точки. Откройте виджет в этой точке
2. Подключите в коде виджета клиентскую библиотеку. [BX24.js](../../../sdk/bx24-js-sdk/index.md) подключается одним скриптом и работает через функции обратного вызова, [b24jssdk](../../../sdk/b24jssdk/index.md) ставится пакетом и возвращает промисы. Без библиотеки объекта `BX24` на странице не будет
3. Получите контекст вызова методом [BX24.placement.info](./bx24-placement-info.md) — из него видно, в какой точке встраивания открыт виджет и какие параметры пришли вместе с ним
4. Запросите доступные команды и события методом [BX24.placement.getInterface](./bx24-placement-get-interface.md) — набор зависит от точки встраивания
5. Подписывайтесь на события методом [BX24.placement.bindEvent](./bx24-placement-bind-event.md) и вызывайте команды методом [BX24.placement.call](./bx24-placement-call.md)
6. Если нужно открыть стандартную страницу Битрикс24, отдельный слайдер приложения или системный диалог, используйте [дополнительные методы BX24.js](../bx24-widget-methods.md) и [системные диалоги](../../../sdk/bx24-js-sdk/system-dialogues/index.md)

```js
BX24.ready(function () {
    BX24.init(function () {
        // код точки встраивания и параметры — info возвращает их сразу
        console.log(BX24.placement.info()); // {placement: 'CALL_CARD', options: {PHONE_NUMBER: '+79990001199', ...}}

        // getInterface передает результат в функцию обратного вызова
        BX24.placement.getInterface(function (result) {
            // result.command — доступные команды, result.event — доступные события
            console.log(result);
        });
    });
});
```

Результат `BX24.placement.getInterface` для виджета, открытого в карточке звонка `CALL_CARD`:

```json
{
    "command": ["getStatus", "disableAutoClose", "enableAutoClose"],
    "event": ["CallCard::EntityChanged", "CallCard::BeforeClose", "CallCard::CallStateChanged"]
}
```

Пустые массивы означают, что у точки, где открыт виджет, собственных команд и событий нет.

Чтобы вызвать команду из `command`, передайте методу [BX24.placement.call](./bx24-placement-call.md) ее имя, параметры и функцию обратного вызова. Чтобы подписаться на событие из `event`, передайте методу [BX24.placement.bindEvent](./bx24-placement-bind-event.md) имя события и обработчик. Параметры команд описаны на страницах точек встраивания — ссылки на них в таблице ниже.

```js
// внутри BX24.init, как в примере выше
// у команды getStatus нет параметров — передаем пустой объект
BX24.placement.call('getStatus', {}, function (status) {
    console.log(status.CALL_ID, status.CALL_STATE); // externalCall.440f80ef... connected
});

BX24.placement.bindEvent('CallCard::CallStateChanged', function (callState) {
    console.log(callState); // connected
});
```

Поля ответа описаны на странице команды [getStatus](./call-card/get-status.md).

Если точка встраивания знает команду, но не может ее выполнить, ошибка приходит в ту же функцию. Например, так в браузере отвечают команды фонового виджета `PAGE_BACKGROUND_WORKER`, которые управляют карточкой звонка, когда карточки нет:

```json
[
    {
        "result": "error",
        "errorCode": "Call card is undefined"
    }
]
```

## Ограничения и особенности

- Набор команд и событий свой у каждой точки встраивания. Один и тот же вызов может быть валиден для `CALL_CARD` и не существовать в другом месте интерфейса
- Незнакомую команду и подписку на незарегистрированное событие интерфейс точки встраивания игнорирует молча: функция обратного вызова не срабатывает, ошибка не приходит. Поэтому перед вызовом проверяйте интерфейс методом [BX24.placement.getInterface](./bx24-placement-get-interface.md)
- Методы раздела работают на стороне интерфейса и не заменяют REST API: получать и сохранять данные по-прежнему нужно методами REST. Это касается и навигационных методов [BX24.openPath](../../../sdk/bx24-js-sdk/additional-functions/bx24-open-path.md), [BX24.openApplication](../../../sdk/bx24-js-sdk/additional-functions/bx24-open-application.md), [BX24.closeApplication](../../../sdk/bx24-js-sdk/additional-functions/bx24-close-application.md)

## Специальные возможности отдельных точек встраивания

Некоторые точки встраивания поддерживают не только базовые методы `BX24.placement.*`, но и собственные команды и события для управления конкретными элементами Битрикс24.

#|
|| **Точка встраивания** | **Что доступно** ||
|| [Карточка звонка `CALL_CARD`](./call-card/index.md) | Данные текущего звонка, управление автозакрытием карточки и события карточки звонка ||
|| [Карточка, дело и список CRM](#crm-card) | Команда `reloadData` для обновления данных в интерфейсе CRM ||
|| [Дело в таймлайне CRM](../crm/detail-activity-area.md) | Команды отрисовки штатного интерфейса дела: `setLayout`, `setLayoutItemState`, `setPrimaryButtonState`, `setSecondaryButtonState`, `bindLayoutEventCallback`, `bindValueChangeCallback`, `bindPrimaryButtonClickCallback`, `bindSecondaryButtonClickCallback`, `bindEntityUpdateCallback`, `lock`, `unlock`, `finish` ||
|| [Поиск клиента в карточке CRM](../crm/detail-search.md) | Команды `crmShowFoundEntities` и `crmShowCreatedEntity`, событие `onCrmEntityIsNeedToCreate` ||
|| [Автозаполнение реквизитов](../crm/requisites-autocomplete/requisite-autocomplete.md) | Команды `crmShowFoundEntities` и `crmShowCreatedEntity`, событие `onCrmEntityIsNeedToCreate` ||
|| [Фоновая точка встраивания `PAGE_BACKGROUND_WORKER`](./page-background-worker/index.md) | Управление интерфейсом карточки звонка из фонового виджета и события действий оператора ||
|| [Календарь `CALENDAR_GRIDVIEW`](../../calendar/calendar-grid-view.md) | Команды `getEvents`, `viewEvent`, `addEvent`, `editEvent`, `deleteEvent` и события `Calendar.customView:*` — обновление списка и смена периода ||
|| [Пользовательский тип поля `USERFIELD_TYPE`](../user-field/index.md) | Команды `setValue` и `getValue` для чтения и записи значения поля. Пример вызова — в туториале [{#T}](../../../tutorials/crm/crm-widgets/widget-as-field-in-lead-page.md) ||
|| [Блок на сайте](../../landing/embedding/block.md) | Команда `refreshBlock` для перерисовки блока после правок приложения ||
|| [Настройки robot-приложения](../../../tutorials/bizproc/setting-robot.md) | Команда `setPropertyValue` для записи значений свойств в форму робота ||
|#

Кроме команд точки встраивания, каждому виджету доступны общие методы — например [BX24.resizeWindow](../../../sdk/bx24-js-sdk/additional-functions/bx24-resize-window.md), меняющий размеры фрейма. В списке [BX24.placement.getInterface](./bx24-placement-get-interface.md) они не возвращаются.

## Обновление данных в CRM {#crm-card}

Команда `reloadData` обновляет данные в интерфейсе CRM после действий приложения. Ее вызывают через [BX24.placement.call](./bx24-placement-call.md), а доступна она виджетам трех семейств точек встраивания:

- `CRM_*_DETAIL_TAB` — вкладка карточки элемента, обновляется форма карточки
- `CRM_*_DETAIL_ACTIVITY` — дело в таймлайне карточки, обновляется та же карточка. Команды нет, если дело открыто в [штатном интерфейсе](../crm/detail-activity-area.md)
- `CRM_*_LIST_MENU` — пункт контекстного меню элемента в списке, обновляется список

```js
BX24.placement.call('reloadData', {}, function () {
    console.log('reloadData called');
});
```

Команда только обновляет интерфейс и вызывает функцию обратного вызова, данных в нее не передает. Сами данные она не меняет: сначала сохраните изменения методами REST, потом вызовите `reloadData`, чтобы пользователь их увидел.

## Обзор методов {#all-methods}

> Scope: [`placement`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

#|
|| **Метод** | **Когда нужен** | **Что возвращает** ||
|| [BX24.placement.info](./bx24-placement-info.md) | Узнать, в какой точке встраивания открыт виджет и какие параметры пришли вместе с ним | Объект с полями `placement` и `options` — сразу, без функции обратного вызова ||
|| [BX24.placement.getInterface](./bx24-placement-get-interface.md) | Проверить, поддерживает ли текущая точка встраивания нужную команду или событие | Объект с массивами `command` и `event` — в функцию обратного вызова ||
|| [BX24.placement.call](./bx24-placement-call.md) | Выполнить действие в интерфейсе: обновить форму, изменить карточку звонка, записать значение в поле | Результат команды — в функцию обратного вызова. Состав задает команда ||
|| [BX24.placement.bindEvent](./bx24-placement-bind-event.md) | Реагировать на действия пользователя в интерфейсе Битрикс24 | Ничего. Данные приходят в обработчик каждый раз, когда наступает событие ||
|#

## Продолжите изучение

- [{#T}](./call-card/index.md)
- [{#T}](./page-background-worker/index.md)
- [{#T}](../placement-bind.md)
- [{#T}](../index.md)
