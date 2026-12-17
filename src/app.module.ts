import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { GamesModule } from './games/games.module';
import { GameKeyModule } from './game-key/game-key.module';
import { TransactionsModule } from './transactions/transactions.module';
<<<<<<< HEAD
import { PrometheusModule } from '@willsoto/nestjs-prometheus';

@Module({
  imports: [DatabaseModule, UsersModule, GamesModule, GameKeyModule, TransactionsModule, 
    PrometheusModule.register({
      path: '/metrics',
      defaultMetrics: {
        enabled: true,
      },
    })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
=======
import { MetricsModule } from './metrics/metrics.module';

@Module({
  imports: [
    DatabaseModule,
    UsersModule,
    GamesModule,
    GameKeyModule,
    TransactionsModule,
    MetricsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
>>>>>>> 8a6f50514b63f4c35a7b5a983299e0f77c7f2e4c
