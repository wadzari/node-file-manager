import process from 'node:process';
import { parseArgs } from 'node:util';
import { ARGS_OPTIONS, DEFAULT_USER_NAME } from './consts.js'

const { values: args } = parseArgs({ options: ARGS_OPTIONS });

export class FileManager {
  constructor() {
    this.currentDir = process.env.HOME;
    this.userName = args.username || DEFAULT_USER_NAME;
    this.printGreeting()
  }

  printGreeting = () => {
    process.stdout.write(`Welcome to the File Manager, ${this.userName}!\n`)
  }

  printBye = () => {
    process.stdout.write(`Thank you for using File Manager, ${this.userName}, goodbye!\n`)
  }

  printDir = () => {
    process.stdout.write(`You are currently in ${this.currentDir}\n`)
  }
}

