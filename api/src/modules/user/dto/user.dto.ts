export class User {
  declare account_id: string;
  declare name: string;
  declare address: string;

  static toUser(item: Record<string, unknown>): User {
    const { account_id, name, address } = item;

    if (
      typeof account_id !== "string" ||
      account_id.trim().length === 0 ||
      typeof name !== "string" ||
      name.trim().length === 0 ||
      typeof address !== "string" ||
      address.trim().length === 0
    ) {
      throw new Error(
        "DynamoDB returned a User item with missing or invalid fields.",
      );
    }

    return { account_id, name, address };
  }
}
