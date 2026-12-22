import { Injectable } from '@nestjs/common';
import { db } from '@repo/prisma';

@Injectable()
export class OwnersService {
  async ga() {
    return db.orm.public.Owner.all();
  }
}
