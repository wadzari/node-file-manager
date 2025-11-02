import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { FileManager } from "./services/file-manager.js";
import { EXIT_COMMAND } from './services/consts.js';

const rl = createInterface({
  input: stdin,
  output: stdout,
});

const fm = new FileManager();

rl.on('line', (line) => {
  const [cmd, ...args] = line.split(' ');

  if (cmd === EXIT_COMMAND) {
    rl.emit('SIGINT')
  }

  fm.printDir()
})

rl.on('SIGINT', () => {
  fm.printBye()
  rl.close()
  process.exit(0)
});
