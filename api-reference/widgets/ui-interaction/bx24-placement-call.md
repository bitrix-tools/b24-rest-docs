# Вызвать зарегистрированную команду интерфейса BX24.placement.call

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `BX24.placement.call` вызывает команду интерфейса, зарегистрированную текущей точкой встраивания.

```js
BX24.placement.call(command[, parameters][, callback]);
```

## Когда использовать

Команда нужна, когда виджет меняет то, что видит пользователь, или берет данные из открытого окна Битрикс24:

- обновить карточку CRM после того, как приложение изменило данные, — команда `reloadData`
- записать значение в пользовательское поле в карточке — команда `setValue`
- получить данные текущего звонка — команда `getStatus`

Читать и сохранять данные Битрикс24 по-прежнему нужно методами REST. Сам `BX24.placement.call` — метод js-библиотеки: вызвать его запросом к `/rest/` нельзя.

## Параметры

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **command***
[`string`](../../data-types.md) | Имя вызываемой команды ||
|| **parameters**
[`any`](../../data-types.md) | Параметры команды. Тип значения зависит от команды: объект, строка, число, массив или `null`.

Если у команды нет параметров, передайте пустой объект `{}` или не указывайте этот аргумент. В BX24.js функцию обратного вызова тогда передают вторым аргументом ||
|| **callback**
[`callable`](../../data-types.md) | Функция обратного вызова. В нее приходит результат команды ||
|#

Например, команда `setValue` точки встраивания `USERFIELD_TYPE` принимает новое значение поля вторым аргументом:

```js
BX24.placement.call('setValue', value, () => {});
```

## Какие команды доступны {#commands}

Набор команд задает точка встраивания, в которой открыт виджет. Команды основных точек собраны в таблице, а точный список для открытой точки возвращает метод [BX24.placement.getInterface](bx24-placement-get-interface.md).

