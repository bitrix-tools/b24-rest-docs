# Поля задачи 

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Страница помогает разобрать поля, которые возвращают методы [tasks.task.get](./tasks-task-get.md) и [tasks.task.list](./tasks-task-list.md). Для получения метаданных полей используйте метод [tasks.task.getFields](./tasks-task-get-fields.md).

Выбирайте источник в зависимости от задачи:

- `tasks.task.getFields` — получить типы, допустимые значения и обязательность полей
- `tasks.task.get` — получить одну задачу и вычисляемые данные, доступные текущему пользователю
- `tasks.task.list` — получить несколько задач и указать нужные поля в параметре `select`

Метаданные и значения в ответе решают разные задачи. Например, метаданные могут обозначать идентификатор как `integer`, а значение в JSON-ответе возвращается строкой. Таблицы ниже описывают значения ответа методов получения задач.

Доступность записи и изменения полей зависит от роли пользователя, прав на группу, иерархии, статуса задачи и настроек задачи, например `allowChangeDeadline`. Перед изменением задачи проверяйте объект `action`: его логические поля показывают действия, доступные текущему пользователю.

## Поля задачи

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Идентификатор задачи ||
|| **parentId**
[`string`](../data-types.md) | Идентификатор родительской задачи.

Имеет значение `null`, если родительской задачи нет ||
|| **title**
[`string`](../data-types.md) | Название задачи ||
|| **description**
[`string`](../data-types.md) | Описание задачи ||
|| **chatId**
[`integer`](../data-types.md) | Идентификатор чата для [новой карточки задачи](tasks-new.md) ||
|| **mark**
[`string`](../data-types.md) | Оценка задачи. Возможные значения:
`N` — отрицательная
`P` — положительная
`null` — без оценки ||
|| **priority**
[`string`](../data-types.md) | Приоритет задачи. Возможные значения:
- `2` — высокий
- `1` — средний
- `0` — низкий ||
|| **multitask**
[`string`](../data-types.md) | Признак «базовая задача с подзадачами». Возможные значения: 
- `Y` — да
- `N` — нет  ||
|| **notViewed**
[`string`](../data-types.md) | Признак «не просмотрено». Возможные значения: 
- `Y` — не просмотрено
- `N` — просмотрено  ||
|| **replicate**
[`string`](../data-types.md) | Признак «повторять задачу». Возможные значения: 
- `Y` — да, сделать задачу регулярной
- `N` — не повторять ||
|| **stageId**
[`string`](../data-types.md) | Идентификатор стадии ||
|| **sprintId**
[`string`](../data-types.md) | Идентификатор спринта ||
|| **backlogId**
[`string`](../data-types.md) | Идентификатор бэклога ||
|| **createdBy**
[`string`](../data-types.md) | Идентификатор постановщика ||
|| **createdDate**
[`string`](../data-types.md) | Дата создания в формате `ISO 8601` ||
|| **responsibleId**
[`string`](../data-types.md) | Идентификатор ответственного ||
|| **changedBy**
[`string`](../data-types.md) | Идентификатор пользователя, изменившего задачу ||
|| **changedDate**
[`string`](../data-types.md) | Дата изменения в формате `ISO 8601` ||
|| **statusChangedBy**
[`string`](../data-types.md) | Идентификатор пользователя, изменившего статус задачи ||
|| **closedBy**
[`string`](../data-types.md) | Идентификатор пользователя, завершившего задачу. Имеет значение `0`, если задача не завершена ||
|| **closedDate**
[`string`](../data-types.md) | Дата завершения в формате `ISO 8601`. Имеет значение `null`, если задача не завершена ||
|| **activityDate**
[`string`](../data-types.md) | Дата последней активности в формате `ISO 8601` ||
|| **dateStart**
[`string`](../data-types.md) | Дата начала ||
|| **deadline**
[`string`](../data-types.md) | Крайний срок ||
|| **startDatePlan**
[`string`](../data-types.md) | Плановая дата начала.

