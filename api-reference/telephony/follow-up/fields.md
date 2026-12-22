# Поля Follow-up звонков

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Follow-up звонка содержит метаданные звонка, участников, записи и AI-блоки: транскрипцию, обзор, саммари, инсайты и оценку эффективности.

Поля можно передавать в параметре `select` методов [call.followup.list](./call-followup-list.md), [call.followup.get](./call-followup-get.md), [syncconnector.followup.list](./syncconnector-followup-list.md) и [syncconnector.followup.get](./syncconnector-followup-get.md). Все четыре метода возвращают одни и те же поля, но набор полей без `select` у них разный — он описан в параметре `select` на странице каждого метода. Список полей можно получить и программно методами [call.followup.field.list](./call-followup-field-list.md), [call.followup.field.get](./call-followup-field-get.md), [syncconnector.followup.field.list](./syncconnector-followup-field-list.md) и [syncconnector.followup.field.get](./syncconnector-followup-field-get.md).

У звонков Битрикс24 Синк часть полей заполнена иначе. Это не зависит от того, какие методы вернули Follow-up: [call.followup.*](./index.md#all-methods) или [syncconnector.followup.*](./index.md#sync-methods). Разница описана в разделе [Отличия полей в Битрикс24 Синк](#sync). Методам `call.followup.*` нужен scope `call`, методам `syncconnector.followup.*` — scope `syncconnector`. Какие Follow-up доступны пользователю, описано в разделе [Доступ к данным](./index.md#access).

## Какие поля можно передать в select {#select-paths}

В `select` можно передать поля [корневого объекта](#root-object) и доступные вложенные пути AI-блоков:

- `transcription`, `transcription.language`, `transcription.segments`
- `overview`, `overview.topic`, `overview.detailedTakeaways`, `overview.meetingType`, `overview.agenda`, `overview.agreements`, `overview.actionItems`, `overview.meetings`, `overview.contextualSuggestions`
- `summary`
- `insights`, `insights.speakerEvaluationAvailable`, `insights.speakerAnalysis`, `insights.meetingStrengths`, `insights.meetingWeaknesses`, `insights.speechStyleInfluence`, `insights.engagementLevel`, `insights.areasOfResponsibility`, `insights.finalRecommendations`
- `evaluation`, `evaluation.efficiencyValue`, `evaluation.calendar`, `evaluation.criteria`

У блока `summary` вложенных путей нет: передайте `summary` целиком. Путь `summary.segments` метод не примет и вернет ошибку `Unknown select field "summary.segments".`

Нельзя передавать в `select` поля внутри элементов массивов. Например, вместо `participants.name` передайте `participants`, вместо `overview.actionItems.actionItem` передайте `overview.actionItems`. Метод вернет весь массив с доступными полями.

Блок целиком и путь через точку возвращают разный объем. Например, вызов [call.followup.get](./call-followup-get.md) с `"select": ["callId", "overview.actionItems", "insights.speakerAnalysis"]` вернет `callId`, объект `overview` только с массивом `actionItems` и объект `insights` только с массивом `speakerAnalysis`. Остальные поля блоков, например `overview.topic` и `insights.meetingStrengths`, в ответ не попадут. Чтобы получить все поля блока, передайте его имя без точки, например `"overview"`. Поле `callId` метод возвращает всегда, даже если его нет в `select`.

Пути через точку выгоднее в списках. Блоки `transcription`, `overview`, `insights` целиком и путь `transcription.segments` тяжелые: если они есть в `select`, метод [call.followup.list](./call-followup-list.md) уменьшает переданный `pagination.limit` до `20`. Без `pagination.limit` метод вернет до `50` элементов и с тяжелыми блоками. Остальные пути через точку, например `overview.actionItems` и `insights.speakerAnalysis`, лимит не уменьшают — максимум остается `200`. В методе [syncconnector.followup.list](./syncconnector-followup-list.md) правило другое: любой AI-блок или его путь через точку в `select` ограничивает ответ `20` элементами, даже без `pagination.limit`.

## Корневой объект {#root-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **callId**
[`integer`](../../data-types.md) | Идентификатор Follow-up:

- у звонка Битрикс24 — идентификатор звонка
- у звонка Битрикс24 Синк — значение строится из идентификатора страницы подробного разбора и зависит от метода, подробнее в разделе [Отличия полей в Битрикс24 Синк](#sync) ||
|| **source**
[`string`](../../data-types.md) | Источник Follow-up:

- `call` — звонок Битрикс24
- `sync` — звонок Битрикс24 Синк

Поле приходит, только если передать его в `select` ||
|| **callType**
[`integer`](../../data-types.md) | Тип звонка:

- `1` — мгновенный звонок
- `2` — постоянная конференция
- `3` — большая комната ||
|| **chatId**
[`integer`](../../data-types.md) | Идентификатор чата, к которому относится звонок. Если чата нет, значение равно `null` ||
|| **initiatorId**
[`integer`](../../data-types.md) | Идентификатор пользователя, который начал звонок. У звонка Битрикс24 Синк значение равно `null` ||
|| **startDate**
[`string`](../../data-types.md) | Дата начала звонка в формате ISO 8601 ||
|| **endDate**
[`string`](../../data-types.md) | Дата окончания звонка в формате ISO 8601. Если звонок еще идет, значение равно `null` ||
|| **durationSeconds**
[`integer`](../../data-types.md) | Длительность звонка в секундах ||
|| **uuid**
[`string`](../../data-types.md) | UUID сессии звонка ||
|| **language**
[`string`](../../data-types.md) | Код языка транскрипции, например `ru` или `en`. Совпадает с полем `transcription.language` последней транскрипции звонка. Если транскрипции нет, значение равно `null` ||
|| **version**
[`integer`](../../data-types.md) | Максимальная версия схемы среди сохраненных AI-блоков. Версия растет при смене формата блока, например блок `insights` версии `2` содержит оценку спикеров. По полю можно понять, в каком формате сохранены AI-блоки звонка ||
|| **participants**
[`array`](../../data-types.md) | Участники звонка [(подробное описание)](#participant) ||
|| **outcomes**
[`array`](../../data-types.md) | Список готовых AI-блоков:

- `transcription` — транскрипция звонка
- `overview` — обзор встречи
- `summary` — саммари звонка
- `insights` — инсайты и анализ спикеров
- `evaluation` — оценка эффективности встречи ||
|| **createdAt**
[`string`](../../data-types.md) | Дата, когда по звонку сохранен последний AI-блок, в формате ISO 8601 ||
|| **tracks**
[`array`](../../data-types.md) | Аудиозапись звонка: последняя загруженная запись, не больше одного элемента. Если записи нет, массив пустой [(подробное описание)](#track) ||
|| **transcription**
[`object`](../../data-types.md) | Транскрипция звонка [(подробное описание)](#transcription) ||
|| **overview**
[`object`](../../data-types.md) | Обзор встречи [(подробное описание)](#overview) ||
|| **summary**
[`object`](../../data-types.md) | Саммари звонка по отрезкам времени [(подробное описание)](#summary) ||
|| **insights**
[`object`](../../data-types.md) | Инсайты и анализ спикеров [(подробное описание)](#insights) ||
|| **evaluation**
[`object`](../../data-types.md) | Оценка эффективности встречи [(подробное описание)](#evaluation) ||
|#

## Отличия полей в Битрикс24 Синк {#sync}

У Follow-up звонков Битрикс24 Синк ключи и типы полей те же, что у звонков Битрикс24, но у части полей значения другие. Это действует и в [call.followup.*](./index.md#all-methods), и в [syncconnector.followup.*](./index.md#sync-methods):

#|
|| **Название**
`тип` | **Значение в Битрикс24 Синк** ||
|| **callId**
[`integer`](../../data-types.md) | Строится из идентификатора страницы подробного разбора. Один звонок может дать несколько страниц, по одной на каждую часть звонка.

- [syncconnector.followup.*](./index.md#sync-methods) возвращают идентификатор страницы
- [call.followup.*](./index.md#all-methods) возвращают `10000000000` плюс идентификатор страницы ||
|| **source**
[`string`](../../data-types.md) | Всегда `sync`. Поле приходит, только если передать его в `select` ||
|| **callType**
[`integer`](../../data-types.md) | Всегда `1` ||
|| **initiatorId**
[`integer`](../../data-types.md) | Всегда `null`: Синк не передает в Битрикс24, кто начал звонок ||
|| **startDate**
[`string`](../../data-types.md) | Начало части звонка. Если у страницы нет границ части звонка — время, когда страница подробного разбора стала доступна ||
|| **endDate**
[`string`](../../data-types.md) | Конец части звонка. Если у страницы нет границ части звонка — `null` ||
|| **durationSeconds**
[`integer`](../../data-types.md) | Длительность части звонка в секундах. Если у страницы нет границ части звонка — `null` ||
|| **uuid**
[`string`](../../data-types.md) | Ключ звонка Синка, общий для всех его частей: по нему можно собрать страницы одного звонка. Значение не в формате UUID ||
|| **participants**
[`array`](../../data-types.md) | Пользователи Битрикс24, которые говорили в этой части звонка. Гостей в списке нет ||
|| **participants[].talkedSeconds**
[`integer`](../../data-types.md) | Сколько секунд пользователь говорил — сумма длительностей его фрагментов расшифровки. Без расшифровки — `null` ||
|| **createdAt**
[`string`](../../data-types.md) | Время, когда страница подробного разбора стала доступна ||
|| **tracks**
[`array`](../../data-types.md) | Аудиозапись Follow-up на Диске. Поле `type` всегда равно `record`, `callId` — то же значение, что в корневом поле `callId`. Массив пустой, если записи нет или у пользователя нет доступа к файлу ||
|#

## Объект participants[] {#participant}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **talkedSeconds**
[`integer`](../../data-types.md) | Время участия пользователя в звонке в секундах: от первого подключения до последнего присутствия в звонке. У звонка Битрикс24 Синк поле означает, сколько секунд пользователь говорил. Подробнее — в разделе [Отличия полей в Битрикс24 Синк](#sync) ||
|| **name**
[`string`](../../data-types.md) | Имя пользователя ||
|| **avatar**
[`string`](../../data-types.md) | URL аватара пользователя ||
|| **workPosition**
[`string`](../../data-types.md) | Должность пользователя ||
|#

## Объект tracks[] {#track}

#|
|| **Название**
`тип` | **Описание** ||
|| **trackId**
[`integer`](../../data-types.md) | Идентификатор записи звонка ||
|| **type**
[`string`](../../data-types.md) | Тип записи. Всегда `record` — аудиозапись звонка ||
|| **fileId**
[`integer`](../../data-types.md) | Внутренний идентификатор файла в хранилище Битрикс24. Для методов `disk.*` не подходит, используйте `diskFileId` ||
|| **diskFileId**
[`integer`](../../data-types.md) | Идентификатор файла на Диске. Передайте его в параметр `id` метода [disk.file.get](../../disk/file/disk-file-get.md), чтобы получить файл ||
|| **duration**
[`integer`](../../data-types.md) | Длительность записи в секундах ||
|| **fileSize**
[`integer`](../../data-types.md) | Размер файла в байтах ||
|| **fileName**
[`string`](../../data-types.md) | Имя файла ||
|| **mimeType**
[`string`](../../data-types.md) | MIME-тип файла ||
|| **callId**
[`integer`](../../data-types.md) | Идентификатор Follow-up, то же значение, что в корневом поле `callId` ||
|| **relUrl**
[`string`](../../data-types.md) | Относительный URL файла. Открывается только в браузере пользователя, авторизованного в Битрикс24 ||
|| **url**
[`string`](../../data-types.md) | Абсолютный URL для скачивания файла. Открывается только в браузере пользователя, авторизованного в Битрикс24. Чтобы получить файл из приложения, используйте `diskFileId` ||
|| **dateCreate**
[`string`](../../data-types.md) | Дата регистрации записи в формате ISO 8601 ||
|#

## Объект transcription {#transcription}

#|
|| **Название**
`тип` | **Описание** ||
|| **language**
[`string`](../../data-types.md) | Код языка транскрипции ||
|| **segments**
[`array`](../../data-types.md) | Реплики в хронологическом порядке [(подробное описание)](#transcription-segment) ||
|#

### Объект transcription.segments[] {#transcription-segment}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор пользователя, который произнес реплику ||
|| **userName**
[`string`](../../data-types.md) | Имя пользователя ||
|| **start**
[`string`](../../data-types.md) | Время начала реплики относительно начала звонка в формате `HH:MM:SS` ||
|| **end**
[`string`](../../data-types.md) | Время окончания реплики относительно начала звонка в формате `HH:MM:SS` ||
|| **text**
[`string`](../../data-types.md) | Текст реплики. Формат упоминаний пользователей задает параметр запроса `mentionFormat`: `bb` (по умолчанию), `html` или `none` ||
|#

## Объект overview {#overview}

#|
|| **Название**
`тип` | **Описание** ||
|| **topic**
[`string`](../../data-types.md) | Краткая тема встречи ||
|| **detailedTakeaways**
[`string`](../../data-types.md) | Развернутые итоги встречи ||
|| **meetingType**
[`object`](../../data-types.md) | Тип встречи:

- `explanation` — объяснение типа встречи
- `typeTag` — код типа встречи
- `title` — название типа встречи ||
|| **agenda**
[`object`](../../data-types.md) | Повестка встречи:

- `explanation` — описание повестки
- `quote` — цитата из звонка ||
|| **agreements**
[`array`](../../data-types.md) | Договоренности. Каждый элемент может содержать:

- `agreement` — текст договоренности
- `quote` — цитату из звонка ||
|| **actionItems**
[`array`](../../data-types.md) | Действия по итогам встречи. Каждый элемент может содержать:

- `actionItem` — действие с упоминаниями участников, формат упоминаний задает параметр запроса `mentionFormat`
- `actionItemMentionLess` — действие без упоминаний участников
- `quote` — цитату из звонка
- `quoteAuthorId` — идентификатор пользователя, который произнес цитату. Если у говорящего нет пользователя на портале — `null`
- `quoteAuthorName` — имя говорящего. Может быть `null`
- `quoteStart` — время начала фрагмента расшифровки с цитатой относительно начала звонка в формате `HH:MM:SS`

Поля `quoteAuthorId`, `quoteAuthorName` и `quoteStart` приходят, только если цитата найдена в расшифровке звонка ||
|| **meetings**
[`array`](../../data-types.md) | Запланированные последующие встречи. Каждый элемент может содержать:

- `meeting` — описание встречи с упоминаниями участников, формат упоминаний задает параметр запроса `mentionFormat`
- `meetingMentionLess` — описание встречи без упоминаний участников
- `quote` — цитату из звонка
- `quoteAuthorId` — идентификатор пользователя, который произнес цитату. Если у говорящего нет пользователя на портале — `null`
- `quoteAuthorName` — имя говорящего. Может быть `null`
- `quoteStart` — время начала фрагмента расшифровки с цитатой относительно начала звонка в формате `HH:MM:SS`

Поля `quoteAuthorId`, `quoteAuthorName` и `quoteStart` приходят, только если цитата найдена в расшифровке звонка ||
|| **contextualSuggestions**
[`array`](../../data-types.md) | Действия, которые AI предлагает выполнить после встречи. Если AI ничего не предложил — пустой массив. Каждый элемент содержит:

- `text` — текст кнопки действия
- `kind` — вид действия: `link` — открыть ссылку, `put` — вставить текст в поле ввода сообщения
- `link` — путь на портале или внешняя ссылка, которую нужно открыть. Приходит для `kind` = `link`
- `inputDraft` — текст для поля ввода сообщения. Приходит для `kind` = `put` ||
|#

## Объект summary {#summary}

#|
|| **Название**
`тип` | **Описание** ||
|| **segments**
[`array`](../../data-types.md) | Сегменты саммари [(подробное описание)](#summary-segment) ||
|#

### Объект summary.segments[] {#summary-segment}

#|
|| **Название**
`тип` | **Описание** ||
|| **start**
[`string`](../../data-types.md) | Время начала сегмента относительно начала звонка в формате `HH:MM:SS` ||
|| **end**
[`string`](../../data-types.md) | Время окончания сегмента относительно начала звонка в формате `HH:MM:SS` ||
|| **title**
[`string`](../../data-types.md) | Заголовок сегмента ||
|| **summary**
[`string`](../../data-types.md) | Саммари сегмента ||
|#

## Объект insights {#insights}

#|
|| **Название**
`тип` | **Описание** ||
|| **speakerEvaluationAvailable**
[`boolean`](../../data-types.md) | Доступна ли оценка спикеров. Значение `true` возможно только у Битрикс24 в России, Беларуси, Кыргызстане, Армении, Азербайджане и Грузии, в остальных регионах значение равно `false`. Если `false`, поле `speakerAnalysis` не содержит данных: при запросе блока `insights` или пути `insights.speakerAnalysis` оно равно `null`, в остальных случаях его нет в ответе ||
|| **speakerAnalysis**
[`array`](../../data-types.md) | Анализ по спикерам [(подробное описание)](#speaker-analysis). Элементы отсортированы по убыванию доли речи `talkPercentage`, при равной доле — по убыванию оценки `efficiencyValue` ||
|| **meetingStrengths**
[`array`](../../data-types.md) | Сильные стороны встречи. Каждый элемент содержит:

- `strengthTitle` — название сильной стороны
- `strengthExplanation` — объяснение сильной стороны ||
|| **meetingWeaknesses**
[`array`](../../data-types.md) | Слабые стороны встречи. Каждый элемент содержит:

- `weaknessTitle` — название слабой стороны
- `weaknessExplanation` — объяснение слабой стороны ||
|| **speechStyleInfluence**
[`string`](../../data-types.md) | Оценка влияния стиля коммуникации на результат встречи ||
|| **engagementLevel**
[`string`](../../data-types.md) | Оценка вовлеченности участников ||
|| **areasOfResponsibility**
[`string`](../../data-types.md) | Области ответственности, определенные по итогам встречи ||
|| **finalRecommendations**
[`string`](../../data-types.md) | Рекомендации для следующих встреч ||
|#

### Объект insights.speakerAnalysis[] {#speaker-analysis}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **detailedInsight**
[`string`](../../data-types.md) | Подробный анализ участия спикера ||
|| **efficiencyValue**
[`integer`](../../data-types.md) | Оценка эффективности спикера от `0` до `100` ||
|| **evaluationCriteria**
[`object`](../../data-types.md) | Карта критериев оценки. Ключ — код критерия, значение — объект с полями:

- `value` — результат проверки критерия, булево значение
- `criteria` — описание критерия
- `title` — название критерия ||
|| **talkPercentage**
[`integer`](../../data-types.md) | Доля речи спикера в процентах. Поле добавляется по данным транскрипции ||
|| **duration**
[`integer`](../../data-types.md) | Длительность речи спикера в секундах. Поле добавляется по данным транскрипции ||
|| **durationFormat**
[`string`](../../data-types.md) | Отформатированная длительность речи спикера. Поле добавляется по данным транскрипции ||
|#

## Объект evaluation {#evaluation}

#|
|| **Название**
`тип` | **Описание** ||
|| **efficiencyValue**
[`integer`](../../data-types.md) | Общая оценка эффективности встречи от `0` до `100` ||
|| **calendar**
[`object`](../../data-types.md) | Оценка календарного планирования. Содержит поле:

- `overhead` — встреча вышла за запланированное время, булево значение ||
|| **criteria**
[`object`](../../data-types.md) | Карта критериев оценки. Ключ — код критерия, значение — объект с полями:

- `value` — результат проверки критерия, булево значение
- `criteria` — описание критерия
- `thoughts` — пояснение оценки
- `title` — название критерия ||
|#
