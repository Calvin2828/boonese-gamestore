import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';
import { UsersModule } from '../users/users.module';
import { GamesModule } from '../games/games.module';
import { GameKeyModule } from '../game-key/game-key.module';
import { DatabaseModule } from '../database/database.module';
<<<<<<< HEAD
import { makeCounterProvider } from '@willsoto/nestjs-prometheus';
=======
>>>>>>> 8a6f50514b63f4c35a7b5a983299e0f77c7f2e4c

@Module({
  imports: [
    UsersModule,
    GamesModule,
    GameKeyModule,
    DatabaseModule,
  ],
  controllers: [TransactionsController],
<<<<<<< HEAD
  providers: [TransactionsService, makeCounterProvider({
    name: 'boonese_purchase_total',
      help: 'Total game key purchase attempts by result',
      labelNames: ['result'],
  })],
=======
  providers: [TransactionsService],
>>>>>>> 8a6f50514b63f4c35a7b5a983299e0f77c7f2e4c
  exports: [TransactionsService],
})
export class TransactionsModule {}
