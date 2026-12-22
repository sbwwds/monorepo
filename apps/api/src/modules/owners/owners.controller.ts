import { Controller, Get } from '@nestjs/common';
import { OwnersService } from './owners.service.js';

@Controller('owners')
export class OwnersController {
  constructor(private readonly ownersService: OwnersService) {}

  @Get('ok')
  ok() {
    return 'ok';
  }

  @Get()
  all() {
    return this.ownersService.all();
  }
}
