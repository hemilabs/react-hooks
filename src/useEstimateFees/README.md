# useEstimateFees

Estimates the total transaction fee for an EIP-1559 compatible network. Uses recent base fee history and a suggested or fallback `maxPriorityFeePerGas` to calculate a conservative `maxFeePerGas`, multiplied by the estimated gas units.

## Import

```ts
import {
  useEstimateFees,
  estimateFeesQueryOptions,
} from "@hemilabs/react-hooks/useEstimateFees";
```

## Parameters

| Parameter           | Type                               | Required | Default                | Description                                     |
| ------------------- | ---------------------------------- | -------- | ---------------------- | ----------------------------------------------- |
| chainId             | `number`                           | Yes      | -                      | Chain ID of the target network                  |
| fallbackPriorityFee | `bigint`                           | No       | `1000000000n` (1 gwei) | Fallback priority fee when unavailable          |
| gasUnits            | `bigint`                           | No       | -                      | Estimated gas units for the transaction         |
| gasUnitsFetchStatus | `"fetching" \| "paused" \| "idle"` | Yes      | -                      | Fetch status of the gas-units query             |
| isGasUnitsError     | `boolean`                          | No       | `false`                | Whether there was an error estimating gas units |
| overEstimation      | `number`                           | No       | `1.5`                  | Multiplier to pad the estimated fee             |

## Return Value

| Property    | Type                               | Description                               |
| ----------- | ---------------------------------- | ----------------------------------------- |
| fees        | `bigint \| undefined`              | Estimated total fee in wei                |
| isError     | `boolean`                          | Whether there was an estimation error     |
| fetchStatus | `"fetching" \| "paused" \| "idle"` | Fetch status of the active fee estimation |

`fetchStatus` reflects `gasUnitsFetchStatus` until `gasUnits` is defined, then
reflects the fee query's fetch status. Pass the gas-units query's `fetchStatus`;
for a fixed gas-units value, pass `"idle"`.

## Exported Helpers

- **`estimateFeesQueryOptions({ chainId, config, gasUnits, queryClient, ... })`** - Generates query options for use with `queryClient.ensureQueryData` or `queryClient.fetchQuery` outside of React.

## Usage

```tsx
import { useEstimateFees } from "@hemilabs/react-hooks/useEstimateFees";

function TransactionFee() {
  const { fees, fetchStatus, isError } = useEstimateFees({
    chainId: 1,
    gasUnits: 21000n,
    gasUnitsFetchStatus: "idle",
  });

  if (isError) return <span>Error estimating fees</span>;
  if (fees === undefined) {
    return (
      <span>{fetchStatus === "fetching" ? "Estimating fees..." : "-"}</span>
    );
  }
  return <span>Estimated fee: {fees.toString()} wei</span>;
}
```
