import { Body, Controller, Get, Inject, Param, Post } from "@nestjs/common";
import type { CreateUserDto } from "../dto/create-user.dto.js";
import { User } from "../dto/user.dto.js";
import { UserService } from "../service/user.service.js";

@Controller("user")
export class UserController {
  constructor(
    @Inject(UserService)
    private readonly userService: Pick<
      UserService,
      "getUsers" | "getUserByAccountId" | "createUser"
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

  @Post("create")
  createUser(@Body() user: CreateUserDto): Promise<User> {
    return this.userService.createUser(user);
  }
}
