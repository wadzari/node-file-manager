import { access, open, rename, constants } from 'node:fs/promises'
import { createReadStream } from 'node:fs';
import path, { dirname } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { ERROR_MESSAGES } from './consts.js';


export class FilesService {
  static async cat(dirName, fileName) {
    const TARGET_FILE = path.resolve(dirName, fileName);

    try {
      const stream = createReadStream(TARGET_FILE, { encoding: 'utf8' })
      await pipeline(stream, process.stdout)
    } catch (err) {
      process.stdout.write(ERROR_MESSAGES.OPERATION_FAILED + '\n');
    }
  }

  static async create(dirName, fileName) {
    const TARGET_FILE = path.resolve(dirName, fileName);

    try {
      await open(TARGET_FILE, 'ax')
    } catch (err) {
      process.stdout.write(ERROR_MESSAGES.OPERATION_FAILED + '\n');
    }
  }

}
