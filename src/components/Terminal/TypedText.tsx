import { findCommand } from './catalog';

/** Typed input with the command word highlighted once it is a recognised command. */
export function TypedText({ value }: { value: string }) {
  const match = value.match(/^(\s*)(\S+)([\s\S]*)$/);
  if (!match) return <>{value}</>;
  const [, space, word, rest] = match;
  return (
    <>
      {space}
      <span className={findCommand(word) ? 'typed-known' : undefined}>{word}</span>
      {rest}
    </>
  );
}
