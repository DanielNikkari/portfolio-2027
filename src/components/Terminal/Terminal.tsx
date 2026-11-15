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
  const history = useRef<string[]>([]);
  // Position in `history` while browsing; equals history.length when not browsing.
  const cursor = useRef(0);
  const draft = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [entries]);

  // Keep the prompt visible above the on-screen keyboard. iOS overlays the keyboard
  // without resizing the layout, so reserve its height as padding and scroll to the end.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    let last = 0;
    const update = () => {
      const keyboard = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--keyboard', `${keyboard}px`);
      // Only snap to the prompt when the keyboard height actually changes, never on
      // plain scrolling, otherwise the user can't scroll up through the output.
      if (keyboard > 0 && Math.abs(keyboard - last) > 1) {
        bottomRef.current?.scrollIntoView({ block: 'end' });
      }
      last = keyboard;
    };
    vv.addEventListener('resize', update);
    return () => vv.removeEventListener('resize', update);
  }, []);

  const execute = useCallback((raw: string) => {
    const command = raw.trim();
    if (command && history.current[history.current.length - 1] !== command) {
      history.current.push(command);
    }
    cursor.current = history.current.length;
    draft.current = '';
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

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const list = history.current;
    if (e.key === 'ArrowUp') {
      if (cursor.current === 0) return;
      if (cursor.current === list.length) draft.current = input;
      cursor.current -= 1;
      setInput(list[cursor.current]);
    } else {
      if (cursor.current >= list.length) return;
      cursor.current += 1;
      setInput(cursor.current === list.length ? draft.current : list[cursor.current]);
    }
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
            onKeyDown={onKeyDown}
            onFocus={() =>
              setTimeout(() => bottomRef.current?.scrollIntoView({ block: 'end' }), 300)
            }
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
