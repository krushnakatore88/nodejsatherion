import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { CsvService } from './csv.service';

@Controller()
export class AppController {
  constructor(private readonly csvService: CsvService) {}

  @Get()
  getHello(): { message: string } {
    return { message: 'Welcome to NestJS CSV Service' };
  }

  @Post('data/:id')
  async getCsvData(@Param('id') id: string): Promise<any> {
    return await this.csvService.parseCsvFile(id);
  }
}

