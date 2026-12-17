import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../app.module';
import { SqliteService } from '../database/sqlite.service';

describe('Boonese Gaming - Purchase Workflow & Game Validation', () => {
  let app: INestApplication;
  let sqliteService: SqliteService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    sqliteService = moduleFixture.get<SqliteService>(SqliteService);
  }, 30000);

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  // 1. Successful Purchase Workflow
  it('POST /transactions/purchase -> 201, returns key, and sets key status to SOLD', async () => {
    await sqliteService.run(
      "UPDATE game_keys SET status = 'AVAILABLE' WHERE id = (SELECT id FROM game_keys WHERE game_id = ? LIMIT 1)",
      [1],
    );

    const res = await request(app.getHttpServer())
      .post('/transactions/purchase')
      .send({ userId: 2, gameId: 1 });

    try {
      expect(res.status).toBe(201);

      const keyCode = res.body?.key;
      expect(keyCode).toBeTruthy();

      const rows = await sqliteService.all<{ status: string }>(
        'SELECT status FROM game_keys WHERE key_code = ?',
        [keyCode],
      );

      expect(rows.length).toBeGreaterThan(0);
      expect(rows[0].status).toBe('SOLD');
    } finally {
      if (res.body?.key) {
        await sqliteService.run(
          "UPDATE game_keys SET status = 'AVAILABLE' WHERE key_code = ?",
          [res.body.key],
        );
      }
      if (res.body?.transactionId) {
        await sqliteService.run('DELETE FROM transactions WHERE id = ?', [
          res.body.transactionId,
        ]);
      }
    }
  });

  // 2. Out of Stock Validation
  it('POST /transactions/purchase -> 400 when no AVAILABLE key exists and no transaction created', async () => {
    const availableKeys = await sqliteService.all<{ id: number }>(
      "SELECT id FROM game_keys WHERE game_id = ? AND status = 'AVAILABLE'",
      [2],
    );

    await sqliteService.run(
      "UPDATE game_keys SET status = 'SOLD' WHERE game_id = ?",
      [2],
    );

    try {
      const beforeRows = await sqliteService.all<{ total: number }>(
        'SELECT COUNT(*) AS total FROM transactions',
      );
      const totalBefore = Number(beforeRows[0]?.total ?? 0);

      const res = await request(app.getHttpServer())
        .post('/transactions/purchase')
        .send({ userId: 2, gameId: 2 });

      expect(res.status).toBe(400);

      const afterRows = await sqliteService.all<{ total: number }>(
        'SELECT COUNT(*) AS total FROM transactions',
      );
      const totalAfter = Number(afterRows[0]?.total ?? 0);

      expect(totalAfter).toBe(totalBefore);
    } finally {
      for (const key of availableKeys) {
        await sqliteService.run(
          "UPDATE game_keys SET status = 'AVAILABLE' WHERE id = ?",
          [key.id],
        );
      }
    }
  });

  // 3. Not Found Game
  it('GET /games/:id & POST /transactions/purchase -> 404 when game does not exist', async () => {
    const missingGameId = 999999;

    const getRes = await request(app.getHttpServer()).get(
      `/games/${missingGameId}`,
    );
    expect(getRes.status).toBe(404);

    const postRes = await request(app.getHttpServer())
      .post('/transactions/purchase')
      .send({ userId: 2, gameId: missingGameId });
    expect(postRes.status).toBe(404);
  });
});
