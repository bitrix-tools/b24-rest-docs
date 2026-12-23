# Удалить зарегистрированного робота bizproc.robot.delete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `bizproc.robot.delete` удаляет робота, зарегистрированного приложением.

Работает только в контексте [приложения](../../../settings/app-installation/index.md).

При удалении или обновлении приложения Битрикс24 удаляет из списка доступных роботов только роботов, зарегистрированных этим приложением. Роботы других приложений и стандартные роботы не затрагиваются. Под обновлением здесь понимается обновление приложения, а не вызов метода [bizproc.robot.update](./bizproc-robot-update.md).

Если робот уже используется в схеме автоматизации, он остается в схеме как недоступный: его можно удалить, но нельзя настроить или выполнить как доступного робота. Когда процесс доходит до такого шага, робот не запускается, а в журнале процесса появляется запись «Действие приложения не установлено».

После повторной установки или обновления приложение должно снова зарегистрировать робота методом [bizproc.robot.add](./bizproc-robot-add.md). Битрикс24 связывает шаг схемы с роботом по идентификатору приложения и `CODE`: шаги в схемах снова заработают, только если робота зарегистрирует то же приложение с тем же `CODE`.

{% note warning "" %}

На карточке недоступного робота Битрикс24 показывает сообщение «Приложение, из которого был установлен робот, удалено. Робот недоступен». Сообщение появляется всегда, когда робот отсутствует среди доступных, — в том числе после вызова `bizproc.robot.delete` при установленном приложении. Учитывайте это, если удаляете робота из кода: пользователь увидит сообщение об удалении приложения, хотя приложение продолжает работать.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание**||
|| **CODE***
[`string`](../../data-types.md) | Код робота, который это приложение передало в `CODE` при регистрации. Получить коды можно методом [bizproc.robot.list](./bizproc-robot-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"test_robot","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.robot.delete
    ```

- JS


    ```js
    try
    {
    	const response = await $b24.actions.v2.call.make({
    		method: 'bizproc.robot.delete',
    		params: {
    			'CODE': 'test_robot'
    		}
    	});

    	if (!response.isSuccess)
    		console.error(response.getErrorMessages().join('; '));
    	else
    		console.log('Success:', response.getData().result);
    }
    catch( error )
    {
    	alert('Error: ' + error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.robot.delete(
            code="test_robot",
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
        $robotCode = 'your_robot_code_here'; // Replace with the actual robot code
        $result = $serviceBuilder
            ->getBizProcScope()
            ->robot()
            ->delete($robotCode);

        if ($result->isSuccess()) {
            print("Robot deleted successfully.");
        } else {
            print("Failed to delete robot.");
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage());
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'bizproc.robot.delete',
        {
            'CODE': 'test_robot'
        },
        function(result) {
            if(result.error())
                alert('Error: ' + result.error());
            else
                alert("Успешно: " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'bizproc.robot.delete',
        [
            'CODE' => 'test_robot'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "bizproc.robot.delete", b24.Params{
    	"CODE": "test_robot",
    })
    if err != nil {
    	return fmt.Errorf("bizproc.robot.delete: %w", err)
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
    let params = json!({"CODE": "test_robot"});
    let result: Value = client.call_json("bizproc.robot.delete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1738150149.8462,
        "finish": 1738150149.8894911,
        "duration": 0.043291091918945312,
        "processing": 0.0053689479827880859,
        "date_start": "2025-01-29T14:29:09+03:00",
        "date_finish": "2025-01-29T14:29:09+03:00",
        "operating_reset_at": 1738150749,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если робот успешно удален ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_ACTIVITY_NOT_FOUND",
    "error_description": "Activity or Robot not found!"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Необходим контекст приложения ||
|| `403` | `ACCESS_DENIED` | Access denied! | Метод вызвал не администратор ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty activity code! | Не указан код робота ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity code! | Некорректный код робота ||
|| `400` | `ERROR_ACTIVITY_NOT_FOUND` | Activity or Robot not found! | Робот не найден ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./bizproc-robot-add.md)
- [{#T}](./bizproc-robot-update.md)
- [{#T}](./bizproc-robot-list.md)
- [{#T}](./bizproc-event-send.md)
- [{#T}](../../../settings/app-update.md)
