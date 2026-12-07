import { describe, expect, it, vi } from "vitest";

import { useEstimateApproveErc20Fees } from "./index";

const mocks = vi.hoisted(() => ({
  useEstimateFees: vi.fn(),
  useEstimateGas: vi.fn(),
}));

vi.mock("wagmi", () => ({
  useEstimateGas: mocks.useEstimateGas,
}));

vi.mock("../useEstimateFees", () => ({
  useEstimateFees: mocks.useEstimateFees,
}));

describe("useEstimateApproveErc20Fees", function () {
  it("passes the gas query status and error to the fee hook", function () {
    mocks.useEstimateGas.mockReturnValue({
      data: undefined,
      fetchStatus: "paused",
      isError: true,
    });
    const result = { fees: undefined, fetchStatus: "paused", isError: true };
    mocks.useEstimateFees.mockReturnValue(result);

    expect(
      useEstimateApproveErc20Fees({
        amount: 1n,
        spender: "0x0000000000000000000000000000000000000001",
        token: {
          address: "0x0000000000000000000000000000000000000002",
          chainId: 1,
        },
      }),
    ).toBe(result);
    expect(mocks.useEstimateFees).toHaveBeenCalledWith({
      chainId: 1,
      gasUnits: undefined,
      gasUnitsFetchStatus: "paused",
      isGasUnitsError: true,
    });
  });
});