В методах [создания](./tasks-task-add.md) и [обновления](./tasks-task-update.md) задачи, вместе с `startDatePlan` необходимо передавать `endDatePlan` ||
|| **endDatePlan**
[`string`](../data-types.md) | Плановая дата окончания.

В методах [создания](./tasks-task-add.md) и [обновления](./tasks-task-update.md) задачи, вместе с `endDatePlan` необходимо передавать `startDatePlan` ||
|| **guid**
[`string`](../data-types.md) | Идентификатор `GUID` задачи ||
|| **xmlId**
[`string`](../data-types.md) | Внешний идентификатор ||
|| **commentsCount**
[`string`](../data-types.md) | Количество комментариев ||
|| **serviceCommentsCount**
[`string`](../data-types.md) | Количество системных комментариев ||
|| **allowChangeDeadline**
[`string`](../data-types.md) | Разрешено менять крайний срок. Возможные значения: 
- `Y` — разрешено
- `N` — не разрешено ||
|| **allowTimeTracking**
[`string`](../data-types.md) | Разрешено учитывать время. Возможные значения: 
- `Y` — разрешено
- `N` — не разрешено ||
|| **taskControl**
[`string`](../data-types.md) | Контроль задачи включен. Возможные значения: 
- `Y` — включен
- `N` — отключен ||
|| **addInReport**
[`string`](../data-types.md) | Добавлять в отчет. Возможные значения: 
- `Y` — добавлять 
- `N` — не добавлять  ||
|| **forkedByTemplateId**
[`string`](../data-types.md) | Идентификатор шаблона, если задача создана из шаблона ||
|| **timeEstimate**
[`string`](../data-types.md) | Оценка времени в секундах ||
|| **timeSpentInLogs**
[`string`](../data-types.md) | Фактически затраченное время ||
|| **matchWorkTime**
[`string`](../data-types.md) | Учитывать рабочее время. Возможные значения: 
- `Y` — да
- `N` — нет ||
|| **forumTopicId**
[`string`](../data-types.md) | Идентификатор темы комментариев ||
|| **forumId**
[`string`](../data-types.md) | Идентификатор форума ||
|| **siteId**
[`string`](../data-types.md) | Идентификатор сайта ||
|| **subordinate**
[`string`](../data-types.md) | Признак того, что задача является подзадачей. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **exchangeModified**
[`string`](../data-types.md) | Дата изменения синхронизацией в формате `ISO 8601` ||
|| **exchangeId**
[`string`](../data-types.md) | Идентификатор синхронизации ||
|| **outlookVersion**
[`string`](../data-types.md) | Версия ||
|| **viewedDate**
[`string`](../data-types.md) | Дата просмотра задачи в формате `ISO 8601` ||
|| **sorting**
[`string`](../data-types.md) | Значение сортировки ||
|| **durationFact**
[`string`](../data-types.md) | Фактическая длительность ||
|| **isMuted**
[`string`](../data-types.md) | Признак «без звука». Возможные значения: 
- `Y` — включен
- `N` — выключен ||
|| **isPinned**
[`string`](../data-types.md) | Признак «закреплено». Возможные значения: 
- `Y` — включен
- `N` — выключен ||
|| **isPinnedInGroup**
[`string`](../data-types.md) | Признак «закреплена в группе». Возможные значения: 
- `Y` — закреплена
- `N` — не закреплена  ||
|| **flowId**
[`string`](../data-types.md) | Идентификатор потока ||
|| **descriptionInBbcode**
[`string`](../data-types.md) | Описание в формате BBCode. Возможные значения: 
- `Y` — включено
- `N` — выключено  ||
|| **status**
[`string`](../data-types.md) | Статус задачи. Возможные значения:
- `2` — ждет выполнения
- `3` — выполняется
- `4` — ожидает контроля
- `5` — завершена
- `6` — отложена
- `7` — отклонена. Статус определен в модели задачи, но может отсутствовать в перечне `values` метода `tasks.task.getFields` ||
|| **statusChangedDate**
[`string`](../data-types.md) | Дата изменения статуса в формате `ISO 8601` ||
|| **durationPlan**
[`string`](../data-types.md) | Плановая длительность ||
|| **durationType**
[`string`](../data-types.md) | Единица плановой длительности. Возможные значения: `secs`, `mins`, `hours`, `days`, `weeks`, `monts`, `years`.

