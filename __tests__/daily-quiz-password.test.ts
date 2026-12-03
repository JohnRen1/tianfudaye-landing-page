import { describe, expect, it } from "vitest";
import { authenticateAccount, verifyPlatformPassword } from "@/lib/daily-quiz/password";

const encoded =
  "scrypt$00112233445566778899aabbccddeeff$e60dce113943a3229744c9e877307e6a93f7e045c3bf17ec5b2e5b2deb47300ec269b7586f9dd8a859e2108ee4ad4c654778d17332c95ae5bf8f138a0c098af1";

describe("platform password", () => {
  it("accepts the data platform scrypt hash and rejects a different password", async () => {
    expect(await verifyPlatformPassword("test-pass", encoded)).toBe(true);
    expect(await verifyPlatformPassword("other-pass", encoded)).toBe(false);
  });

  it("logs in only the account whose password matches", async () => {
    const roster = [
      { userId: "u-1", name: "任绪斌", username: "任绪斌", phone: "18660396808", passwordHash: encoded },
      { userId: "u-2", name: "任绪斌-人事", username: "任绪斌-人事", phone: "18660396808", passwordHash: encoded },
    ];
    expect((await authenticateAccount(roster, "任绪斌", "test-pass"))?.userId).toBe("u-1");
    expect(await authenticateAccount(roster, "任绪斌", "other-pass")).toBeNull();
    expect(await authenticateAccount(roster, "外人", "test-pass")).toBeNull();
  });
});
