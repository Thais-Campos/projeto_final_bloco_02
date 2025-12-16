import { Module } from "@nestjs/common";
import { Bcrypt } from "./bcrypt/bcrypt";


@Module({
  providers: [Bcrypt],
  controllers: [],
  exports: [Bcrypt],
})
export class AuthModule {}