Значение `monts` закреплено в контракте API. Передавайте его без исправления на `months` ||
|| **favorite**
[`string`](../data-types.md) | Признак «в избранном». Возможные значения: 
- `Y` — добавлено в избранное
- `N` — не добавлено в избранное ||
|| **groupId**
[`string`](../data-types.md) | Идентификатор группы, к которой привязана задача ||
|| **auditors**
[`array`](../data-types.md) | Список идентификаторов пользователей — наблюдателей за задачей ||
|| **accomplices**
[`array`](../data-types.md) | Список идентификаторов пользователей — соисполнителей ||
|| **checklist**
[`object`](../data-types.md) | Объект с пунктами чек-листа. Ключ — идентификатор пункта, значение — объект с [описанием пункта](#checklist-item) ||
|| **group**
[`object`](../data-types.md) | Объект с [описанием группы](#group) ||
|| **creator**
[`object`](../data-types.md) | Объект с [описанием пользователя](#user) — постановщика задачи ||
|| **responsible**
[`object`](../data-types.md) | Объект с [описанием пользователя](#user) — ответственного за задачу ||
|| **accomplicesData**
[`object`](../data-types.md) | Объект с описанием пользователей — соисполнителей.

Ключ объекта — идентификатор пользователя, а значение — объект с [описанием пользователя](#user).

Если соисполнителей нет, поле может содержать пустой массив `[]` ||
|| **auditorsData**
[`object`](../data-types.md) | Объект с описанием пользователей — наблюдателей за задачей. 

Ключ объекта — идентификатор пользователя, а значение — объект с [описанием пользователя](#user) ||
|| **newCommentsCount**
[`integer`](../data-types.md) | Количество новых комментариев ||
|| **action**
[`object`](../data-types.md) | Объект с [описанием доступных действий](#action) над задачей ||
|| **checkListTree**
[`object`](../data-types.md) | Объект с [описанием дерева чек-листа](#checklisttree) ||
|| **checkListCanAdd**
[`boolean`](../data-types.md) | Можно ли добавлять пункты чек-листа ||
|| **ufCrmTask**
[`array`](../data-types.md) | Список привязок к элементам CRM в формате:
- `L_XX` — лид
- `D_XX` — сделка
- `C_XX` — контакт
- `CO_XX` — компания
- `SI_XX` — счет
- `TXX_XX` — смарт-процесс ||
|| **ufTaskWebdavFiles**
[`array`](../data-types.md) | Список файлов с Диска ||
|| **ufMailMessage**
[`string`](../data-types.md) | Письмо email ||
|| **UF_\***
[`any`](../data-types.md) | Пользовательские поля. 

Подробнее в статье [{#T}](./user-field/index.md) ||
|#

## Пользовательские поля

Чтобы получить пользовательские поля задачи, используйте методы выборки [tasks.task.get](./tasks-task-get.md) и [tasks.task.list](./tasks-task-list.md). Укажите нужные поля в параметре `SELECT`.

Системные поля `UF_CRM_TASK`, `UF_TASK_WEBDAV_FILES` и `UF_MAIL_MESSAGE` не возвращаются по умолчанию. Укажите одно из этих полей в `SELECT` — вернутся все три. В ответе поля возвращаются в camelCase: `ufCrmTask`, `ufTaskWebdavFiles`, `ufMailMessage`.

## Объект checklist.item {#checklist-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Идентификатор пункта ||
|| **taskId**
[`string`](../data-types.md) | Идентификатор задачи ||
|| **createdBy**
[`string`](../data-types.md) | Идентификатор автора пункта ||
|| **parentId**
[`string`](../data-types.md) | Родительский пункт. Значение `0` означает корневой пункт ||
|| **title**
[`string`](../data-types.md) | Заголовок пункта ||
|| **sortIndex**
[`string`](../data-types.md) | Индекс сортировки ||
|| **isComplete**
[`string`](../data-types.md) | Признак завершенности. Возможные значения: 
- `Y` — пункт выполнен
- `N` — пункт не выполнен ||
|| **isImportant**
[`string`](../data-types.md) | Признак важности. Возможные значения: 
- `Y` — важный
- `N` — не важный ||
|| **toggledBy**
[`string`](../data-types.md) | Идентификатор пользователя, изменившего статус пункта ||
|| **toggledDate**
[`string`](../data-types.md) | Дата изменения статуса пункта в формате `ISO 8601` ||
|| **ufChecklistFiles**
[`boolean`](../data-types.md) | Признак наличия файлов в пункте ||
|| **members**
[`array`](../data-types.md) | Список участников пункта ||
|| **attachments**
[`array`](../data-types.md) | Список вложений пункта ||
|| **entityId**
[`string`](../data-types.md) | Идентификатор задачи ||
|| **action**
[`object`](../data-types.md) | Объект с [описанием доступных действий](#checklist-item-action) над пунктом ||
|#

### Объект checklist.item.action {#checklist-item-action}

#|
|| **Название**
`тип` | **Описание** ||
|| **modify**
[`boolean`](../data-types.md) | Доступно изменение пункта ||
|| **remove**
[`boolean`](../data-types.md) | Доступно удаление пункта ||
|| **toggle**
[`boolean`](../data-types.md) | Доступно переключение статуса пункта ||
|| **add**
[`boolean`](../data-types.md) | Доступно добавление подпункта ||
|| **addAccomplice**
[`boolean`](../data-types.md) | Доступно добавление соисполнителя в пункт ||
|#

## Объект group {#group}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Идентификатор группы ||
|| **name**
[`string`](../data-types.md) | Название группы ||
|| **opened**
[`boolean`](../data-types.md) | Признак открытой группы ||
|| **membersCount**
[`integer`](../data-types.md) | Количество участников группы ||
|| **image**
[`string`](../data-types.md) | URL изображения группы ||
|| **additionalData**
[`array`](../data-types.md) | Дополнительные данные группы ||
|#

## Объект с описанием пользователя {#user}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Идентификатор пользователя ||
|| **name**
[`string`](../data-types.md) | Имя и фамилия пользователя ||
|| **link**
[`string`](../data-types.md) | Ссылка на профиль пользователя ||
|| **icon**
[`string`](../data-types.md) | URL аватара пользователя ||
|| **workPosition**
[`string`](../data-types.md) | Должность пользователя ||
|#

## Объект action {#action}

#|
|| **Название**
`тип` | **Описание** ||
|| **accept**
[`boolean`](../data-types.md) | Доступно принять задачу. Устаревшее поле, больше не используется ||
|| **decline**
[`boolean`](../data-types.md) | Доступно отказаться от задачи. Устаревшее поле, больше не используется ||
|| **complete**
[`boolean`](../data-types.md) | Доступно завершить задачу ||
|| **approve**
[`boolean`](../data-types.md) | Доступно принять работу исполнителя по задаче при включенном контроле `taskControl` ||
|| **disapprove**
[`boolean`](../data-types.md) | Доступно выбрать, что исполнителю нужно доделать работу по задаче при включенном контроле `taskControl` ||
|| **start**
[`boolean`](../data-types.md) | Доступно начать выполнение ||
|| **pause**
[`boolean`](../data-types.md) | Доступно приостановить выполнение ||
|| **delegate**
[`boolean`](../data-types.md) | Доступно делегирование ||
|| **remove**
[`boolean`](../data-types.md) | Доступно удаление задачи ||
|| **edit**
[`boolean`](../data-types.md) | Доступно редактирование ||
|| **defer**
[`boolean`](../data-types.md) | Доступно отложить задачу ||
|| **renew**
[`boolean`](../data-types.md) | Доступно возобновление ||
|| **create**
[`boolean`](../data-types.md) | Доступно создание связанных задач ||
|| **changeDeadline**
[`boolean`](../data-types.md) | Доступно изменение крайнего срока ||
|| **checklistAddItems**
[`boolean`](../data-types.md) | Доступно добавление пунктов чек-листа ||
|| **addFavorite**
[`boolean`](../data-types.md) | Доступно добавление в избранное ||
|| **deleteFavorite**
[`boolean`](../data-types.md) | Доступно удаление из избранного ||
|| **rate**
[`boolean`](../data-types.md) | Доступно выставление оценки ||
|| **take**
[`boolean`](../data-types.md) | Доступно взять задачу в работу ||
|| **edit.originator**
[`boolean`](../data-types.md) | Доступно редактирование постановщика ||
|| **checklist.reorder**
[`boolean`](../data-types.md) | Доступна смена порядка пунктов чек-листа ||
|| **elapsedtime.add**
[`boolean`](../data-types.md) | Доступно добавление трудозатрат ||
|| **dayplan.timer.toggle**
[`boolean`](../data-types.md) | Доступно управление таймером в плане на день ||
|| **edit.plan**
[`boolean`](../data-types.md) | Доступно редактирование плановых параметров ||
|| **checklist.add**
[`boolean`](../data-types.md) | Доступно добавление чек-листа ||
|| **favorite.add**
[`boolean`](../data-types.md) | Доступно добавление в избранное ||
|| **favorite.delete**
[`boolean`](../data-types.md) | Доступно удаление из избранного ||
|#

## Объект checkListTree {#checklisttree}

#|
|| **Название**
`тип` | **Описание** ||
|| **nodeId**
[`integer`](../data-types.md) | Идентификатор корневого узла дерева чек-листа ||
|| **fields**
[`object`](../data-types.md) | Объект с [описанием полей узла](#checklisttree-fields) ||
|| **action**
[`array`](../data-types.md) | Массив доступных действий для узла ||
|| **descendants**
[`array`](../data-types.md) | Массив дочерних узлов ||
|#

### Объект checkListTree.fields {#checklisttree-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Идентификатор пункта для корня ||
|| **copiedId**
[`string`](../data-types.md) | Идентификатор источника при копировании ||
|| **entityId**
[`string`](../data-types.md) | Идентификатор задачи ||
|| **userId**
[`integer`](../data-types.md) | Идентификатор пользователя, формирующего дерево ||
|| **createdBy**
[`string`](../data-types.md) | Идентификатор автора пункта ||
|| **parentId**
[`string`](../data-types.md) | Идентификатор родителя ||
|| **title**
[`string`](../data-types.md) | Заголовок пункта ||
|| **sortIndex**
[`string`](../data-types.md) | Индекс сортировки ||
|| **displaySortIndex**
[`string`](../data-types.md) | Отображаемый индекс сортировки ||
|| **isComplete**
[`boolean`](../data-types.md) | Признак завершенности пункта ||
|| **isImportant**
[`boolean`](../data-types.md) | Признак важности пункта ||
|| **completedCount**
[`integer`](../data-types.md) | Количество завершенных подпунктов ||
|| **members**
[`array`](../data-types.md) | Массив участников пункта ||
|| **attachments**
[`array`](../data-types.md) | Массив вложений пункта ||
|| **nodeId**
[`string`](../data-types.md) | Идентификатор узла ||
|#

## Продолжите изучение

- [Получить метаданные полей задачи](./tasks-task-get-fields.md)
- [Получить задачу](./tasks-task-get.md)
- [Получить список задач](./tasks-task-list.md)
