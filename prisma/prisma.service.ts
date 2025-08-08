import { Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    super();
  }

  $connect() {
    return this.$connect();
  }

  $disconnect() {
    return this.$disconnect();
  }

}