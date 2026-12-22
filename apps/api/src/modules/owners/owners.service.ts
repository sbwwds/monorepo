import { Injectable } from '@nestjs/common';
import { db } from '@repo/prisma';

@Injectable()
export class OwnersService {
  async all() {
    return db.orm.public.Owner.all();
  }
}
