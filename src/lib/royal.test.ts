import { describe, expect, it } from "vitest";
import { canAccessCommunity, royal } from "./royal";

describe("Royal Binary business rules", () => {
  it("splits profits equally between investor and company", () => {
    expect(royal.investorProfitShare).toBe(0.5);
    expect(royal.companyProfitShare).toBe(0.5);
  });
  it("uses withdrawal days 1 and 15", () => {
    expect(royal.withdrawalDays).toEqual([1, 15]);
  });
  it("sets manager commissions on Fridays", () => {
    expect(royal.managerCommissionDay).toBe(5);
  });
  it("only unlocks community after registration was opened and confirmed", () => {
    expect(canAccessCommunity(false, false)).toBe(false);
    expect(canAccessCommunity(false, true)).toBe(false);
    expect(canAccessCommunity(true, false)).toBe(false);
    expect(canAccessCommunity(true, true)).toBe(true);
  });
  it("keeps the supplied referral registration destination", () => {
    expect(royal.registrationUrl).toBe("https://app.royalbinary.io/pt-BR/auth/sign-up?ref=mateuslimacarvalho55");
  });
});
