import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline';

/**
 * Prompt for a single line of user input. Hidden mode mutes terminal
 * echo so secrets aren't printed back.
 */
export async function prompt(question: string, opts: { hidden?: boolean } = {}): Promise<string> {
  if (opts.hidden && stdin.isTTY) return promptHidden(question);
  const rl = createInterface({ input: stdin, output: stdout, terminal: stdin.isTTY ?? false });
  try {
    return await new Promise<string>((resolve) => {
      rl.question(question, (answer) => resolve(answer.trim()));
    });
  } finally {
    rl.close();
  }
}

const CTRL_C = '';
const BACKSPACE = '';
const BACKSPACE_ALT = '\b';

function promptHidden(question: string): Promise<string> {
  return new Promise((resolve, reject) => {
    stdout.write(question);
    const wasRaw = stdin.isRaw;
    try {
      stdin.setRawMode(true);
    } catch (err) {
      reject(err);
      return;
    }
    stdin.resume();
    stdin.setEncoding('utf8');
    let buf = '';
    const cleanup = (): void => {
      stdin.removeListener('data', onData);
      stdin.pause();
      try {
        stdin.setRawMode(wasRaw ?? false);
      } catch {}
    };
    const onData = (chunk: string): void => {
      for (const ch of chunk) {
        if (ch === CTRL_C) {
          cleanup();
          stdout.write('\n');
          process.exit(130);
        }
        if (ch === '\r' || ch === '\n') {
          cleanup();
          stdout.write('\n');
          resolve(buf.trim());
          return;
        }
        if (ch === BACKSPACE || ch === BACKSPACE_ALT) {
          buf = buf.slice(0, -1);
          continue;
        }
        buf += ch;
      }
    };
    stdin.on('data', onData);
  });
}
