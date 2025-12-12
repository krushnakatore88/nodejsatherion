import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CsvService } from './csv.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [CsvService],
})
export class AppModule {}

