import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Banner } from './Banner';
import { runCommand } from './commands';
import { Prompt } from './Prompt';
import { TypedText } from './TypedText';
import { TerminalContext } from './TerminalContext';
import { Welcome } from './views';
import './terminal.css';

interface Entry {
  id: number;
  time: string;
  command: string;
  output: ReactNode;
}

const clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [showBanner, setShowBanner] = useState(true);
  const [input, setInput] = useState('');
  const [time, setTime] = useState(clock);
  const nextId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [entries]);

  const execute = useCallback((raw: string) => {
    const command = raw.trim();
    const result = command ? runCommand(command) : { output: null };
    if (result.clear) {
      setEntries([]);
      setShowBanner(false);
      return;
    }
    const id = nextId.current++;
    setEntries((prev) => [...prev, { id, time: clock(), command, output: result.output }]);
  }, []);

  const api = useMemo(() => ({ run: execute }), [execute]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    execute(input);
    setInput('');
  };

  return (
    <TerminalContext.Provider value={api}>
      <main className="terminal" onClick={() => inputRef.current?.focus()}>
        {showBanner && (
          <>
            <Banner />
            <Welcome />
          </>
        )}
        <div role="log" aria-live="polite">
          {entries.map((entry) => (
            <div key={entry.id} className="entry">
              <div className="line">
                <Prompt time={entry.time} />
                <span className="typed">
                  <TypedText value={entry.command} />
                </span>
              </div>
              <div className="output">{entry.output}</div>
            </div>
          ))}
        </div>
        <form className="line" onSubmit={submit}>
          <Prompt time={time} />
          <span className="typed">
            <TypedText value={input} />
          </span>
          <span className="cursor" />
          <input
            ref={inputRef}
            className="hidden-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Terminal input"
            autoFocus
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </form>
        <div ref={bottomRef} />
      </main>
    </TerminalContext.Provider>
  );
}
