export interface CatalogEntry {
  name: string;
  aliases?: readonly string[];
  description: string;
}

/** Single source of truth for the command list shown at startup and by help. */
export const COMMAND_CATALOG = [
  { name: 'about', description: 'who I am' },
  { name: 'experience', description: 'work history (try: experience trimble)' },
  { name: 'education', description: 'studies and exchange' },
  { name: 'skills', description: 'languages, tools, cloud and AI' },
  {
    name: 'architecture',
    aliases: ['arch'],
    description: 'how the agent platform fits together',
  },
  { name: 'languages', description: 'spoken languages' },
  { name: 'contact', description: 'where to find me' },
  { name: 'help', description: 'show this list' },
  { name: 'clear', aliases: ['clr'], description: 'clear the terminal' },
] as const satisfies readonly CatalogEntry[];

export type CommandName = (typeof COMMAND_CATALOG)[number]['name'];

/** Look up a command by name or alias, ignoring case. */
export function findCommand(name: string): CatalogEntry | undefined {
  const lower = name.toLowerCase();
  const catalog: readonly CatalogEntry[] = COMMAND_CATALOG;
  return catalog.find((c) => c.name === lower || c.aliases?.includes(lower));
}
