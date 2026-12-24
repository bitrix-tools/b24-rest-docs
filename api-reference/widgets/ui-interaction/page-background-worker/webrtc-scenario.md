# Сценарий встраивания WebRTC

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Приложение телефонии со своим WebRTC-клиентом один раз регистрирует в Битрикс24 фоновый обработчик. Затем при каждом звонке обработчик регистрирует звонок, управляет его карточкой и после разговора завершает звонок. Команды и события карточки перечислены в обзоре раздела [{#T}](./index.md).

## Регистрация обработчика

Для WebRTC-клиента используйте точку встраивания `PAGE_BACKGROUND_WORKER` — невидимый фрейм, который загружается на каждой странице Битрикс24. Обработчик в нем работает, даже когда карточки звонка еще нет, поэтому клиент может принять звонок и сам показать карточку.

Точка встраивания [CALL_CARD](../../telephony/call-card.md) решает другую задачу: виджет в ней — вкладка внутри уже открытой карточки. Она подходит, чтобы показать оператору данные во время разговора.

Приложение регистрирует обработчик один раз методом [placement.bind](../../placement-bind.md) из своего интерфейса, например при установке. Приложению нужны скоупы `placement` и `telephony`. Кто может вызывать [placement.bind](../../placement-bind.md), описано на странице метода. Обработчик начнет загружаться, когда установка приложения завершится.

Примеры написаны на [BX24.js](../../../../sdk/bx24-js-sdk/index.md) — библиотеку подключают на странице приложения. Пример регистрации:

```js
BX24.callMethod(
    'placement.bind',
    {
        PLACEMENT: 'PAGE_BACKGROUND_WORKER',
        HANDLER: 'https://your-domain.com/widgets/call-worker.html',
        TITLE: 'WebRTC-клиент',
        OPTIONS: {
            errorHandlerUrl: 'https://your-domain.com/widgets/call-worker-error.php'
        }
    },
    function (result) {
        if (result.error()) {
            console.error(result.error());
        } else {
            console.log(result.data()); // true
        }
    }
);
```

Тот же вызов на других языках показан в статье [{#T}](../../universal/background-worker.md).

Важное отличие от других точек — обязательный параметр `OPTIONS[errorHandlerUrl]`. Виджет загружается на каждой странице, поэтому обработчик должен отвечать быстро: если фрейм обработчика загружается дольше пяти секунд и это повторяется больше десяти раз за сутки на одном Битрикс24, регистрация удаляется. Об удалении Битрикс24 сообщает запросом на адрес из `errorHandlerUrl`, после чего обработчик нужно зарегистрировать заново. Подробнее — в статье [{#T}](../../universal/background-worker.md).

## Обработка звонка

Код всех шагов работает в фоновом обработчике. Пример показывает входящий звонок, отличия исходящего — [ниже](#outgoing).

### 1. Подписаться на события карточки

Подпишитесь на события методом [BX24.placement.bindEvent](../bx24-placement-bind-event.md) при загрузке обработчика: событие, которое пришло до подписки, он не получит.

Управлять карточкой можно только после события [BackgroundCallCard::initialized](./events/initialized.md) — оно приходит, когда карточка создана. Исключение — команда [CallCardGetListUiStates](./call-card-get-list-ui-states.md), ей карточка не нужна.

```js
let callId = null;
let startedAt = 0;

BX24.ready(function () {
    BX24.init(function () {
        BX24.placement.bindEvent('BackgroundCallCard::initialized', function (eventData) {
            callId = eventData.CALL_ID;
            startedAt = 0; // разговор еще не начался
            // входящий: кнопки «Ответить» и «Пропустить», исходящий: «Позвонить»
            setCardState(eventData.CALL_DIRECTION === 'outgoing' ? 'outgoing' : 'incoming');
        });

        BX24.placement.bindEvent('BackgroundCallCard::answerButtonClick', function () {
            // здесь соедините звонок в своем WebRTC-клиенте
            startedAt = Date.now();
            setCardState('connected');
        });

        BX24.placement.bindEvent('BackgroundCallCard::skipButtonClick', function () {
            // здесь отклоните звонок в своем WebRTC-клиенте
            finishCall('603'); // отклонено
        });

        BX24.placement.bindEvent('BackgroundCallCard::hangupButtonClick', function () {
            // здесь завершите разговор в своем WebRTC-клиенте
            finishCall(startedAt ? '200' : '603-S'); // успешный звонок или отмена до разговора
        });
    });
});

function setCardState(uiState) {
    BX24.placement.call('CallCardSetUiState', {uiState: uiState}, function (result) {
        console.log(result); // [] — состояние изменено
    });
}
```

Функция `finishCall` закрывает карточку и завершает звонок. Ее код — в [третьем шаге](#finish).

Если карточка загружает данные CRM, раньше `initialized` приходит событие [BackgroundCallCard::entityChanged](./events/entity-changed.md) с номером собеседника и привязкой к CRM.

### 2. Зарегистрировать звонок

Когда WebRTC-клиент начал обрабатывать звонок, вызовите метод [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md). Он показывает карточку сотруднику из параметра `USER_ID`. Передайте сотрудника, в браузере которого работает обработчик. Его идентификатор возвращает метод [user.current](../../../user/user-current.md) — для этого метода приложению нужен дополнительный скоуп: `user`, `user_brief` или `user_basic`.

```js
BX24.callMethod(
    'telephony.externalCall.register',
    {
        USER_ID: 1,                  // оператор, которому Битрикс24 покажет карточку
        PHONE_NUMBER: '+79001234567', // номер собеседника
        TYPE: 2,                     // 2 — входящий звонок
        SHOW: 1                      // показать карточку сразу
    },
    function (result) {
        if (result.error()) {
            console.error(result.error());
        } else {
            console.log(result.data().CALL_ID); // тот же идентификатор придет в событии initialized
        }
    }
);
```

### 3. Завершить звонок {#finish}

Когда разговор закончен, закройте карточку командой [CallCardClose](./call-card-close.md) и завершите звонок методом [telephony.externalCall.finish](../../../telephony/telephony-external-call-finish.md). Метод сохранит звонок в статистике, а если звонок связан с объектом CRM — создаст в CRM дело. Коды результата для `STATUS_CODE` перечислены на странице метода.

```js
function finishCall(statusCode) {
    const duration = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0;

    BX24.placement.call('CallCardClose', {}, function (result) {
        console.log(result); // [] — карточка закрыта
    });

    BX24.callMethod(
        'telephony.externalCall.finish',
        {
            CALL_ID: callId,
            USER_ID: 1,              // тот же оператор, что при регистрации звонка
            DURATION: duration,      // длительность разговора в секундах
            STATUS_CODE: statusCode  // код результата звонка
        },
        function (result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
}
```

Если звонок завершил собеседник, события карточки не будет. Вызовите `finishCall`, когда о завершении сообщит ваш WebRTC-клиент: с кодом `200` после разговора или `304`, если входящий звонок остался без ответа.

### Чем отличается исходящий звонок {#outgoing}

1. При регистрации передайте `TYPE: 1`
2. В событии `BackgroundCallCard::initialized` придет `CALL_DIRECTION` со значением `outgoing`. По нему код из первого шага включит состояние `outgoing` с кнопкой «Позвонить»
3. По событию [BackgroundCallCard::makeCallButtonClick](./events/make-call-button-click.md) начните звонок в своем WebRTC-клиенте и включите состояние `connectingOutgoing`
4. Когда собеседник ответил, запомните время в `startedAt` и включите состояние `connected`

Завершают исходящий звонок той же функцией `finishCall`.

В состоянии `outgoing` оператор может закрыть карточку клавишей Esc. События при этом не будет, и звонок останется незавершенным. Предусмотрите его завершение, например по таймауту.

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./card.md)
- [{#T}](./events/index.md)
- [{#T}](../../universal/background-worker.md)
