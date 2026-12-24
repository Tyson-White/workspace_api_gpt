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
  readonly databaseUrl: string;

  constructor(configService: ConfigService) {
    const contract = contractFromJson<Contract>(contractJson);
    this.databaseUrl = configService.getOrThrow<string>('DATABASE_URL');

    this.db = postgres({
      contract,
      url: this.databaseUrl,
    });
  }

  async onModuleInit(): Promise<void> {
    const client = new pg.Client({
      connectionString: this.databaseUrl,
      connectionTimeoutMillis: 5000,
    });

    try {
      await client.connect();
      await client.query('SELECT 1');
    } finally {
      await client.end();
    }

    await this.db.connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.db.close();
  }
}
