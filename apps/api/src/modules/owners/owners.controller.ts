import { Controller, Get } from '@nestjs/common';
import { OwnersService } from './owners.service.js';

@Controller('owners')
export class OwnersController {
  constructor(private readonly ownersService: OwnersService) {}

  @Get()
  all() {
    return [{ a: 1 }, { a: 1 }, { a: 1 }, { a: 1 }, { a: 1 }];
  }
}
