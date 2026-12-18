import { describe, expect, it } from "@jest/globals";
import { createSeedUsers } from "../../../src/modules/user/seed-data.js";

describe("createSeedUsers", () => {
  it("creates 50 users with all database fields populated", () => {
    const users = createSeedUsers();

    expect(users).toHaveLength(50);
    for (const user of users) {
      expect(Object.keys(user).sort()).toEqual([
        "account_id",
        "address",
        "name",
      ]);
      expect(user.account_id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
      expect(user.name.trim()).not.toBe("");
      expect(user.address.trim()).not.toBe("");
    }

    expect(new Set(users.map((user) => user.account_id)).size).toBe(50);
  });
});
