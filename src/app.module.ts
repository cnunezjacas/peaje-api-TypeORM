import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
/* Entities */
import { ManageModule } from './manage/manage.module';
/* Nomenclator */
import { NomenclatorModule } from './manage/modules-nomenclator/manage.module';

/* Store */
import { StoreModule } from './manage/modules-store/store.module';

/* Entity */
import { EntityModule } from './manage/modules-entity/entity.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: false, // Set to false in production
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    ManageModule,
    NomenclatorModule,
    StoreModule,
    EntityModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
