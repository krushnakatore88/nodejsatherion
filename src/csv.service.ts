import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as csv from 'csv-parser';

@Injectable()
export class CsvService {
  private readonly dataDir = path.join(__dirname, '..', 'data');

  async parseCsvFile(id: string): Promise<any> {
    const filePath = path.join(this.dataDir, `${id}.csv`);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(`CSV file with ID ${id} not found`);
    }

    return new Promise((resolve, reject) => {
      const results: any[] = [];

      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
          resolve({
            id,
            count: results.length,
            data: results,
          });
        })
        .on('error', (error) => {
          reject(error);
        });
    });
  }
}

