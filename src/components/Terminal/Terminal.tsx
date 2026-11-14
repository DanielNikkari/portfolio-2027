import { useEffect, useRef, useState } from 'react';
import { Banner } from './Banner';
import { runCommand } from './commands';
import { Prompt } from './Prompt';
import './terminal.css';

interface Entry {
  id: number;
  time: string;
  command: string;
  output: string[];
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

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = input.trim();
    const result = command ? runCommand(command) : { output: [] };
    if (result.clear) {
      setEntries([]);
      setShowBanner(false);
    } else {
      setEntries((prev) => [
        ...prev,
        { id: nextId.current++, time: clock(), command, output: result.output },
      ]);
    }
    setInput('');
  };

  return (
    <main className="terminal" onClick={() => inputRef.current?.focus()}>
      {showBanner && <Banner />}
      <div role="log" aria-live="polite">
        {entries.map((entry) => (
          <div key={entry.id} className="entry">
            <div className="line">
              <Prompt time={entry.time} />
              <span className="typed">{entry.command}</span>
            </div>
            {entry.output.map((line, i) => (
              <div key={i} className="output">
                {line || ' '}
              </div>
            ))}
          </div>
        ))}
      </div>
      <form className="line" onSubmit={submit}>
        <Prompt time={time} />
        <span className="typed">{input}</span>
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
  );
}
