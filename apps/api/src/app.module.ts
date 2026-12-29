import { Module } from '@nestjs/common';
import { OwnersModule } from './mods/owners/owners.module.js';

@Module({
  imports: [OwnersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
