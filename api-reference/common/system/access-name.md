# Получить названия кодов доступа access.name

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`базовый`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `access.name` получает названия кодов доступа. Коды доступа обозначают пользователей, отделы, группы и другие субъекты прав, например в методе [user.access](../users/user-access.md).

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **ACCESS**
[`string[]`](../../data-types.md) | Список кодов доступа, названия для которых нужно получить, например `["U1", "D107"]`.

Основные форматы кодов:

- `U<id>` — пользователь, например `U1`
- `IU<id>` — пользователь и его руководители, например `IU1`
- `G<id>` — группа пользователей, например `G1`
- `D<id>` — все сотрудники отдела, например `D107`
- `DR<id>` — все сотрудники отдела и его подотделов, например `DR107`
- `SG<id>_A`, `SG<id>_E`, `SG<id>_K` — владелец, модераторы и все участники группы или проекта, например `SG1_K`
- `AU` — все авторизованные пользователи
- `CR` — автор

Если параметр не передан, пуст или передан строкой вместо массива, метод вернет `false` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["G2", "AU"]
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/access.name
    ```

- cURL (OAuth)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["G2", "AU"],
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/access.name
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AccessNameItem = {
      provider: string
      name: string
      provider_id: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AccessNameResult = Record<string, AccessNameItem>

    try {
      const response = await $b24.actions.v2.call.make<AccessNameResult | [] | false>({
        method: 'access.name',
        params: {
          ACCESS: ['G2', 'AU'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result), result)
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
      async function getAccessNames() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'access.name',
            params: {
              ACCESS: ['G2', 'AU'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result), result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAccessNames)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.access.name(
            access=[
                "G2",
                "AU",
            ],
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
                'access.name',
                [
                    'ACCESS' => ['G2', 'AU']
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "access.name",
        {
            "ACCESS": ["G2", "AU"]
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'access.name',
        [
            'ACCESS' => ['G2','AU']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "access.name", b24.Params{
    	"ACCESS": []string{"G2", "AU"},
    })
    if err != nil {
    	return fmt.Errorf("access.name: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("ожидался объект в ответе")
    }
    fmt.Println("полей в ответе:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ACCESS": ["G2", "AU"]});
    let result: Value = client.call_json("access.name", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "G2": {
            "provider": "",
            "name": "Все посетители",
            "provider_id": "other"
        },
        "AU": {
            "provider": "",
            "name": "Все авторизованные пользователи",
            "provider_id": "other"
        }
    },
    "time": {
        "start": 1722002504.2838,
        "finish": 1722002504.32483,
        "duration": 0.0410301685333252,
        "processing": 0.00145506858825684,
        "date_start": "2024-07-26T14:01:44+00:00",
        "date_finish": "2024-07-26T14:01:44+00:00",
        "operating": 0
    }
}

```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md)\|[`array`](../../data-types.md)\|[`boolean`](../../data-types.md) | Объект: ключ — код доступа из параметра `ACCESS`, значение — описание кода [(подробное описание)](#access-item).

Если ни одного из переданных кодов нет в Битрикс24, метод вернет пустой массив `[]`.

Если параметр `ACCESS` не передан, пуст или передан строкой, метод вернет `false` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Описание кода доступа {#access-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../data-types.md) | Название кода доступа на языке Битрикс24, например `Все авторизованные пользователи` ||
|| **provider**
[`string`](../../data-types.md) | Название поставщика кода доступа на языке Битрикс24, например `Пользователь`, `Отдел`, `Проект`. Для кодов `G2`, `AU` и `CR` — пустая строка ||
|| **provider_id**
[`string`](../../data-types.md) | Идентификатор поставщика кода доступа:

- `user` — коды `U`
- `intranet` — коды `IU`, `D`, `DR`
- `group` — коды `G`, кроме `G2`
- `socnetgroup` — коды `SG`
- `other` — коды `G2`, `AU`, `CR` ||
|#

Коды, которых нет в Битрикс24, например отдел с несуществующим ID, в ответе не возвращаются. Порядок ключей в `result` может не совпадать с порядком в `ACCESS`.

## Обработка ошибок

Собственных ошибок у метода нет.

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](../users/user-access.md)
- [{#T}](./method-get.md)
- [{#T}](./scope.md)
- [{#T}](./app-info.md)
- [{#T}](./feature-get.md)
- [{#T}](./server-time.md)