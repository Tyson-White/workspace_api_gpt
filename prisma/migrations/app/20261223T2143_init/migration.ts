#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/2274042418eb906b8881412dda7135c6e125cdfb05644411bdfe0f47ff3c27c7/contract.js';
import endContract from '../../snapshots/2274042418eb906b8881412dda7135c6e125cdfb05644411bdfe0f47ff3c27c7/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  primaryKey,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'TestModel',
        columns: [
          col('id', 'SERIAL', {
            notNull: true,
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('name', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'TestModel',
        constraint: 'TestModel_name_key',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
