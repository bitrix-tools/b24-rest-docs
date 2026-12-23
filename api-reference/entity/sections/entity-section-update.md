# Обновить раздел хранилища entity.section.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с уровнем права `W` (запись) или `X` (управление) на хранилище данных

Метод `entity.section.update` обновляет раздел хранилища данных приложения.

{% note info "" %}

Метод работает только в контексте [приложения](../../../settings/app-installation/index.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY**^*^
[`string`](../../data-types.md) | Идентификатор хранилища данных приложения.

Получить идентификатор можно методом [entity.get](../entities/entity-get.md) ||
|| **ID**^*^
[`integer`](../../data-types.md) | Идентификатор раздела.

Получить идентификатор можно методом [entity.section.get](./entity-section-get.md) ||
|| **NAME**
[`string`](../../data-types.md) | Название раздела. Пустая строка вызывает ошибку ||
|| **SECTION**
[`integer`](../../data-types.md) | Идентификатор нового родительского раздела этого же хранилища. Значение `0` переносит раздел на верхний уровень.

Раздел нельзя перенести внутрь самого себя или своего подраздела.

Получить идентификатор можно методом [entity.section.get](./entity-section-get.md) ||
|| **ACTIVE**
[`string`](../../data-types.md) | Флаг активности раздела:
- `Y` — раздел активен
- `N` — раздел неактивен ||
|| **SORT**
[`integer`](../../data-types.md) | Индекс сортировки раздела ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код раздела ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание раздела ||
|| **PICTURE**
[`file`](../../data-types.md) | Картинка раздела. Формат файла — в статье [Как загрузить файлы](../../files/how-to-upload-files.md) ||
|| **DETAIL_PICTURE**
[`file`](../../data-types.md) | Детальная картинка раздела. Формат файла — в статье [Как загрузить файлы](../../files/how-to-upload-files.md) ||
|| **UF_**
[`any`](../../data-types.md) | Пользовательские поля раздела `UF_*`. Каждое поле передается отдельным параметром в формате `"UF_КОД": значение`, например `"UF_COLOR": "#ff6600"`.

Поле должно существовать заранее: значение поля, которого нет, метод пропустит без ошибки ||
|#

Непереданные поля не меняются. Чтобы очистить текстовое поле, например `DESCRIPTION`, передайте пустую строку.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример обновления раздела, где:
- `ENTITY` — идентификатор хранилища `dish`. Идентификатор своего хранилища получите методом [entity.get](../entities/entity-get.md)
- `ID` — идентификатор раздела `673`. Идентификаторы своих разделов вернет метод [entity.section.get](./entity-section-get.md)
- `NAME`, `SECTION`, `ACTIVE`, `SORT`, `CODE`, `DESCRIPTION`, `PICTURE`, `DETAIL_PICTURE`, `UF_*` — новые значения полей

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","ID":673,"NAME":"Тестовый раздел (обновлен)","SECTION":671,"ACTIVE":"Y","SORT":550,"CODE":"testovyy-razdel-updated","DESCRIPTION":"Обновленное описание","PICTURE":["section.jpg","**base64_section_image**"],"DETAIL_PICTURE":["section-detail.jpg","**base64_section_detail_image**"],"UF_COLOR":"#ff6600","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.section.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'entity.section.update',
        params: {
          ENTITY: 'dish',
          ID: 673,
          NAME: 'Test section (updated)',
          SECTION: 671,
          ACTIVE: 'Y',
          DESCRIPTION: 'Updated description',
          CODE: 'testovyy-razdel-updated',
          SORT: 550,
          PICTURE: ['section.jpg', '**base64_section_image**'],
          DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
          UF_COLOR: '#ff6600',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Section updated:', result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function updateEntitySection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.section.update',
            params: {
              ENTITY: 'dish',
              ID: 673,
              NAME: 'Test section (updated)',
              SECTION: 671,
              ACTIVE: 'Y',
              DESCRIPTION: 'Updated description',
              CODE: 'testovyy-razdel-updated',
              SORT: 550,
              PICTURE: ['section.jpg', '**base64_section_image**'],
              DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
              UF_COLOR: '#ff6600',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Section updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEntitySection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.section.update(
            entity="dish",
            bitrix_id=673,
            name="Test section (updated)",
            section=671,
            active=True,
            description="Updated description",
            code="testovyy-razdel-updated",
            sort=550,
            picture=(
                "section.jpg",
                "**base64_section_image**",
            ),
            detail_picture=(
                "section-detail.jpg",
                "**base64_section_detail_image**",
            ),
            UF_COLOR="#ff6600",
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'entity.section.update',
                [
                    'ENTITY' => 'dish',
                    'ID' => 673,
                    'NAME' => 'Тестовый раздел (обновлен)',
                    'SECTION' => 671,
                    'ACTIVE' => 'Y',
                    'DESCRIPTION' => 'Обновленное описание',
                    'CODE' => 'testovyy-razdel-updated',
                    'SORT' => 550,
                    'PICTURE' => ['section.jpg', '**base64_section_image**'],
                    'DETAIL_PICTURE' => ['section-detail.jpg', '**base64_section_detail_image**'],
                    'UF_COLOR' => '#ff6600',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating entity section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.section.update',
        {
            ENTITY: 'dish',
            ID: 673,
            NAME: 'Тестовый раздел (обновлен)',
            SECTION: 671,
            ACTIVE: 'Y',
            DESCRIPTION: 'Обновленное описание',
            CODE: 'testovyy-razdel-updated',
            SORT: 550,
            PICTURE: ['section.jpg', '**base64_section_image**'],
            DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
            UF_COLOR: '#ff6600',
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'entity.section.update',
        [
            'ENTITY' => 'dish',
            'ID' => 673,
            'NAME' => 'Тестовый раздел (обновлен)',
            'SECTION' => 671,
            'ACTIVE' => 'Y',
            'DESCRIPTION' => 'Обновленное описание',
            'CODE' => 'testovyy-razdel-updated',
            'SORT' => 550,
            'PICTURE' => ['section.jpg', '**base64_section_image**'],
            'DETAIL_PICTURE' => ['section-detail.jpg', '**base64_section_detail_image**'],
            'UF_COLOR' => '#ff6600',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "entity.section.update", b24.Params{
    	"ENTITY":         "dish",
    	"ID":             673,
    	"NAME":           "Тестовый раздел (обновлен)",
    	"SECTION":        671,
    	"ACTIVE":         "Y",
    	"SORT":           550,
    	"CODE":           "testovyy-razdel-updated",
    	"DESCRIPTION":    "Обновленное описание",
    	"PICTURE":        []string{"section.jpg", "**base64_section_image**"},
    	"DETAIL_PICTURE": []string{"section-detail.jpg", "**base64_section_detail_image**"},
    	"UF_COLOR":       "#ff6600",
    })
    if err != nil {
    	return fmt.Errorf("entity.section.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ENTITY": "dish",
        "ID": 673,
        "NAME": "Тестовый раздел (обновлен)",
        "SECTION": 671,
        "ACTIVE": "Y",
        "SORT": 550,
        "CODE": "testovyy-razdel-updated",
        "DESCRIPTION": "Обновленное описание",
        "PICTURE": ["section.jpg", std::env::var("B24_BASE64_SECTION_IMAGE")?],
        "DETAIL_PICTURE": [
            "section-detail.jpg",
            std::env::var("B24_BASE64_SECTION_DETAIL_IMAGE")?
        ],
        "UF_COLOR": "#ff6600"
    });
    let result: Value = client.call_json("entity.section.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774341623,
        "finish": 1774341623.380336,
        "duration": 0.38033604621887207,
        "processing": 0,
        "date_start": "2026-03-24T11:40:23+03:00",
        "date_finish": "2026-03-24T11:40:23+03:00",
        "operating_reset_at": 1774342223,
        "operating": 0.1318378448486328
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true`, если раздел обновлен ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_SECTION_NOT_FOUND",
    "error_description": "Section not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | Не передан параметр `ENTITY` ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | Значение `ENTITY` длиннее допустимого ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ID' is null or empty | Не передан параметр `ID` ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | Хранилище с указанным `ENTITY` не найдено ||
|| `400` | `ERROR_SECTION_NOT_FOUND` | Section not found | Раздел с указанным `ID` не найден ||
|| `400` | `ERROR_CORE` | `Не введено название раздела.<br>` | В `NAME` передана пустая строка ||
|| `400` | `ERROR_CORE` | `Неверный раздел-родитель!<br>` | Раздел из `SECTION` не найден ||
|| `400` | `ERROR_CORE` | `Кoд блока раздела не совпадает с кодом блока раздела-родителя!<br>` | Раздел из `SECTION` находится в другом хранилище ||
|| `400` | `ERROR_CORE` | `Нельзя перенести раздел внутрь себя.<br>` | В `SECTION` передан сам раздел или его подраздел ||
|| `400` | `ERROR_CORE` | `Неверный тип файла<br>` | В `PICTURE` или `DETAIL_PICTURE` передана не картинка ||
|| `400` | `ERROR_CORE` | Internal error updating entity section. Try updating again. | Внутренняя ошибка, повторите запрос ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет уровня `W` или `X` на хранилище ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./entity-section-add.md)
- [{#T}](./entity-section-get.md)
- [{#T}](./entity-section-delete.md)
- [{#T}](./index.md)

