import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';
import { UsersModule } from '../users/users.module';
import { GamesModule } from '../games/games.module';
import { GameKeyModule } from '../game-key/game-key.module';
import { DatabaseModule } from '../database/database.module';
import { makeCounterProvider } from '@willsoto/nestjs-prometheus';

@Module({
  imports: [
    UsersModule,
    GamesModule,
    GameKeyModule,
    DatabaseModule,
  ],
  controllers: [TransactionsController],
  providers: [TransactionsService, makeCounterProvider({
    name: 'boonese_purchase_total',
      help: 'Total game key purchase attempts by result',
      labelNames: ['result'],
  })],
  exports: [TransactionsService],
})
export class TransactionsModule {}
