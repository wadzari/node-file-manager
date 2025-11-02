import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
const rl = createInterface({
  input: stdin,
  output: stdout,
});

import { FileManager } from "./services/file-manager.js";

const fm = new FileManager();

rl.on('line', (line) => {
  fm.printGreeting()
})

rl.on('SIGINT', () => {
  fm.printBye()
  rl.close()
});
