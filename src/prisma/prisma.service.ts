import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from '../../prisma/contract.d.ts';
import contractJson from '../../prisma/contract.json' with { type: 'json' };
import postgres from '@prisma/orm-postgres/runtime';
import pg from 'pg';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  readonly db;
  readonly pool;

  constructor(configService: ConfigService) {
    const contract = contractFromJson<Contract>(contractJson);

    this.db = postgres({
      contract,
      url: configService.getOrThrow<string>('DATABASE_URL'),
    });
    this.pool = new pg.Pool({
      connectionString: configService.getOrThrow<string>('DATABASE_URL'),
    });
  }

  async onModuleInit(): Promise<void> {
    await this.db.connect();
    await this.pool.query('SELECT 1;');
  }

  async onModuleDestroy(): Promise<void> {
    await this.db.close();
    this.pool.end();
  }
}
