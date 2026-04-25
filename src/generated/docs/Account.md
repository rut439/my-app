
# Account

口座情報

## Properties

Name | Type
------------ | -------------
`branchCode` | string
`branchName` | string
`accountNo` | string

## Example

```typescript
import type { Account } from ''

// TODO: Update the object below with actual values
const example = {
  "branchCode": 001,
  "branchName": 東京支店,
  "accountNo": 1234567,
} satisfies Account

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Account
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


