import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { AdminUser } from './auth/entities/admin-user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // SQLite — база данных в одном файле, никакой установки не нужно
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite', // файл создастся автоматически в корне проекта
      entities: [User, AdminUser],
      synchronize: true, // автоматически создаёт таблицы
      logging: false,
    }),

    AuthModule,
    UsersModule,
  ],
})
export class AppModule {}
