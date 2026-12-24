# Запустить таймер звонка со стороны приложения CallCardStartTimer

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`](../../../scopes/permissions.md) — регистрация точки встраивания, [`telephony`](../../../scopes/permissions.md) — регистрация звонка, поднимающего карточку
>
> Кто может выполнять команду: сотрудник, которому Битрикс24 показал карточку, если у него есть доступ к приложению

Команда `CallCardStartTimer` показывает таймер в карточке звонка и запускает отсчет времени разговора. Она нужна, когда приложение само решает, с какого момента считать время. По умолчанию таймер запускается автоматически, как только карточка переходит в состояние `connected`.

Команда управляет только карточкой внешнего звонка — ее показывает метод [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md). Вызывайте команду после события [BackgroundCallCard::initialized](./events/initialized.md), когда карточка уже создана.

{% note info "" %}

Команда работает в контексте приложения, открытого в точке встраивания `PAGE_BACKGROUND_WORKER`. Это команда js-интерфейса, а не метод REST: вызвать ее запросом к `/rest/` нельзя.

{% endnote %}

## Как работает таймер

- Таймер уже идет — команда ничего не меняет
- Таймер остановлен командой [CallCardStopTimer](./call-card-stop-timer.md) — команда запустит его снова и покажет все время от первого запуска, включая паузу
- Нужен отсчет с нуля — остановите таймер и переведите карточку в любое состояние, кроме `connected`. Таймер скроется и обнулится, а при следующем переходе в `connected` отсчет начнется заново

Чтобы запустить таймер вручную, отключите автозапуск параметром `disableAutoStartTimer` команды [CallCardSetUiState](./call-card-set-ui-state.md):

```js
BX24.placement.call('CallCardSetUiState', {uiState: 'connected', disableAutoStartTimer: true}, function () {
    BX24.placement.call('CallCardStartTimer', {}, function (result) {
        console.log(result);
    });
});
```

## Как вызвать команду

Команду вызывают из виджета методом [BX24.placement.call](../bx24-placement-call.md). Третий аргумент — функция обратного вызова. В браузере в нее приходит только ошибка: при успехе функция не вызывается.

```js
BX24.placement.call('CallCardStartTimer', {}, function (result) {
    console.log(result);
});
```

## Параметры команды

Команда не принимает параметров. Вторым аргументом передайте пустой объект `{}`. Его можно не указывать — тогда в BX24.js функцию обратного вызова передают вторым аргументом.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Примеры показывают сам вызов команды. В приложении выполняйте его, когда WebRTC-клиент соединил собеседников. К этому моменту событие [BackgroundCallCard::initialized](./events/initialized.md) уже должно прийти.

{% endnote %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.call('CallCardStartTimer', {}, function (result) {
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

    // в браузере при успехе команда не присылает ответ — не ждите его
    $b24.placement.call('CallCardStartTimer')
    ```

- JS (UMD)

    ```html
    <!-- Загрузка SDK в UMD-сборке, глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        // в браузере при успехе команда не присылает ответ — не ждите его
        $b24.placement.call('CallCardStartTimer')
      })
    </script>
    ```

{% endlist %}

## Результат команды

В браузере при успехе ответа нет, таймер появляется в карточке. В b24jssdk промис через 900 миллисекунд завершится со значением `{ isSafely: true }`. При ошибке промис вернет массив из раздела [Ошибки](#errors).

В десктоп-приложении Битрикс24 после успешного вызова приходит пустой массив.

```json
[]
```

## Ошибки {#errors}

Ошибка команды приходит в ту же функцию обратного вызова: вместо обычного результата в нее передается массив с объектом, у которого `result` равен `error`.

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
|| `Call card is undefined` | Карточка звонка недоступна | Карточки внешнего звонка нет. В браузере этот код приходит, если команда вызвана:

- до события `BackgroundCallCard::initialized`
- после закрытия карточки
- во время звонка, который зарегистрирован не методом [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md), например звонка самого Битрикс24 ||
|#

Если команда вызвана в другой точке встраивания, функция обратного вызова не будет вызвана вовсе: неизвестную команду интерфейс точки встраивания игнорирует. Проверить, что команда `CallCardStartTimer` доступна, можно методом [BX24.placement.getInterface](../bx24-placement-get-interface.md).

## Продолжите изучение

- [{#T}](./call-card-stop-timer.md)
- [{#T}](./call-card-set-ui-state.md)
- [{#T}](./card.md)
- [{#T}](./events/index.md)
- [{#T}](./index.md)
