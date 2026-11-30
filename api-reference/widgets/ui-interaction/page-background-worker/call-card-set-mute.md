# Переключить кнопку микрофона в карточке звонка со стороны приложения CallCardSetMute

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`](../../../scopes/permissions.md) — регистрация точки встраивания, [`telephony`](../../../scopes/permissions.md) — регистрация звонка, поднимающего карточку
>
> Кто может выполнять команду: сотрудник, которому Битрикс24 показал карточку, если у него есть доступ к приложению

Команда `CallCardSetMute` переключает в карточке звонка кнопку микрофона оператора: показывает, что микрофон выключен или включен.

Микрофон можно выключить в карточке или в приложении. Если оператор нажал кнопку микрофона в карточке, приложение получает событие [BackgroundCallCard::muteButtonClick](./events/mute-button-click.md) и выключает микрофон в своем WebRTC-клиенте. Если микрофон выключили в приложении, переключите кнопку в карточке этой командой. Команда переключает только кнопку и событие `muteButtonClick` не вызывает.

Команда управляет только карточкой внешнего звонка — ее показывает метод [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md). Для звонков самого Битрикс24 команда в браузере вернет ошибку `Call card is undefined`. Вызывайте команду после события [BackgroundCallCard::initialized](./events/initialized.md): до него и после закрытия карточки придет та же ошибка.

{% note info "" %}

Команда работает в контексте приложения, открытого в точке встраивания `PAGE_BACKGROUND_WORKER`. Это команда js-интерфейса, а не метод REST: вызвать ее запросом к `/rest/` нельзя.

{% endnote %}

## Как вызвать команду

Команду вызывают из виджета методом [BX24.placement.call](../bx24-placement-call.md). Третий аргумент — функция обратного вызова, в нее приходит результат команды.

```js
BX24.placement.call('CallCardSetMute', {muted: true}, function (result) {
    console.log(result);
});
```

## Параметры команды

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **muted***
[`boolean`](../../../data-types.md) | Управление микрофоном.

Возможные значения:

- `true` — показать в карточке, что микрофон выключен
- `false` — показать в карточке, что микрофон включен

В браузере без параметра команда включает микрофон, как при `false`. В десктоп-приложении Битрикс24 без параметра придет ошибка `missing field muted` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Примеры показывают сам вызов команды. В приложении его обычно помещают в обработчик события [BackgroundCallCard::initialized](./events/initialized.md).

{% endnote %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.call('CallCardSetMute', {muted: true}, function (result) {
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

    await $b24.placement.call('CallCardSetMute', { muted: true })
    ```

- JS (UMD)

    ```html
    <!-- Загрузка SDK в UMD-сборке, глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        const result = await $b24.placement.call('CallCardSetMute', {muted: true})

        console.log(result)
      })
    </script>
    ```

{% endlist %}

## Результат команды

```json
[]
```

### Возвращаемые данные

Пустой массив при успешном вызове.

Если микрофон уже находится в запрошенном состоянии, команда сразу возвращает пустой массив и карточку не меняет.

## Ошибки

Ошибка команды приходит в ту же функцию обратного вызова. Обычно это массив с объектом, у которого `result` равен `error`. Ошибка `missing field muted` приходит одним объектом, без массива. Поэтому проверяйте поле `result` и в объекте, и в первом элементе массива: значение `error` значит, что команда не выполнена.

```json
[
    {
        "result": "error",
        "errorCode": "Call card is undefined"
    }
]
```

### Значения errorCode

#|
|| **Код** | **Описание** | **Значение** ||
|| `Call card is undefined` | Карточка звонка недоступна | Карточки внешнего звонка нет. Команда вызвана:

- до события `BackgroundCallCard::initialized`
- после закрытия карточки
- во время звонка, который зарегистрирован не методом [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md), например звонка самого Битрикс24 ||
|| `missing field muted` | Не передан обязательный параметр `muted` | В десктоп-приложении Битрикс24 поле `muted` обязательно. Этот код приходит одним объектом, без обертки в массив ||
|#

Если команда вызвана в другой точке встраивания, функция обратного вызова не будет вызвана вовсе: неизвестную команду интерфейс точки встраивания игнорирует. Проверить, что команда `CallCardSetMute` доступна, можно методом [BX24.placement.getInterface](../bx24-placement-get-interface.md).

## Продолжите изучение

- [{#T}](./call-card-set-hold.md)
- [{#T}](./call-card-set-ui-state.md)
- [{#T}](./call-card-get-list-ui-states.md)
- [{#T}](./call-card-set-card-title.md)
- [{#T}](./call-card-set-status-text.md)
- [{#T}](./call-card-close.md)
- [{#T}](./events/index.md)
- [{#T}](./index.md)
