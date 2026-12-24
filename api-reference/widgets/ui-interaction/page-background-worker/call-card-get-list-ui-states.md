# Получить список доступных состояний интерфейса карточки звонка CallCardGetListUiStates

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`](../../../scopes/permissions.md) — регистрация точки встраивания, [`telephony`](../../../scopes/permissions.md) — регистрация звонка, поднимающего карточку
>
> Кто может выполнять команду: сотрудник с доступом к приложению

Команда `CallCardGetListUiStates` возвращает основные состояния интерфейса карточки звонка — их можно передать в параметр `uiState` команды [CallCardSetUiState](./call-card-set-ui-state.md). По этому списку приложение может проверить, что нужное состояние поддерживается, прежде чем переключить карточку.

Список не зависит от звонка и текущего состояния карточки, поэтому достаточно получить его один раз при загрузке виджета. Если передать `CallCardSetUiState` неизвестное состояние, команда вернет ошибку `Invalid ui state`, и карточка не изменится.

В список не входят служебные состояния `idle`, `externalCard` и `sipPhoneError`, но `CallCardSetUiState` принимает и их.

Открытая карточка звонка команде не нужна: ее можно вызвать и до события [BackgroundCallCard::initialized](./events/initialized.md), и после закрытия карточки.

{% note info "" %}

Команда работает в контексте приложения, открытого в точке встраивания `PAGE_BACKGROUND_WORKER`. Это команда js-интерфейса, а не метод REST: вызвать ее запросом к `/rest/` нельзя.

{% endnote %}

## Как вызвать команду

Команду вызывают из виджета методом [BX24.placement.call](../bx24-placement-call.md). Третий аргумент — функция обратного вызова, в нее приходит результат команды.

```js
BX24.placement.call('CallCardGetListUiStates', {}, function (result) {
    console.log(result);
});
```

## Параметры команды

Команда не принимает параметров. Вторым аргументом передайте пустой объект `{}`. Его можно не указывать — тогда в BX24.js функцию обратного вызова передают вторым аргументом.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.call('CallCardGetListUiStates', {}, function (result) {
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

    const uiStates = await $b24.placement.call('CallCardGetListUiStates') as string[]

    console.log(uiStates)
    ```

- JS (UMD)

    ```html
    <!-- Загрузка SDK в UMD-сборке, глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        const result = await $b24.placement.call('CallCardGetListUiStates')

        console.log(result)
      })
    </script>
    ```

{% endlist %}

Так приложение проверяет состояние перед тем, как переключить карточку. Сама команда `CallCardSetUiState` работает только после события [BackgroundCallCard::initialized](./events/initialized.md):

```js
BX24.placement.call('CallCardGetListUiStates', {}, function (uiStates) {
    if (uiStates.includes('connected')) {
        BX24.placement.call('CallCardSetUiState', {uiState: 'connected'}, function (result) {
            console.log(result);
        });
    }
});
```

## Результат команды

```json
[
    "incoming",
    "transferIncoming",
    "outgoing",
    "connectingIncoming",
    "connectingOutgoing",
    "connected",
    "transferring",
    "transferFailed",
    "transferConnected",
    "error",
    "moneyError",
    "redial"
]
```

### Возвращаемые данные

Корневой элемент ответа — массив строк с доступными состояниями интерфейса карточки.

Возможные значения:

- `incoming` — входящий звонок
- `transferIncoming` — входящий перевод звонка
- `outgoing` — исходящий звонок
- `connectingIncoming` — выполняется соединение входящего звонка
- `connectingOutgoing` — выполняется соединение исходящего звонка
- `connected` — соединение установлено
- `transferring` — выполняется перевод звонка
- `transferFailed` — ошибка перевода звонка
- `transferConnected` — перевод звонка успешно соединен
- `error` — ошибка звонка
- `moneyError` — ошибка из-за недостатка средств
- `redial` — повторный набор

Как выглядит карточка в каждом состоянии, показано на странице [{#T}](./card.md).

В служебном состоянии `externalCard`, которого нет в списке, Битрикс24 открывает карточку внешнего звонка: внизу у нее только кнопка «Закрыть».

## Ошибки

Собственных кодов ошибок у команды `CallCardGetListUiStates` нет: она либо выполняется, либо не вызывается вовсе.

- Если виджет открыт не в точке встраивания `PAGE_BACKGROUND_WORKER`, интерфейс точки встраивания игнорирует незнакомую команду и функция обратного вызова не срабатывает
- Имя команды сверяйте с учетом регистра: список команд, доступных в текущей точке встраивания, возвращает [BX24.placement.getInterface](../bx24-placement-get-interface.md)

## Продолжите изучение

- [{#T}](./call-card-set-ui-state.md)
- [{#T}](./call-card-set-mute.md)
- [{#T}](./call-card-set-hold.md)
- [{#T}](./call-card-set-card-title.md)
- [{#T}](./call-card-set-status-text.md)
- [{#T}](./call-card-close.md)
- [{#T}](./events/index.md)
- [{#T}](./index.md)
