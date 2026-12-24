import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from '../../prisma/contract.d.ts';
import contractJson from '../../prisma/contract.json' with { type: 'json' };
import postgres from '@prisma/orm-postgres/runtime';

@Injectable()
export class PrismaService {
  readonly db;

  constructor(configService: ConfigService) {
    const contract = contractFromJson<Contract>(contractJson);

    this.db = postgres({
      contract,
      url: configService.getOrThrow<string>('DATABASE_URL'),
    });
  }
}
