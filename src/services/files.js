import { createReadStream } from 'node:fs';
import path, { dirname } from 'node:path';
import { pipeline } from 'node:stream/promises';


export class FilesService {
  static async cat(dirName, fileName) {
    const TARGET_FILE = path.resolve(dirName, fileName);

    try {
      const stream = createReadStream(TARGET_FILE, { encoding: 'utf8' })
      await pipeline(stream, process.stdout)
    } catch (err) {
      process.stdout.write('Operation Failed\n');
    }
  }
}

