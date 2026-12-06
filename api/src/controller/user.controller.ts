import { Controller, Get, Inject, Param } from "@nestjs/common";
import type { User } from "../seed-data.js";
import { UserService } from "../service/user.service.js";

@Controller("user")
export class UserController {
  constructor(
    @Inject(UserService)
    private readonly userService: Pick<
      UserService,
      "getUsers" | "getUserByAccountId"
    >,
  ) {}

  @Get("get")
  getUsers(): Promise<User[]> {
    return this.userService.getUsers();
  }

  @Get("get/:accountId")
  getUserByAccountId(@Param("accountId") accountId: string): Promise<User> {
    return this.userService.getUserByAccountId(accountId);
  }
}
