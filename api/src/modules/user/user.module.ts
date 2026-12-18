import { Module } from "@nestjs/common";
import { dynamoDBDocumentClientProvider } from "../../config/config.js";
import { UserController } from "./controller/user.controller.js";
import { UserService } from "./service/user.service.js";

@Module({
  controllers: [UserController],
  providers: [dynamoDBDocumentClientProvider, UserService],
})
export class UserModule {}
