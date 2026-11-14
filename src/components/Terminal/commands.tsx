import type { ReactNode } from 'react';
import { EXPERIENCE } from '../../data/cv';
import { COMMAND_CATALOG, type CatalogEntry, type CommandName } from './catalog';
import {
  AboutView,
  ContactView,
  EducationView,
  ExperienceTimeline,
  HelpView,
  LanguagesView,
  RoleDetail,
  SkillsView,
} from './views';

export interface CommandResult {
  output: ReactNode;
  /** Wipe the screen (history and banner) instead of printing the output. */
  clear?: boolean;
}

const CATALOG: readonly CatalogEntry[] = COMMAND_CATALOG;
const show = (output: ReactNode): CommandResult => ({ output });

function experience(args: string[]): CommandResult {
  if (args.length === 0) return show(<ExperienceTimeline />);

  const query = args.join(' ').toLowerCase();
  const matches = EXPERIENCE.filter(
    (role) =>
      role.id === query ||
      role.company.toLowerCase().includes(query) ||
      role.title.toLowerCase().includes(query),
  );
  if (matches.length > 0) {
    return show(
      matches.map((role) => <RoleDetail key={`${role.company}-${role.title}`} role={role} />),
    );
  }

  const options = [...new Set(EXPERIENCE.map((role) => role.id))].join(', ');
  return show(
    <>
      <div>No role matching &quot;{args.join(' ')}&quot;.</div>
      <div className="out-muted">Try: {options}</div>
    </>,
  );
}

const handlers: Record<CommandName, (args: string[]) => CommandResult> = {
  about: () => show(<AboutView />),
  experience,
  education: () => show(<EducationView />),
  skills: () => show(<SkillsView />),
  languages: () => show(<LanguagesView />),
  contact: () => show(<ContactView />),
  '--help': () => show(<HelpView />),
  clear: () => ({ output: null, clear: true }),
};

export function runCommand(input: string): CommandResult {
  const [rawName, ...args] = input.trim().split(/\s+/);
  const name = rawName.toLowerCase();
  const entry = CATALOG.find((c) => c.name === name || c.aliases?.includes(name));

  if (!entry) {
    return show(
      <>
        <div>zsh: command not found: {rawName}</div>
        <div className="out-muted">Type --help for help.</div>
      </>,
    );
  }
  return handlers[entry.name as CommandName](args);
}
