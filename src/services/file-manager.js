import { parseArgs } from 'node:util';
import { createInterface } from 'node:readline/promises';
import { exit, env, stdin, stdout } from 'node:process';
import { FilesService } from './files.js';
import { EXIT_COMMAND, ERROR_MESSAGES, ARGS_OPTIONS, DEFAULT_USER_NAME } from './consts.js'

const rl = createInterface({
  input: stdin,
  output: stdout,
});

const { values: args } = parseArgs({ options: ARGS_OPTIONS });

export class FileManager {
  constructor() {
    this.currentDir = env.HOME;
    this.userName = args.username || DEFAULT_USER_NAME;
    this.handlers = {
      cat: this.read,
      add: this.create,
      rn: this.rename
    }
    this.printGreeting()
  }

  start = () => {
    rl.on('line', async (line) => {
      const [cmd, ...args] = line.split(' ');

      if (cmd === EXIT_COMMAND) {
        rl.emit('SIGINT')
      }

      await this.run(cmd, args)
      this.printDir()
    })

    rl.on('SIGINT', () => {
      this.printBye()
      rl.close()
      exit(0)
    });
  }

  printGreeting = () => {
    stdout.write(`Welcome to the File Manager, ${this.userName}!\n`)
  }

  printBye = () => {
    stdout.write(`Thank you for using File Manager, ${this.userName}, goodbye!\n`)
  }

  printDir = () => {
    stdout.write(`You are currently in ${this.currentDir}\n`)
  }

  run = async (cmd, args) => {
    const handler = this.handlers[cmd];
    if (cmd.length === 0) return;

    if (!handler) {
      stdout.write(ERROR_MESSAGES.INVALID_INPUT + '\n')
      return
    }

    await handler(...args)
  }

  read = async (fileName) => FilesService.cat(this.currentDir, fileName)

  create = async (fileName) => FilesService.create(this.currentDir, fileName)

  rename = async (pathToFile, newFileName) => FilesService.rename(this.currentDir, pathToFile, newFileName)
}

