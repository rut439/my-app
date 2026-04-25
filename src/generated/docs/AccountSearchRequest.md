
# AccountSearchRequest

口座検索リクエスト

## Properties

Name | Type
------------ | -------------
`branchCode` | string
`accountNo` | string

## Example

```typescript
import type { AccountSearchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "branchCode": 001,
  "accountNo": 1234567,
} satisfies AccountSearchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AccountSearchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


