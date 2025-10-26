import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { DriversModule } from './drivers/drivers.module';
import { TeamsModule } from './teams/teams.module';

@Module({
  imports: [DriversModule, TeamsModule],
  controllers: [AppController],
})
export class AppModule {}
