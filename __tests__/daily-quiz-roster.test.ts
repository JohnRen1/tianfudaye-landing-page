import { describe, expect, it } from "vitest";
import { findAccount, personStamp } from "@/lib/daily-quiz/roster";

const roster = [
  { userId: "u-18660396808", name: "任绪斌", username: "任绪斌", phone: "18660396808" },
  { userId: "u-18660396808-hr", name: "任绪斌-人事", username: "任绪斌-人事", phone: "18660396808" },
];

describe("daily quiz roster", () => {
  it("matches one account by username, including accounts that share a phone", () => {
    expect(findAccount(roster, "任绪斌")?.userId).toBe("u-18660396808");
    expect(findAccount(roster, "任绪斌-人事")?.userId).toBe("u-18660396808-hr");
    expect(findAccount(roster, "外人")).toBeNull();
  });

  it("gives the same person one file prefix and keeps a shared phone apart", () => {
    expect(personStamp("任绪斌", "18660396808")).toBe(personStamp(" 任绪斌 ", "18660396808"));
    expect(personStamp("任绪斌", "18660396808")).not.toBe(personStamp("任绪斌-人事", "18660396808"));
  });
});
