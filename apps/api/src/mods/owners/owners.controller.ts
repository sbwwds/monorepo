import { Controller, Get } from "@nestjs/common"
import type { OwnersService } from "./owners.service.js"

@Controller("owners")
export class OwnersController {
  constructor(private readonly ownersService: OwnersService) {}

  @Get("ok")
  ok() {
    return { status: "ok" }
  }

  @Get()
  ga() {
    return this.ownersService.ga()
  }
}
