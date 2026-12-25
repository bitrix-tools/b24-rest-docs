# Установить обработчик события интерфейса BX24.placement.bindEvent

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `BX24.placement.bindEvent` устанавливает обработчик события интерфейса. Событие должно быть зарегистрировано текущей точкой встраивания, иначе подписка не сработает.

```js
BX24.placement.bindEvent(event, callback);
```

## Когда использовать

Подписка нужна, когда виджет должен сразу отвечать на то, что происходит в интерфейсе:

- в карточке звонка сменилось состояние звонка — виджет обновляет свои данные
- оператор нажал кнопку «Завершить» — приложение телефонии завершает разговор в своем WebRTC-клиенте
- пользователь перешел к другому периоду в календаре — виджет загружает события за этот период

Это события интерфейса, а не [события REST](../../events/index.md). Обработчик выполняется в браузере и работает, пока виджет открыт. Если приложение должно узнавать об изменениях и без открытого виджета, например о создании сделки, подпишите его на событие REST методом [event.bind](../../events/event-bind.md).

## Параметры

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **event***
[`string`](../../data-types.md) | Имя события, на которое подписывается обработчик ||
|| **callback***
[`callable`](../../data-types.md) | Функция обратного вызова. Данные события приходят в нее первым аргументом.

Тип данных зависит от события: объект, строка или логическое значение. Если у события данных нет, в BX24.js приходит пустой массив ||
|#

Подписывайтесь на каждое событие отдельно и один раз — при загрузке виджета. Отписаться от события нельзя, а повторный вызов с тем же именем добавит второй обработчик. События, которые пришли до подписки, виджет не получит.

## Какие события доступны {#events}

Набор событий задает точка встраивания, в которой открыт виджет.

#|
|| **Точка встраивания** | **События** ||
|| [`CALL_CARD`](./call-card/index.md) | `CallCard::EntityChanged`, `CallCard::BeforeClose`, `CallCard::CallStateChanged` ||
|| [`PAGE_BACKGROUND_WORKER`](./page-background-worker/events/index.md) | 16 событий `BackgroundCallCard::*` — от `initialized` до нажатий кнопок оператора ||
|| [`CALENDAR_GRIDVIEW`](../../calendar/calendar-grid-view.md) | `Calendar.customView:refreshEntries`, `Calendar.customView:decreaseViewRangeDate`, `Calendar.customView:increaseViewRangeDate`, `Calendar.customView:adjustToDate` ||
|| [`CRM_DETAIL_SEARCH`](../crm/detail-search.md), [`CRM_REQUISITE_AUTOCOMPLETE`](../crm/requisites-autocomplete/requisite-autocomplete.md) | `onCrmEntityIsNeedToCreate` — пользователь выбрал вариант, предложенный приложением ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример подписывает виджет, открытый в карточке звонка `CALL_CARD`, на смену состояния звонка.

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.bindEvent('CallCard::CallStateChanged', function (callState) {
                console.log(callState);
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 — инициализированный экземпляр SDK, см. руководство по началу работы
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    await $b24.placement.bindEvent('CallCard::CallStateChanged', (callState: string) => {
      console.log(callState)
    })
    ```

- JS (UMD)

    ```html
    <!-- Загрузка SDK в UMD-сборке, глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        await $b24.placement.bindEvent('CallCard::CallStateChanged', (callState) => {
          console.log(callState)
        })
      })
    </script>
    ```

{% endlist %}

Фоновый виджет `PAGE_BACKGROUND_WORKER` подписывается так же, только на свои события `BackgroundCallCard::*`:

```js
BX24.placement.bindEvent('BackgroundCallCard::initialized', function (eventData) {
    console.log(eventData);
});
```

## Результат

В BX24.js метод ничего не возвращает, данные приходят в `callback` при каждом наступлении события.

В b24jssdk метод возвращает промис. Если событие пришло в первые 900 миллисекунд после подписки, его данные вернет промис, а следующие события придут в `callback`.

Событие [CallCard::CallStateChanged](./call-card/call-card-call-state-changed.md) передает строку — состояние звонка:

```json
"connected"
```

Событие [BackgroundCallCard::initialized](./page-background-worker/events/initialized.md) передает объект с данными звонка. Сокращенный пример:

```json
{
    "CALL_ID": "externalCall.a33fa16db5c695dbda7d8dadb66696a2.1795102259",
    "PHONE_NUMBER": "+79001234567",
    "CRM_ENTITY_TYPE": "CONTACT",
    "CRM_ENTITY_ID": 123,
    "CALL_DIRECTION": "outgoing",
    "CALL_STATE": "idle"
}
```

Полный состав данных описан на странице конкретного события.

Вернуть значение обратно в Битрикс24 из обработчика нельзя: события односторонние, реакция приложения — это отдельный вызов команды или метода REST.

## Ошибки

Подписку на незарегистрированное событие Битрикс24 игнорирует молча, ошибка не приходит.

Проверьте два условия:

- виджет открыт в той точке встраивания, где событие зарегистрировано. Текущую точку показывает [BX24.placement.info](bx24-placement-info.md)
- имя события передано без опечаток и с учетом регистра. Список доступных событий возвращает [BX24.placement.getInterface](bx24-placement-get-interface.md)

## Продолжите изучение

- [{#T}](bx24-placement-info.md)
- [{#T}](bx24-placement-get-interface.md)
- [{#T}](bx24-placement-call.md)
- [{#T}](index.md)
