# Управление карточкой звонка WebRTC-клиента: обзор команд и событий

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Точку встраивания `PAGE_BACKGROUND_WORKER` используют приложения телефонии, которым нужно работать с карточкой звонка из фонового невидимого фрейма на страницах Битрикс24. Через js-интерфейс точки встраивания приложение меняет вид карточки и узнает о действиях оператора.

{% note warning "" %}

Команды и события этого раздела — не методы REST. Приложение вызывает их в браузере через js-интерфейс точки встраивания: команды — методом [BX24.placement.call](../bx24-placement-call.md), подписку на события — методом [BX24.placement.bindEvent](../bx24-placement-bind-event.md). Запросов к `/rest/` с именами `CallCardSetUiState` или `BackgroundCallCard::initialized` не существует.

{% endnote %}

> Быстрый переход: [все команды и события](#all-methods)
>
> Пользовательская документация: [Карточка звонка](https://helpdesk.bitrix24.ru/open/18425138/)

## Как начать работу с PAGE_BACKGROUND_WORKER

1. Зарегистрируйте точку встраивания `PAGE_BACKGROUND_WORKER` методом [placement.bind](../../placement-bind.md). Метод работает только из контекста приложения: вебхуком точку не привязать. Кто может регистрировать виджеты, указано на странице метода
2. При регистрации передайте обязательный параметр `OPTIONS[errorHandlerUrl]`. Общий обработчик этой точки у приложения может быть только один. Если нужны и персональные обработчики для отдельных пользователей, регистрируйте их раньше общего, иначе метод вернет ошибку `ERROR_PLACEMENT_MAX_COUNT`. Подробности — в статье [{#T}](../../universal/background-worker.md)
3. Проверьте сценарий регистрации и требования к обработчику на странице [{#T}](./webrtc-scenario.md)
4. Подпишитесь на события карточки методом [BX24.placement.bindEvent](../bx24-placement-bind-event.md) при загрузке фонового обработчика: события, отправленные до подписки, он не получит
5. Зарегистрируйте звонок методом [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md) — он же показывает карточку звонка
6. Дождитесь события [BackgroundCallCard::initialized](./events/initialized.md): оно сообщает, что карточка создана
7. Управляйте карточкой командами через [BX24.placement.call](../bx24-placement-call.md). До шестого шага работает только команда [CallCardGetListUiStates](./call-card-get-list-ui-states.md)

Команды и события работают только с карточкой внешнего звонка, который зарегистрирован на пятом шаге. При обычном звонке Битрикс24 карточка выглядит так же, но управлять ею приложение не может.

Минимальный рабочий цикл: приложение ждет создания карточки, переводит ее в нужное состояние и слушает кнопки оператора.

```js
BX24.ready(function () {
    BX24.init(function () {
        BX24.placement.bindEvent('BackgroundCallCard::initialized', function (eventData) {
            // eventData: {CALL_ID: 'externalCall.6e8971b8...', PHONE_NUMBER: '+74012001001', CALL_DIRECTION: 'incoming', ...}
            // карточка создана — для входящего звонка показываем «Ответить» и «Пропустить»
            BX24.placement.call('CallCardSetUiState', {uiState: 'incoming'}, function (result) {
                console.log(result); // [] — состояние изменено
            });
        });

        BX24.placement.bindEvent('BackgroundCallCard::answerButtonClick', function () {
            // оператор ответил — соединяем звонок и показываем кнопки разговора
            BX24.placement.call('CallCardSetUiState', {uiState: 'connected'}, function (result) {
                console.log(result);
            });
        });

        BX24.placement.bindEvent('BackgroundCallCard::hangupButtonClick', function () {
            // оператор нажал «завершить» — завершаем звонок в своем WebRTC-клиенте
        });
    });
});
```

## Как устроен вызов команды точки встраивания

Команду вызывают по имени: первым аргументом [BX24.placement.call](../bx24-placement-call.md) передают имя команды, вторым — объект параметров, третьим — функцию обратного вызова. Если у команды нет параметров, вторым аргументом передают пустой объект `{}`. Его можно не указывать — тогда в BX24.js вторым аргументом идет функция обратного вызова. Какие параметры принимает каждая команда, показано в таблице [обзора команд](#all-methods).

Результат зависит от команды.

- Команды управления карточкой — `CallCardSetMute`, `CallCardSetHold`, `CallCardSetUiState`, `CallCardSetCardTitle`, `CallCardSetStatusText`, `CallCardClose` — передают в функцию обратного вызова пустой массив `[]`
- `CallCardGetListUiStates` возвращает массив кодов состояний, например `["incoming", "outgoing", "connected"]`. Полный список — на странице [команды](./call-card-get-list-ui-states.md)
- `CallCardStartTimer` и `CallCardStopTimer` в браузере не вызывают функцию обратного вызова вовсе: при успехе результата не будет. В десктоп-приложении Битрикс24 они возвращают пустой массив

Если карточки звонка нет, в браузере все команды, кроме `CallCardGetListUiStates`, вместо результата передают ошибку:

```json
[
    {
        "result": "error",
        "errorCode": "Call card is undefined"
    }
]
```

Если команду вызвали в другой точке встраивания, функция обратного вызова не сработает вовсе — интерфейс точки встраивания игнорирует незнакомую команду.

События приходят в функцию обратного вызова, переданную в [BX24.placement.bindEvent](../bx24-placement-bind-event.md). Какие данные передает каждое событие, показано в таблице [обзора событий](./events/index.md#all-events).

Как устроена сама карточка, какие у нее области и какие кнопки доступны в каждом состоянии, показано на странице [{#T}](./card.md).

## Обзор команд и событий {#all-methods}

> Scope: [`placement`](../../../scopes/permissions.md) — регистрация точки встраивания, [`telephony`](../../../scopes/permissions.md) — регистрация звонка, поднимающего карточку
>
> Кто может выполнять команды: сотрудник, которому Битрикс24 показал карточку, если у него есть доступ к приложению

{% list tabs %}

- Команды

    #|
    || **Команда** | **Описание** | **Параметры** ||
    || [CallCardSetMute](./call-card-set-mute.md) | Переключает кнопку микрофона в карточке | `muted` ||
    || [CallCardSetHold](./call-card-set-hold.md) | Переключает кнопку удержания в карточке | `held` ||
    || [CallCardSetUiState](./call-card-set-ui-state.md) | Меняет состояние интерфейса карточки звонка | `uiState`, необязательный `disableAutoStartTimer` ||
    || [CallCardGetListUiStates](./call-card-get-list-ui-states.md) | Возвращает доступные состояния интерфейса карточки | нет ||
    || [CallCardSetCardTitle](./call-card-set-card-title.md) | Меняет заголовок карточки звонка | `title` ||
    || [CallCardSetStatusText](./call-card-set-status-text.md) | Меняет текст статуса под данными клиента | `statusText` ||
    || [CallCardStartTimer](./call-card-start-timer.md) | Показывает таймер и запускает отсчет времени разговора | нет ||
    || [CallCardStopTimer](./call-card-stop-timer.md) | Останавливает отсчет времени разговора | нет ||
    || [CallCardClose](./call-card-close.md) | Закрывает карточку звонка | нет ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [BackgroundCallCard::initialized](./events/initialized.md) | После создания карточки звонка ||
    || [BackgroundCallCard::addCommentButtonClick](./events/add-comment-button-click.md) | При сохранении комментария в карточке звонка ||
    || [BackgroundCallCard::muteButtonClick](./events/mute-button-click.md) | При нажатии на кнопку микрофона ||
    || [BackgroundCallCard::holdButtonClick](./events/hold-button-click.md) | При нажатии на кнопку удержания звонка ||
    || [BackgroundCallCard::closeButtonClick](./events/close-button-click.md) | При нажатии на кнопку закрытия карточки звонка ||
    || [BackgroundCallCard::transferButtonClick](./events/transfer-button-click.md) | При выборе оператора для перевода звонка ||
    || [BackgroundCallCard::cancelTransferButtonClick](./events/cancel-transfer-button-click.md) | При нажатии на кнопку «вернуться к звонку» ||
    || [BackgroundCallCard::completeTransferButtonClick](./events/complete-transfer-button-click.md) | При нажатии на кнопку «перенаправить» ||
    || [BackgroundCallCard::hangupButtonClick](./events/hang-up-button-click.md) | При нажатии на кнопку «завершить» ||
    || [BackgroundCallCard::nextButtonClick](./events/next-button-click.md) | При нажатии на кнопку «следующий». В текущей версии приложению не приходит ||
    || [BackgroundCallCard::skipButtonClick](./events/skip-button-click.md) | При нажатии на кнопку «пропустить» ||
    || [BackgroundCallCard::answerButtonClick](./events/answer-button-click.md) | При нажатии на кнопку «ответить» ||
    || [BackgroundCallCard::entityChanged](./events/entity-changed.md) | При загрузке или смене связанного со звонком объекта CRM ||
    || [BackgroundCallCard::makeCallButtonClick](./events/make-call-button-click.md) | При нажатии на кнопку «позвонить» или «перезвонить» ||
    || [BackgroundCallCard::dialpadButtonClick](./events/dialpad-button-click.md) | При нажатии на одну из цифровых кнопок телефона ||
    || [BackgroundCallCard::notifyAdminButtonClick](./events/notify-admin-button-click.md) | При нажатии на кнопку «уведомить администратора» ||
    |#

{% endlist %}

## Типовые ошибки

#|
|| **Проблема** | **Причина и что сделать** ||
|| Команда возвращает `Call card is undefined` | Карточка еще не создана или уже закрыта. Вызывайте команды только после события [BackgroundCallCard::initialized](./events/initialized.md) ||
|| Функция обратного вызова не срабатывает вовсе | Виджет открыт не в точке встраивания `PAGE_BACKGROUND_WORKER` либо имя команды набрано с ошибкой. Сверьте список доступных команд методом [BX24.placement.getInterface](../bx24-placement-get-interface.md). У команд `CallCardStartTimer` и `CallCardStopTimer` молчание в браузере — штатное поведение при успехе ||
|| Виджет в нужной точке встраивания, но события не приходят и команды дают `Call card is undefined` | Звонок не внешний. Зарегистрируйте его методом [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md): для звонков самого Битрикс24 этот интерфейс не работает ||
|| Команда возвращает `missing field muted`, `missing field held`, `missing field title` или `missing field statusText` | Не передан обязательный параметр команды. Коды приходят только из десктоп-приложения Битрикс24. Код `missing field muted` приходит одним объектом, без обертки в массив ||
|| Команда `CallCardSetUiState` возвращает `Invalid ui state` | Передан неизвестный код состояния. Получите список кодов командой [CallCardGetListUiStates](./call-card-get-list-ui-states.md) ||
|| Обработчик перестал вызываться, регистрация пропала | Виджет отвечал дольше пяти секунд больше десяти раз за сутки, и Битрикс24 удалил регистрацию, сообщив об этом на `OPTIONS[errorHandlerUrl]`. Подробности — в статье [{#T}](../../universal/background-worker.md) ||
|#

## Продолжите изучение

- [{#T}](./webrtc-scenario.md)
- [{#T}](./card.md)
- [{#T}](./events/index.md)
- [{#T}](../../universal/background-worker.md)
- [{#T}](../index.md)
