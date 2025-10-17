import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { parse } from 'dotenv';
import { join } from 'path';

@Injectable()
export class ConfigService {
  private readonly envConfig: { [key: string]: string };

  constructor() {
    const isDevelopmentEnv = process.env.NODE_ENV !== 'production';

    // Ruta correcta desde la raíz del proyecto
    const envFilePath = isDevelopmentEnv
      ? join(process.cwd(), 'test/.env.development')
      : join(process.cwd(), 'test/.env.production');

    if (!fs.existsSync(envFilePath)) {
      console.log(`${envFilePath} no existe`);
    }

    this.envConfig = parse(fs.readFileSync(envFilePath).toString());
  }

  get(key: string): string {
    return this.envConfig[key];
  }
}