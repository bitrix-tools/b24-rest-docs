# Получить информацию о js-интерфейсе текущей точки встраивания BX24.placement.getInterface

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `BX24.placement.getInterface` получает информацию о js-интерфейсе текущей точки встраивания: список доступных команд и событий.

```js
BX24.placement.getInterface(callback);
```

Команда — это действие, которое интерфейс Битрикс24 выполняет по запросу виджета. Например, `getStatus` в карточке звонка возвращает данные звонка. Событие — это сообщение, которое интерфейс сам отправляет виджету. Например, `CallCard::CallStateChanged` приходит, когда меняется состояние звонка.

Набор команд и событий у каждой точки встраивания свой. Для основных точек он приведен в таблицах [команд](bx24-placement-call.md#commands) и [событий](bx24-placement-bind-event.md#events). Точный набор для открытой точки проверяйте этим методом перед вызовом [BX24.placement.call](bx24-placement-call.md) и перед подпиской через [BX24.placement.bindEvent](bx24-placement-bind-event.md).

Незнакомую команду и подписку на незарегистрированное событие Битрикс24 игнорирует молча, без ошибки.

## Параметры

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **callback***
[`callable`](../../data-types.md) | Функция обратного вызова. В нее приходит объект с полями `command` и `event` ||
|#

Метод асинхронный. В BX24.js список команд и событий приходит в функцию обратного вызова, поэтому код, который проверяет интерфейс, пишите внутри нее. В b24jssdk метод возвращает промис. Метод [BX24.placement.info](bx24-placement-info.md), наоборот, возвращает контекст сразу.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.getInterface(function (result) {
                console.info(result.command, result.event);
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 — инициализированный экземпляр SDK, см. руководство по началу работы
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type PlacementInterface = {
      command: string[]
      event: string[]
    }

    const result = await $b24.placement.getInterface() as PlacementInterface

    console.info(result.command, result.event)
    ```

- JS (UMD)

    ```html
    <!-- Загрузка SDK в UMD-сборке, глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        const result = await $b24.placement.getInterface()

        console.info(result.command, result.event)
      })
    </script>
    ```

{% endlist %}

Так виджет проверяет, что команда есть в текущей точке встраивания, и только потом вызывает ее:

```js
BX24.placement.getInterface(function (result) {
    if (result.command.includes('getStatus')) {
        BX24.placement.call('getStatus', {}, function (status) {
            console.info(status.CALL_ID);
        });
    }
});
```

## Результат

Объект, который приходит в функцию обратного вызова. Пример для виджета, открытого в точке встраивания `CALL_CARD`.

```json
{
    "command": ["getStatus", "disableAutoClose", "enableAutoClose"],
    "event": ["CallCard::EntityChanged", "CallCard::BeforeClose", "CallCard::CallStateChanged"]
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **command**
[`string[]`](../../data-types.md) | Имена команд, зарегистрированных текущей точкой встраивания.

Общие методы виджета — например [resizeWindow](../../../sdk/bx24-js-sdk/additional-functions/bx24-resize-window.md) — в этот список не попадают, хотя вызывать их можно ||
|| **event**
[`string[]`](../../data-types.md) | Имена событий, на которые можно подписаться в текущей точке встраивания. Если у точки своих событий нет, массив пустой ||
|#

## Ошибки

Метод ошибок не возвращает. Пустые массивы `command` и `event` означают, что у текущей точки встраивания собственных команд и событий нет — например, виджет открыт основной ссылкой приложения.

## Продолжите изучение

- [{#T}](bx24-placement-info.md)
- [{#T}](bx24-placement-call.md)
- [{#T}](bx24-placement-bind-event.md)
- [{#T}](index.md)
