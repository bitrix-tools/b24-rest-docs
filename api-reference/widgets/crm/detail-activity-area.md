# Дополнительные возможности точки CRM_XXX_DETAIL_ACTIVITY, CRM_DYNAMIC_XXX_DETAIL_ACTIVITY

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement, crm`](../../scopes/permissions.md)
>
> Кто может работать с виджетом: пользователь с доступом на изменение элемента

Точки `CRM_XXX_DETAIL_ACTIVITY` и `CRM_DYNAMIC_XXX_DETAIL_ACTIVITY` добавляют пункт приложения над таймлайном карточки элемента CRM. Вместо собственного интерфейса в iframe приложение может показать в этом пункте штатный интерфейс Битрикс24: текст, ссылки, поля ввода, списки и кнопки.

Для регистрации виджета используйте метод [placement.bind](../placement-bind.md). Базовые возможности точки описаны в статье [Кнопка над таймлайном карточки элемента](./detail-activity.md).

[Скачать пример приложения с использованием этой точки.](https://helpdesk.bitrix24.ru/examples/timeline_activity_placement_einvoice.zip)

## Куда встраивается виджет

#|
|| **Код точки встраивания** | **Место** ||
|| `CRM_XXX_DETAIL_ACTIVITY` | Пункт над таймлайном карточки стандартного объекта CRM. Вместо `XXX` укажите тип объекта, например `DEAL` ||
|| `CRM_DYNAMIC_XXX_DETAIL_ACTIVITY` | Пункт над таймлайном карточки пользовательского типа объектов CRM. Вместо `XXX` укажите числовой идентификатор типа объекта ||
|#

Пользователь открывает пункт приложения в карточке элемента. Если при регистрации передано `useBuiltInInterface: Y`, приложение сначала загружается в скрытом iframe, а затем формирует интерфейс вызовом `setLayout`.

## Параметр OPTIONS

Штатный интерфейс включается параметром `useBuiltInInterface` при регистрации точки. Полный список параметров `OPTIONS` описан на странице [{#T}](./detail-activity.md).

При значении `useBuiltInInterface = Y` интерфейс строится по структуре [LayoutDto](#LayoutDto), процесс работы с ним описан [ниже](#Interface).

## Что получает обработчик

При загрузке приложения Битрикс24 передает в `placementOptions` контекст текущего элемента:

```json
{
  "entityTypeId": 2,
  "entityId": 123,
  "useBuiltInInterface": "Y"
}
```

#|
|| **Поле**
`тип` | **Описание** ||
|| **entityTypeId**
[`integer`](../../data-types.md) | Идентификатор типа объекта CRM ||
|| **entityId**
[`integer`](../../data-types.md) | Идентификатор элемента CRM, в карточке которого открыт виджет ||
|| **useBuiltInInterface**
[`string`](../../data-types.md) | Признак использования штатного интерфейса. Для описанного на странице сценария имеет значение `Y` ||
|#

## Пример регистрации 

```js
BX24.callMethod(
  'placement.bind',
  {
    'PLACEMENT': 'CRM_DEAL_DETAIL_ACTIVITY',
    'HANDLER': 'https://your-handler-uri.ru',
    'TITLE': 'Мой виджет',
    'OPTIONS': {
      'useBuiltInInterface': 'Y',
      'newUserNotificationTitle': 'Встречайте новое приложение',
      'newUserNotificationText': 'E-invoice поможет работать со счетами'
    }
  }
);
```

 ![img_15.png 11569](_images/f6081652-9fee-439d-b7c8-378411be9782.png)

## Работа с интерфейсом виджета {#Interface}

Взаимодействие происходит через метод [BX24.placement.call](../ui-interaction/bx24-placement-call.md). Цикл работы приложения при использовании штатного интерфейса Битрикс24 `useBuiltInInterface = Y`:

1. Загрузка iframe.

   Приложение загружается в скрытом iframe. В `placementOptions` передаются:
   - `entityTypeId`
   - `entityId`
   - `useBuiltInInterface: Y`

2. Отрисовка интерфейса. 
   
   Когда приложение загружено, оно должно вызвать `setLayout`, чтобы отрисовать первичное состояние виджета.

   ```js
   BX24.placement.call('setLayout', LayoutDto, callback);
   ```

3. Реакция на действия.

	Если приложение отобразило в интерфейсе интерактивные элементы, например ссылки, оно может зарегистрировать обработчик  `bindLayoutEventCallback`, чтобы обрабатывать реакцию на взаимодействие с элементами.

	```js
	BX24.placement.call('bindLayoutEventCallback', null, callback);
	```

4. Управление состоянием элементов.

	Можно изменить внешний вид конкретного элемента интерфейса и его видимость через `setLayoutItemState`.

	```js
	BX24.placement.call('setLayoutItemState', { id: '...', visible: true/false, properties: {...} }, callback);
	```

5. Управление кнопками.

	Можно изменить внешний вид кнопок нижней части интерфейса через `setPrimaryButtonState` и `setSecondaryButtonState`.

	```js
	BX24.placement.call('setPrimaryButtonState', {...}, callback);
	BX24.placement.call('setSecondaryButtonState', {...}, callback);
	```

6. Завершение работы.

	Когда процесс работы пользователя с виджетом завершен или если пользователь нажал «отмена», необходимо вызвать `finish`. Таймлайн будет переключен на таб по умолчанию.

	```js
	BX24.placement.call('finish');
	```

7. Блокировка интерфейса.

	На время длительных операций, например сохранения, интерфейс можно заблокировать вызвав `lock`. Для разблокировки вызвать `unlock`.

	```js
	BX24.placement.call('lock');   // блокировка
	BX24.placement.call('unlock'); // разблокировка
	```

8. Отслеживание изменений элемента.

	Для отслеживания изменений полей элемента, например чтобы перерисовать интерфейс в зависимости от значения поля, можно зарегистрировать обработчик `bindEntityUpdateCallback`. Коллбек будет вызван сразу после сохранения полей в редакторе.

	```js
	BX24.placement.call('bindEntityUpdateCallback', null, callback);
	```

## Внешний вид интерфейса LayoutDto {#LayoutDto}

#|
|| **Название**
`тип` | **Описание** ||
|| **blocks**
[`ContentBlockDto[]`](#contentblockdto) | Ассоциативный массив объектов, описывающих контентные блоки. Ключи массива — идентификаторы блоков ||
|| **primaryButton**
[`ButtonDto`](#buttondto) | Основная кнопка. Обычно завершает обработку данных, сохраняет их ||
|| **secondaryButton**
[`ButtonDto`](#buttondto) | Дополнительная кнопка. Обычно отменяет процесс обработки данных ||
|#

Нажатие на активные кнопки вызывает коллбеки: 

- `primaryButton` — коллбек `BX24.placement.call('bindPrimaryButtonClickCallback', null, callback)`
- `secondaryButton` — коллбек `BX24.placement.call('bindSecondaryButtonClickCallback', null, callback)`

### ContentBlockDto {#contentblockdto}

Контентные блоки основной области, их можно сочетать и гибко собирать различные интерфейсы.

Общая структура блока:

```json
{
  "type": "string",
  "visible": true,
  "properties": {}
}
```

- `type` — тип блока, строка,
- `visible` — управление видимостью блока, булевое поле. Изменение видимости позволяет организовывать динамические интерфейсы. По умолчанию = `true`.
- `properties` — набор свойств конкретного блока.

#### Типы контентных блоков

| Тип | Название |
|-----|-------------------|
| `text` | [Текст](#text) |
| `link` | [Ссылка](#link) |
| `withTitle` | [Блок с заголовком](#withTitle) |
| `lineOfBlocks` | [Несколько контент-блоков в одну строку](#lineOfBlocks) |
| `dropdownMenu` | [Выпадающий список](#dropdownMenu) |
| `input` | [Поле с вводом текста](#input) |
| `textarea` | [Поле ввода многострочного текста](#textarea) |
| `select` | [Поле ввода с выбором из списка](#select) |
| `list` | [Ненумерованный список](#list) |
| `section` | [Раздел](#section) |

#### Текст {#text}

Блок с выводом отформатированного текста.

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **value***
[`string`](../../data-types.md) \| [`double`](../../data-types.md) | Текст или число ||
|| **multiline**
[`boolean`](../../data-types.md) | Обработка переносов строк. Если `true`, символы `\n` будут заменены на `<br>`. 
По умолчанию `false` ||
|| **bold**
[`boolean`](../../data-types.md) | Жирный текст. По умолчанию `false` ||
|| **size**
[`string`](../../data-types.md) | Размер текста. Доступные значения: 
- `xs`, 
- `sm`, 
- `md` — по умолчанию, 
- `lg`, 
- `xl` ||
|| **color**
[`string`](../../data-types.md) | Цвет текста. Доступные значения: 
- `base_50`, 
- `base_60`, 
- `base_70`, 
- `base_90`, 
- `primary`, 
- `warning`, 
- `danger`, 
- `success` ||
|#


```json
{
  "type": "text",
  "properties": {
    "value": "Здравствуйте!\nМы начинаем.",
    "multiline": true,
    "bold": true,
    "size": "lg",
    "color": "base_90"
  }
}
```

![text](_images/text.png)

#### Ссылка {#link}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **text***
[`string`](../../data-types.md) | Текст ссылки, HTML теги не поддерживаются ||
|| **action***
[`ActionDto`](#actiondto) | Действие по нажатию на ссылку ||
|| **size**
[`string`](../../data-types.md) | Размер текста. Доступные значения: 
- `xs`, 
- `sm`, 
- `md` — по умолчанию, 
- `lg`, 
- `xl` ||
|| **bold**
[`boolean`](../../data-types.md) | Жирный текст. По умолчанию `false` ||
|#


```json
{
  "type": "link",
  "properties": {
    "text": "Открыть сделку",
    "action": { "type": "redirect", "value": "/crm/deal/details/123/" },
    "bold": true
  }
}
```

![link](_images/link.png)

#### Блок с заголовком {#withTitle}

Блок выводит название и значение. В качестве значения можно использовать другой контент-блок.

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **title***
[`string`](../../data-types.md) | Текст заголовка ||
|| **inline**
[`boolean`](../../data-types.md) | Показывать название и значение в одну строку. По умолчанию `false` ||
|| **titleWidth**
[`string`](../../data-types.md) | Ширина заголовка, применяется если `inline=true`. Доступные значения:
- `sm`,
- `md` — по умолчанию,
- `lg` ||
|| **block***
[`ContentBlockDto`](#contentblockdto) | Контент-блок, являющийся значением. Поддерживаются блоки с типами `text`, `link`, `lineOfBlocks` ||
|#

Пример с контент-блоком типа текст:

```json
{
  "type": "withTitle",
  "properties": {
    "title": "Заголовок",
    "block": {
      "type": "text",
      "properties": {
        "value": "Какое-то значение"
      }
    }
  }
}
```

![withTitle1](_images/withTitle1.png)

Пример с контент-блоком типа ссылка:

```json
{
  "type": "withTitle",
  "properties": {
    "title": "Заголовок 2",
    "block": {
      "type": "link",
      "properties": {
        "text": "Открыть сделку",
        "action": {
          "type": "redirect",
          "value": "/crm/deal/details/123/"
        }
      }
    },
    "inline": true
  }
}
```

![withTitle2](_images/withTitle2.png)

#### Несколько контент-блоков в одну строку {#lineOfBlocks}

Блок выводит в одну строку несколько контент-блоков типа текст, ссылка или выпадающий список. Это позволяет выводить одной строкой текст с разным форматированием, ссылками и списками.

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **blocks***
[`ContentBlockDto[]`](#contentblockdto) | Ассоциативный массив контент-блоков. Поддерживаются блоки с типами `text`, `link`, `dropdownMenu` ||
|#

```json
{
  "type": "lineOfBlocks",
  "properties": {
    "blocks": {
      "text": {
        "type": "text",
        "properties": {
          "value": "Какой-то текст"
        }
      },
      "link": {
        "type": "link",
        "properties": {
          "text": "ссылка",
          "action": {
            "type": "redirect",
            "value": "/crm/deal/details/123/"
          }
        }
      },
      "boldText": {
        "type": "text",
        "properties": {
          "value": "жирный текст",
          "bold": true
        }
      }
    }
  }
}
```

![lineOfBlocks](_images/lineOfBlocks.png)

#### Выпадающий список {#dropdownMenu}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **selectedValue**
[`string`](../../data-types.md) | Текущее выбранное значение. Если не заполнено, будет использовано первое значение из списка ||
|| **values***
[`object`](../../data-types.md) | Объект, в котором названия свойств это код варианта значения `supplier`, а значения свойств — значение, которое увидит пользователь `поставщик` ||
|#

```json
{
  "type": "dropdownMenu",
  "properties": {
    "selectedValue": "client",
    "values": {
      "": "- не выбрано -",
      "supplier": "поставщик",
      "client": "клиент"
    }
  }
}
```

![dropdownMenu](_images/dropdownMenu.png)

Чтобы отслеживать изменения значений, зарегистрируйте коллбек:

- `BX24.placement.call('bindValueChangeCallback', null, Callback)` для получения изменений в любом из блоков
- `BX24.placement.call('bindValueChangeCallback', 'id блока', Callback)` для получения изменений значения только этого блока.

При изменении значения в коллбек придет `id` блока выпадающего списка и его текущее значение: `{id: "clientMenu", value: "client"}`.

#### Поле с вводом текста {#input}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../data-types.md) | Заголовок поля ||
|| **value**
[`string`](../../data-types.md) | Текст поля ||
|| **placeholder**
[`string`](../../data-types.md) | Плейсхолдер. Будет показан, если поле не заполнено ||
|| **disabled**
[`boolean`](../../data-types.md) | Если передано `true`, поле будет заблокировано для редактирования. По умолчанию `false` ||
|| **errorText**
[`string`](../../data-types.md) | Сообщение об ошибке. Если передан не пустой `errorText`, текущее значение поля не прошло валидацию. Пользователю будет показана ошибка ||
|#

```json
{
  "type": "input",
  "properties": {
    "value": "aaa@mail.domain",
    "placeholder": "Введите email",
    "title": "Email",
    "errorText": "Некорректное значение"
  }
}
```

![input](_images/input.png)

Чтобы отслеживать изменения значений, зарегистрируйте коллбек:

- `BX24.placement.call('bindValueChangeCallback', null, Callback)` для получения изменений в любом из блоков
- `BX24.placement.call('bindValueChangeCallback', 'id блока', Callback)` для получения изменений значения только этого блока.

При изменении значения в коллбек придет `id` поля ввода текста и его текущее значение: `{id: "email", value: "aaa@mail.domain"}`.

#### Поле ввода многострочного текста {#textarea}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../data-types.md) | Заголовок поля ||
|| **value**
[`string`](../../data-types.md) | Текст поля ||
|| **placeholder**
[`string`](../../data-types.md) | Плейсхолдер. Будет показан, если поле не заполнено ||
|| **disabled**
[`boolean`](../../data-types.md) | Если передано `true`, поле будет заблокировано для редактирования. По умолчанию `false` ||
|| **errorText**
[`string`](../../data-types.md) | Сообщение об ошибке. Если передан не пустой `errorText`, текущее значение поля не прошло валидацию. Пользователю будет показана ошибка  ||
|#

```json
{
  "type": "textarea",
  "properties": {
    "value": "Пройти через калитку\nСвернуть налево",
    "title": "Дополнительная информация"
  }
}
```

![textarea](_images/textarea.png)

Чтобы отслеживать изменения значений, зарегистрируйте коллбек:

- `BX24.placement.call('bindValueChangeCallback', null, Callback)` для получения изменений в любом из блоков
- `BX24.placement.call('bindValueChangeCallback', 'id блока', Callback)` для получения изменений значения только этого блока.

При изменении значения в коллбек придет `id` поля ввода текста и его текущее значение:  `{id: "description", value: "Пройти через калитку\nСвернуть налево"}`.

#### Поле ввода с выбором из списка {#select}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../data-types.md) | Заголовок поля ||
|| **selectedValue**
[`string`](../../data-types.md) | Текущее выбранное значение. Если не заполнено, будет использовано первое значение из списка ||
|| **values***
[`object`](../../data-types.md) | Объект, в котором названия свойств это код варианта значения `msk`, а значения свойств — значение, которое увидит пользователь `Москва` ||
|| **disabled**
[`boolean`](../../data-types.md) | Если передано `true`, поле будет заблокировано для редактирования. По умолчанию `false` ||
|| **errorText**
[`string`](../../data-types.md) | Сообщение об ошибке. Если передан не пустой `errorText`, текущее значение поля не прошло валидацию. Пользователю будет показана ошибка  ||
|#

```json
{
  "type": "select",
  "properties": {
    "selectedValue": "spb",
    "values": {
      "msk": "Москва",
      "spb": "Санкт-Петербург",
      "kld": "Калининград"
    },
    "title": "Город"
  }
}
```

![select](_images/select.png)

Чтобы отслеживать изменения значений, зарегистрируйте коллбек:

- `BX24.placement.call('bindValueChangeCallback', null, Callback)` для получения изменений в любом из блоков
- `BX24.placement.call('bindValueChangeCallback', 'id блока', Callback)` для получения изменений значения только этого блока.

При изменении значения в коллбек придет `id` поля и его текущее значение: `{id: "city", value: "msk"}`.

#### Ненумерованный список {#list}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **blocks***
[`ContentBlockDto[]`](#contentblockdto) | Ассоциативный массив контент-блоков. Поддерживаются блоки с типами `text`, `link`, `lineOfBlocks` ||
|#

```json
{
  "type": "list",
  "properties": {
    "blocks": {
      "li1": {
        "type": "text",
        "properties": {
          "value": "Импорт элементов CRM без реквизитов",
          "color": "base_70"
        }
      },
      "li2": {
        "type": "link",
        "properties": {
          "text": "Начало работы с CRM",
          "action": {
            "type": "layoutEvent",
            "value": "link2ItemClicked!"
          }
        }
      },
      "li3": {
        "type": "text",
        "properties": {
          "value": "Как сконвертировать лид",
          "bold": true,
          "color": "base_90"
        }
      }
    }
  }
}
```

![list](_images/list.png)

#### Раздел {#section}

Блок выводит сгруппированный набор блоков. Возможен вариант с картинкой.

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **blocks***
[`ContentBlockDto[]`](#contentblockdto) | Ассоциативный массив контент-блоков. Поддерживаются все виды блоков, кроме `section` ||
|| **imageSrc**
[`string`](../../data-types.md) | Полный путь до картинки ||
|| **imageSize**
[`string`](../../data-types.md) | Размер картинки. Доступные значения:
- `lg` — по умолчанию,
- `md`,
- `sm` ||
|| **type**
[`string`](../../data-types.md) | Внешний вид. Доступные значения:
- `default` — по умолчанию,
- `primary`,
- `warning`,
- `danger`,
- `success`,
- `withBorder` ||
|#

Пример с несколькими блоками и изображением:

```json
{
  "type": "section",
  "properties": {
    "type": "withBorder",
    "imageSrc": "https://www.1c-bitrix.ru/images/content_ru/products/box/bus.png",
    "blocks": {
      "header": {
        "type": "text",
        "properties": {
          "value": " Отправьте клиенту ссылку на встречу",
          "size": "xl",
          "color": "base_90"
        }
      },
      "notes": {
        "type": "list",
        "properties": {
          "blocks": {
            "li1": {
              "type": "text",
              "properties": {
                "value": "Клиент сам выберет удобный слот",
                "color": "base_70"
              }
            },
            "li2": {
              "type": "text",
              "properties": {
                "value": "Встреча появится у вас в делах",
                "color": "base_70"
              }
            }
          }
        }
      },
      "howto": {
        "type": "link",
        "properties": {
          "text": "Как это работает?",
          "action": {
            "type": "openRestApp",
            "value": "howto"
          }
        }
      }
    }
  }
}
```

![section](_images/section.png)

Пример с одним блоком без изображения:

```json
{
	"type": "section",
	"properties": {
		"type": "danger",
		"blocks": {
			"erroMessage": {
				"type": "text",
				"properties": {
					"value": "Произошла ошибка. Попробуйте еще раз.",
					"color": "danger"
				}
			}
		}
	}
}
```

![section2](_images/section2.png)

### ButtonDto {#buttondto}

Кнопка в нижней части интерфейса.

#|
|| **Название**
`тип` | **Описание** ||
|| **title***
[`string`](../../data-types.md) | Текст кнопки ||
|| **state**
[`string`](../../data-types.md) | Состояние. Доступные значения: 
- `loading` — отображается индикатор загрузки
- `disabled` ||
|#

По умолчанию кнопка активна, параметр `state` можно не передавать.

### ActionDto {#actiondto}

Действие определяет реакцию на нажатие ссылки или другого интерактивного элемента. Доступные виды действий:

- [переход по ссылке](#click)
- [JS-событие](#js)
- [открытие слайдера приложения](#slider)

#### Переход по ссылке {#click}

Переход по ссылке возможен в двух вариантах:

- слайдер, если это относительная ссылка на стандартные объекты Битрикс24, поддерживающие работу в слайдере,
- обычный переход по ссылке в остальных случаях.

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
`const` | Тип действия. Должно иметь значение `redirect` ||
|| **value***
[`string`](../../data-types.md) | URI ссылки. Например: `https://ya.ru` или `/crm/deal/details/1/` для объектов Битрикс24 ||
|#

