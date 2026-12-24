import { Injectable } from '@nestjs/common';
import { db } from './prisma/db.ts';

@Injectable()
export class PrismaService {
  readonly db = db;
}
