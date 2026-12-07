import { describe, expect, it, vi } from "vitest";

import { useEstimateFees } from "./index";

const mocks = vi.hoisted(() => ({
  useQuery: vi.fn(),
}));

vi.mock("@tanstack/react-query", async function (importOriginal) {
  const actual = await importOriginal<typeof import("@tanstack/react-query")>();
  return {
    ...actual,
    useQuery: mocks.useQuery,
    useQueryClient: vi.fn(() => ({})),
  };
});

vi.mock("wagmi", () => ({
  useConfig: vi.fn(() => ({})),
}));

describe("useEstimateFees", function () {
  it.each(["fetching", "paused", "idle"] as const)(
    "returns gas units status %s when gas units are unavailable",
    function (gasUnitsFetchStatus) {
      mocks.useQuery.mockReturnValue({
        data: undefined,
        fetchStatus: "idle",
        isError: false,
      });

      expect(useEstimateFees({ chainId: 1, gasUnitsFetchStatus })).toEqual({
        fees: undefined,
        fetchStatus: gasUnitsFetchStatus,
        isError: false,
      });
    },
  );

  it.each(["fetching", "paused", "idle"] as const)(
    "returns fee query status %s when gas units are defined",
    function (fetchStatus) {
      mocks.useQuery.mockReturnValue({
        data: 123n,
        fetchStatus,
        isError: false,
      });

      expect(
        useEstimateFees({
          chainId: 1,
          gasUnits: 0n,
          gasUnitsFetchStatus: "fetching",
        }),
      ).toEqual({ fees: 123n, fetchStatus, isError: false });
    },
  );

  it("preserves gas-units and fee query errors", function () {
    mocks.useQuery.mockReturnValue({
      data: undefined,
      fetchStatus: "idle",
      isError: false,
    });
    expect(
      useEstimateFees({
        chainId: 1,
        gasUnitsFetchStatus: "idle",
        isGasUnitsError: true,
      }).isError,
    ).toBe(true);

    mocks.useQuery.mockReturnValue({
      data: undefined,
      fetchStatus: "idle",
      isError: true,
    });
    expect(
      useEstimateFees({
        chainId: 1,
        gasUnits: 21000n,
        gasUnitsFetchStatus: "idle",
      }).isError,
    ).toBe(true);
  });
});
