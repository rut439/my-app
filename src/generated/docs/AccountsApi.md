# AccountsApi

All URIs are relative to *http://localhost:8080*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**searchAccounts**](AccountsApi.md#searchaccounts) | **POST** /api/accounts/search | 口座検索 |



## searchAccounts

> AccountSearchResponse searchAccounts(accountSearchRequest)

口座検索

部店コード・口座番号をAND条件で口座情報を検索する。 各条件は省略可能。省略した条件は検索条件から除外される。 文字列条件は部分一致（前方・中間・後方）で評価する。 

### Example

```ts
import {
  Configuration,
  AccountsApi,
} from '';
import type { SearchAccountsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AccountsApi();

  const body = {
    // AccountSearchRequest
    accountSearchRequest: {"branchCode":"001"},
  } satisfies SearchAccountsRequest;

  try {
    const data = await api.searchAccounts(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **accountSearchRequest** | [AccountSearchRequest](AccountSearchRequest.md) |  | |

### Return type

[**AccountSearchResponse**](AccountSearchResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | 検索成功 |  -  |
| **400** | リクエスト不正 |  -  |
| **500** | サーバー内部エラー |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

