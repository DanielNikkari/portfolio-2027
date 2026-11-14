import { createContext, useContext } from 'react';

interface TerminalApi {
  /** Run a command exactly as if the visitor had typed it. */
  run: (command: string) => void;
}

export const TerminalContext = createContext<TerminalApi>({ run: () => {} });

export const useTerminal = () => useContext(TerminalContext);
