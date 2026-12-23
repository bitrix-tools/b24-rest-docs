# Сохранить результат печати чека sale.cashbox.check.apply

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`cashbox`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.cashbox.check.apply` сохраняет результат печати чека на REST-кассе.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **UUID***
[`string`](../../data-types.md) | Идентификатор чека, который страница `PRINT_URL` обработчика вернула в ключе `UUID`. Пример сценария — в туториале [Как подключить кассу к Битрикс24](../../../tutorials/sale/cashbox-add-example.md) ||
|| **STATUS**
[`string`](../../data-types.md) | Результат печати. Значение `ERROR` помечает чек как ненапечатанный, любое другое значение — как напечатанный ||
|| **ERROR**
[`string`](../../data-types.md) | Текст ошибки печати. Используется при `STATUS` = `ERROR` ||
|| **PRINT_END_TIME**
[`integer`](../../data-types.md) | Время окончания печати чека в формате Unix timestamp ||
|| **REG_NUMBER_KKT**
[`string`](../../data-types.md) | Регистрационный номер ККТ ||
|| **FISCAL_DOC_ATTR**
[`string`](../../data-types.md) | Фискальный признак документа ||
|| **FISCAL_DOC_NUMBER**
[`string`](../../data-types.md) | Номер фискального документа ||
|| **FISCAL_RECEIPT_NUMBER**
[`string`](../../data-types.md) | Фискальный номер чека ||
|| **FN_NUMBER**
[`string`](../../data-types.md) | Номер фискального накопителя ||
|| **SHIFT_NUMBER**
[`string`](../../data-types.md) | Номер смены ||
|#

Если чек уже отмечен как напечатанный, метод вернет `true` и не изменит его.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"UUID":"00112233-4455-6677-8899-aabbccddeeff","PRINT_END_TIME":"1609459200","REG_NUMBER_KKT":"1234567891011121","FISCAL_DOC_ATTR":"1234567890","FISCAL_DOC_NUMBER":"12345","FISCAL_RECEIPT_NUMBER":"123","FN_NUMBER":"1234567891011121","SHIFT_NUMBER":"1"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.cashbox.check.apply
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"UUID":"00112233-4455-6677-8899-aabbccddeeff","PRINT_END_TIME":"1609459200","REG_NUMBER_KKT":"1234567891011121","FISCAL_DOC_ATTR":"1234567890","FISCAL_DOC_NUMBER":"12345","FISCAL_RECEIPT_NUMBER":"123","FN_NUMBER":"1234567891011121","SHIFT_NUMBER":"1","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.cashbox.check.apply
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
        method: 'sale.cashbox.check.apply',
        params: {
          UUID: '00112233-4455-6677-8899-aabbccddeeff',
          PRINT_END_TIME: '1609459200',
          REG_NUMBER_KKT: '1234567891011121',
          FISCAL_DOC_ATTR: '1234567890',
          FISCAL_DOC_NUMBER: '12345',
          FISCAL_RECEIPT_NUMBER: '123',
          FN_NUMBER: '1234567891011121',
          SHIFT_NUMBER: '1',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Check apply result:', result)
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
      async function applyCheck() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.cashbox.check.apply',
            params: {
              UUID: '00112233-4455-6677-8899-aabbccddeeff',
              PRINT_END_TIME: '1609459200',
              REG_NUMBER_KKT: '1234567891011121',
              FISCAL_DOC_ATTR: '1234567890',
              FISCAL_DOC_NUMBER: '12345',
              FISCAL_RECEIPT_NUMBER: '123',
              FN_NUMBER: '1234567891011121',
              SHIFT_NUMBER: '1',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Check apply result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', applyCheck)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.cashbox.check.apply(
            uuid="00112233-4455-6677-8899-aabbccddeeff",
            print_end_time="1609459200",
            reg_number_kkt="1234567891011121",
            fiscal_doc_attr="1234567890",
            fiscal_doc_number="12345",
            fiscal_receipt_number="123",
            fn_number="1234567891011121",
            shift_number="1",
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
                'sale.cashbox.check.apply',
                [
                    'UUID'                => '00112233-4455-6677-8899-aabbccddeeff',
                    'PRINT_END_TIME'      => '1609459200',
                    'REG_NUMBER_KKT'      => '1234567891011121',
                    'FISCAL_DOC_ATTR'     => '1234567890',
                    'FISCAL_DOC_NUMBER'   => '12345',
                    'FISCAL_RECEIPT_NUMBER' => '123',
                    'FN_NUMBER'           => '1234567891011121',
                    'SHIFT_NUMBER'        => '1',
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
        "sale.cashbox.check.apply",
        {
            'UUID':'00112233-4455-6677-8899-aabbccddeeff',
            'PRINT_END_TIME':'1609459200',
            'REG_NUMBER_KKT':'1234567891011121',
            'FISCAL_DOC_ATTR':'1234567890',
            'FISCAL_DOC_NUMBER':'12345',
            'FISCAL_RECEIPT_NUMBER':'123',
            'FN_NUMBER':'1234567891011121',
            'SHIFT_NUMBER':'1'
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.cashbox.check.apply',
        [
            'UUID' => '00112233-4455-6677-8899-aabbccddeeff',
            'PRINT_END_TIME' => '1609459200',
            'REG_NUMBER_KKT' => '1234567891011121',
            'FISCAL_DOC_ATTR' => '1234567890',
            'FISCAL_DOC_NUMBER' => '12345',
            'FISCAL_RECEIPT_NUMBER' => '123',
            'FN_NUMBER' => '1234567891011121',
            'SHIFT_NUMBER' => '1'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.cashbox.check.apply", b24.Params{
    	"UUID":                  "00112233-4455-6677-8899-aabbccddeeff",
    	"PRINT_END_TIME":        "1609459200",
    	"REG_NUMBER_KKT":        "1234567891011121",
    	"FISCAL_DOC_ATTR":       "1234567890",
    	"FISCAL_DOC_NUMBER":     "12345",
    	"FISCAL_RECEIPT_NUMBER": "123",
    	"FN_NUMBER":             "1234567891011121",
    	"SHIFT_NUMBER":          "1",
    })
    if err != nil {
    	return fmt.Errorf("sale.cashbox.check.apply: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "UUID": "00112233-4455-6677-8899-aabbccddeeff",
        "PRINT_END_TIME": "1609459200",
        "REG_NUMBER_KKT": "1234567891011121",
        "FISCAL_DOC_ATTR": "1234567890",
        "FISCAL_DOC_NUMBER": "12345",
        "FISCAL_RECEIPT_NUMBER": "123",
        "FN_NUMBER": "1234567891011121",
        "SHIFT_NUMBER": "1"
    });
    let result: Value = client.call_json("sale.cashbox.check.apply", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1712135335.026931,
        "finish": 1712135335.407762,
        "duration": 0.3808310031890869,
        "processing": 0.0336611270904541,
        "date_start": "2024-04-03T11:08:55+02:00",
        "date_finish": "2024-04-03T11:08:55+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true`, если результат печати сохранен ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_CHECK_NOT_FOUND",
    "error_description": "Check not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter UUID is not defined | Не передан параметр `UUID` ||
|| `400` | `ERROR_CHECK_NOT_FOUND` | Check not found | Чек с указанным `UUID` не найден ||
|| `400` | `ERROR_CHECK_APPLY` | Error loading order | Не удалось сохранить результат, например не загрузился заказ чека. Текст ошибки — в `error_description` ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-cashbox-handler-add.md)
- [{#T}](./sale-cashbox-handler-update.md)
- [{#T}](./sale-cashbox-handler-list.md)
- [{#T}](./sale-cashbox-handler-delete.md)
- [{#T}](./sale-cashbox-add.md)
- [{#T}](./sale-cashbox-update.md)
- [{#T}](./sale-cashbox-list.md)
- [{#T}](./sale-cashbox-delete.md)
- [{#T}](../../../tutorials/sale/cashbox-add-example.md)