#|
|| **Точка встраивания** | **Команды** ||
|| [`CALL_CARD`](./call-card/index.md) | `getStatus`, `disableAutoClose`, `enableAutoClose` ||
|| [`PAGE_BACKGROUND_WORKER`](./page-background-worker/index.md) | `CallCardSetMute`, `CallCardSetHold`, `CallCardSetUiState`, `CallCardGetListUiStates`, `CallCardSetCardTitle`, `CallCardSetStatusText`, `CallCardStartTimer`, `CallCardStopTimer`, `CallCardClose` ||
|| [`CALENDAR_GRIDVIEW`](../../calendar/calendar-grid-view.md) | `getEvents`, `viewEvent`, `addEvent`, `editEvent`, `deleteEvent` ||
|| [`CRM_*_DETAIL_TAB`, `CRM_*_DETAIL_ACTIVITY`, `CRM_*_LIST_MENU`](./index.md#crm-card) | `reloadData` — обновляет карточку или список элементов CRM. В `CRM_*_DETAIL_ACTIVITY` доступна, если дело открыто без штатного интерфейса ||
|| [`CRM_*_DETAIL_ACTIVITY` со штатным интерфейсом дела](../crm/detail-activity-area.md) | `setLayout`, `setLayoutItemState`, `setPrimaryButtonState`, `setSecondaryButtonState`, `bindLayoutEventCallback`, `bindValueChangeCallback`, `bindPrimaryButtonClickCallback`, `bindSecondaryButtonClickCallback`, `bindEntityUpdateCallback`, `lock`, `unlock`, `finish` — отрисовка штатного интерфейса дела ||
|| [`CRM_DETAIL_SEARCH`](../crm/detail-search.md), [`CRM_REQUISITE_AUTOCOMPLETE`](../crm/requisites-autocomplete/requisite-autocomplete.md) | `crmShowFoundEntities`, `crmShowCreatedEntity` — передают найденные варианты и созданный объект CRM ||
|| [`USERFIELD_TYPE`](../user-field/index.md) | `setValue`, `getValue`. Пример вызова — в туториале [{#T}](../../../tutorials/crm/crm-widgets/widget-as-field-in-lead-page.md) ||
|| [`LANDING_BLOCK_*`](../../landing/embedding/block.md) | `refreshBlock` — перерисовывает блок после правок приложения ||
|| [Настройки robot-приложения](../../../tutorials/bizproc/setting-robot.md) | `setPropertyValue` — записывает значения свойств в форму робота ||
|#

Кроме команд точки встраивания, виджету доступны общие методы — например [BX24.resizeWindow](../../../sdk/bx24-js-sdk/additional-functions/bx24-resize-window.md). В списке [BX24.placement.getInterface](bx24-placement-get-interface.md) они не возвращаются.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример получает данные текущего звонка из виджета, открытого в карточке звонка `CALL_CARD`. Чтобы зарегистрировать виджет в этой точке, приложению нужен еще скоуп `telephony`.

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.call('getStatus', {}, function (result) {
                console.log(result);
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 — инициализированный экземпляр SDK, см. руководство по началу работы
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    const result = await $b24.placement.call('getStatus')

    console.log(result)
    ```

- JS (UMD)

    ```html
    <!-- Загрузка SDK в UMD-сборке, глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        const result = await $b24.placement.call('getStatus')

        console.log(result)
      })
    </script>
    ```

{% endlist %}

Фоновый виджет `PAGE_BACKGROUND_WORKER` вызывает свои команды `CallCard*` тем же методом. Так он меняет заголовок карточки звонка. Команда работает, пока открыта карточка внешнего звонка, — после события [BackgroundCallCard::initialized](./page-background-worker/events/initialized.md):

```js
BX24.placement.call('CallCardSetCardTitle', {title: 'Звонок из CRM'}, function (result) {
    if (result.length && result[0].result === 'error') {
        console.error(result[0].errorCode);
    } else {
        console.log('Заголовок изменен');
    }
});
```

## Результат

Результат приходит в функцию обратного вызова и зависит от команды:

- данные — например, `getStatus` возвращает данные звонка, а `getValue` — значение поля
- пустой массив `[]` — действие выполнено, например `CallCardSetCardTitle` изменила заголовок. В BX24.js так же отвечает `reloadData`
- ничего — функция не вызывается. Так в браузере ведет себя `CallCardStartTimer`, когда таймер запущен

Сокращенный ответ команды `getStatus`:

```json
{
    "CALL_ID": "externalCall.440f80efd51b08c719713286819ab5d7.1795683625",
    "PHONE_NUMBER": "+79990001199",
    "CRM_ENTITY_TYPE": "CONTACT",
    "CRM_ENTITY_ID": 4597,
    "CALL_DIRECTION": "incoming",
    "CALL_STATE": "connected"
}
```

Полный ответ и описание полей — на странице команды [getStatus](./call-card/get-status.md).

В b24jssdk результат возвращает промис. Если ответа нет, через 900 миллисекунд промис завершится со значением `{ isSafely: true }`.

Что возвращает конкретная команда, описано в разделе ее точки встраивания — ссылки в таблице [выше](#commands).

## Ошибки

Ошибка команды приходит в ту же функцию обратного вызова. Например, так в браузере отвечают команды `CallCard*`, кроме `CallCardGetListUiStates`, когда карточки внешнего звонка нет:

```json
[
    {
        "result": "error",
        "errorCode": "Call card is undefined"
    }
]
```

Незнакомую команду точка встраивания игнорирует молча: функция обратного вызова не вызывается, ошибка не приходит. Так же ведет себя вызов из точки, где команды нет.

Если функция не вызвалась, проверьте три условия:

- команда возвращает результат при успехе. `CallCardStartTimer` и `CallCardStopTimer` в браузере вызывают функцию только при ошибке
- виджет открыт в той точке встраивания, где команда зарегистрирована. Текущую точку показывает [BX24.placement.info](bx24-placement-info.md)
- имя команды передано без опечаток и с учетом регистра. Список доступных команд возвращает [BX24.placement.getInterface](bx24-placement-get-interface.md)

## Продолжите изучение

- [{#T}](bx24-placement-info.md)
- [{#T}](bx24-placement-get-interface.md)
- [{#T}](bx24-placement-bind-event.md)
- [{#T}](index.md)
