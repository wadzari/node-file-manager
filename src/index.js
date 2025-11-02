import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { FileManager } from "./services/file-manager.js";

const rl = createInterface({
  input: stdin,
  output: stdout,
});

const fm = new FileManager();

rl.on('line', (line) => {
  fm.printDir()
})

rl.on('SIGINT', () => {
  fm.printBye()
  rl.close()
});