```json
{
  "type": "redirect",
  "value": "/crm/deal/details/1/"
}
```

#### JS-событие {#js}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
`const` | Тип действия. Должно иметь значение `layoutEvent` ||
|| **value***
[`string`](../../data-types.md) | Идентификатор события. Например: `doSomething` или `start_processing` ||
|#

```json
{
  "type": "layoutEvent",
  "value": "clicked"
}
```

Вызов действия вызывает обработчик, который зарегистрирован через `BX24.placement.call('bindLayoutEventCallback', null, Callback)` или  `BX24.placement.call('bindLayoutEventCallback', 'id блока', Callback)`.

В обработчик будет передано `value` действия и `id` блока, который вызвал действие: `{id: "myLink", value: "clicked"}`.

#### Открытие слайдера приложения {#slider}

Вызов действия откроет слайдер приложения, зарегистрировавшего виджет. В слайдер будет передан контекст:

- `entityTypeId` — идентификатор типа объекта, к которому привязано дело
- `entityId` — идентификатор элемента

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
`const` | Тип действия. Должно иметь значение `openRestApp` ||
|| **value**
[`object`](../../data-types.md) \| [`string`](../../data-types.md) | Данные, которые будут переданы в слайдер приложения. Строковое значение будет доступно в параметре `value` ||
|| **sliderParams**
[`ActionSliderParamsDto`](#actionsliderparamsdto) | Параметры открытия слайдера ||
|#

##### ActionSliderParamsDto {#actionsliderparamsdto}

#|
|| **Название**
`тип` | **Описание** ||
|| **width**
[`integer`](../../data-types.md) | Ширина слайдера, px. Не может быть использовано одновременно с `leftBoundary` ||
|| **leftBoundary**
[`integer`](../../data-types.md) | Слайдер во всю ширину окна браузера с отступом слева, px. Не может быть использовано одновременно с `width` ||
|| **title**
[`string`](../../data-types.md) | Заголовок слайдера приложения ||
|| **labelText**
[`string`](../../data-types.md) | Текст метки в заголовке слайдера ||
|| **labelColor**
[`string`](../../data-types.md) | Цвет текста метки в заголовке слайдера ||
|| **labelBgColor**
[`string`](../../data-types.md) | Цвет фона метки в заголовке слайдера ||
|#

```json
{
  "type": "openRestApp",
  "value": {
    "myId": 123,
    "someImportant": "qwerty"
  },
  "sliderParams": {
    "title": "Это заголовок слайдера приложения",
    "width": 700
  }
}
```

## Примеры LayoutDto

```json
{
	"blocks": {
		"section1": {
			"type": "section",
			"properties": {
				"type": "withBorder",
				"imageSrc": "https://www.1c-bitrix.ru/images/content_ru/products/box/bus.png",
				"blocks": {
					"header": {
						"type": "text",
						"properties": {
							"value": " Отправьте клиенту ссылку на встречу",
							"size": "xl",
							"color": "base_90"
						}
					},
					"notes": {
						"type": "list",
						"properties": {
							"blocks": {
								"li1": {"type": "text", "properties": {"value": "Клиент сам выберет удобный слот", "color": "base_70"}},
								"li2": {"type": "text", "properties": {"value": "Встреча появится у вас в делах", "color": "base_70"}}
							}
						}
					},
					"howto": {
						"type": "link",
						"properties": {"text": "Как это работает?", "action": {"type": "openRestApp", "value": "howto"}}
					}
				}
			}
		},
		"section2": {
			"type": "section",
			"properties": {
				"type": "primary",
				"blocks": {
					"sectionText": {
						"type": "lineOfBlocks",
						"properties": {"blocks": {"block1": {"type": "text", "properties": {"value": "Если вы еще не пробовали генератор продаж, самое время испытать этот инструмент в действии", "color": "base_70"}}, "block2": {"type": "link", "properties": {"text": "Подробнее", "action": {"type": "redirect", "value": "/crm/"}}}}}
					}
				}
			}
		}
	},
	"primaryButton": {"title": "Включить"},
	"secondaryButton": {"title": "Отмена"}
}
```

![example1](_images/example1.png)


```json
{
	"blocks": {
		"errorMessage": {
			"type": "text",
			"properties": {"value": "Используйте все возможности мобильного СМС маркетинга\nОтправку СМС легко настроить и использовать в CRM Битрикс24\nОтправляйте сообщения прямо из карточки сделки, лида, клиента, счета или предложения.", "size": "sm", "color": "base_70", "multiline": true}
		},
		"section1": {
			"type": "section",
			"properties": {"type": "danger", "blocks": {"errorMessage": {"type": "text", "properties": {"value": "Произошла ошибка. Попробуйте еще раз", "color": "danger"}}}}
		}
	},
	"primaryButton": {"title": "Включить", "state": "disabled"},
	"secondaryButton": {"title": "Отмена", "state": "disabled"}
}
```

![example2](_images/example2.png)

```json
{
	"blocks": {
		"name": {"type": "input", "properties": {"value": "Иван", "placeholder": "Введите имя", "title": "Имя"}},
		"lastname": {"type": "input", "properties": {"value": "Иванов", "placeholder": "", "title": "Фамилия"}},
		"secondname": {"type": "input", "properties": {"value": "", "placeholder": "Введите отчество", "title": "Отчество"}}
	},
	"primaryButton": {"title": "Сохранить"},
	"secondaryButton": {"title": "Отмена"}
}
```

![example3](_images/example3.png)

## Типовые ошибки

#|
|| **Проблема** | **Как исправить** ||
|| Пункт приложения открывается как обычный iframe без штатного интерфейса | При регистрации точки передайте `useBuiltInInterface: Y` в объекте `OPTIONS` ||
|| Пункт открыт, но содержимое не появляется | После загрузки приложения вызовите `BX24.placement.call('setLayout', LayoutDto, callback)` и передайте непустой объект `blocks` ||
|| Нажатие на ссылку с действием `layoutEvent` не обрабатывается | Зарегистрируйте коллбек через `bindLayoutEventCallback`. В действии передавайте идентификатор события в поле `value` ||
|| После завершения сценария пункт остается открытым | Вызовите `BX24.placement.call('finish')`, когда пользователь завершил работу или отменил действие ||
|#

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](./detail-activity.md)

