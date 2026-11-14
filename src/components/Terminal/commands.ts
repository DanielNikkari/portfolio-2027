export interface CommandResult {
  output: string[];
  /** Wipe the screen (history and banner) before printing the output. */
  clear?: boolean;
}

const clear = (): CommandResult => ({ output: [], clear: true });

const commands: Record<string, () => CommandResult> = {
  '--help': () => ({
    output: [
      'Available commands:',
      '  --help        show this message',
      '  clear, clr    clear the terminal',
      '',
      'More commands are coming soon. This is placeholder text.',
    ],
  }),
  clear,
  clr: clear,
};

export function runCommand(input: string): CommandResult {
  const name = input.trim().split(/\s+/)[0];
  const command = commands[name];
  return command
    ? command()
    : { output: [`zsh: command not found: ${name}`, 'Type --help for help.'] };
}
