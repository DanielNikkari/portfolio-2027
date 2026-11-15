import { lazy, Suspense, useState, type ReactNode } from 'react';
import {
  ABOUT,
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  NAME,
  SKILL_GROUPS,
  type Role,
  type SkillBar,
} from '../../data/cv';
import { ARCH_NODES, type ArchNode } from '../../data/architecture';
import { COMMAND_CATALOG, type CatalogEntry } from './catalog';
import { useTerminal } from './TerminalContext';

const ArchitectureCanvas = lazy(() => import('./ArchitectureCanvas'));

const CATALOG: readonly CatalogEntry[] = COMMAND_CATALOG;

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="out-heading">{children}</h2>;
}

function ExternalLink({ href, children }: { href: string; children?: ReactNode }) {
  return (
    <a className="out-link" href={href} target="_blank" rel="noreferrer noopener">
      {children ?? href}
    </a>
  );
}

/** A command name that runs itself when clicked (handy on phones). */
export function RunButton({ command, children }: { command: string; children?: ReactNode }) {
  const { run } = useTerminal();
  return (
    <button
      type="button"
      className="cmd"
      onClick={(e) => {
        e.stopPropagation(); // don't pop up the on-screen keyboard
        run(command);
      }}
    >
      {children ?? command}
    </button>
  );
}

function Bar({ level }: { level: number }) {
  return (
    <span className="bar" aria-hidden="true">
      <span className="bar-fill" style={{ width: `${level * 100}%` }} />
    </span>
  );
}

function BarRow({ item, label }: { item: SkillBar; label?: string }) {
  return (
    <div className="bar-row">
      <span>{item.name}</span>
      <Bar level={item.level} />
      {label && <span className="out-muted">{label}</span>}
    </div>
  );
}

export function CommandList() {
  return (
    <ul className="cmd-list">
      {CATALOG.map((entry) => (
        <li key={entry.name}>
          <RunButton command={entry.name}>
            {[entry.name, ...(entry.aliases ?? [])].join(', ')}
          </RunButton>
          <span className="out-muted">{entry.description}</span>
        </li>
      ))}
    </ul>
  );
}

export function Welcome() {
  return (
    <section className="welcome">
      <p>Hi, I&apos;m {NAME}. Click a command or type it below:</p>
      <CommandList />
    </section>
  );
}

export function HelpView() {
  return (
    <>
      <p>Available commands:</p>
      <CommandList />
    </>
  );
}

export function AboutView() {
  return (
    <>
      <Heading>{NAME}</Heading>
      <p className="out-paragraph">{ABOUT}</p>
    </>
  );
}

export function EducationView() {
  return (
    <>
      <Heading>Education</Heading>
      {EDUCATION.map((item) => (
        <div key={item.title} className="out-block">
          <div className="out-strong">{item.title}</div>
          <div>
            {item.school} <span className="out-muted">| {item.period}</span>
          </div>
          {item.major && <div className="out-muted">Major: {item.major}</div>}
          {item.minor && <div className="out-muted">Minor: {item.minor}</div>}
        </div>
      ))}
    </>
  );
}

export function ExperienceTimeline() {
  const { run } = useTerminal();
  return (
    <>
      <Heading>Experience</Heading>
      <div className="timeline">
        {EXPERIENCE.map((role) => {
          const label = (
            <>
              <span className="out-strong">{role.title}</span> · {role.company}
            </>
          );
          return (
            <div key={`${role.company}-${role.title}`} className="timeline-row">
              <span className="out-muted">{role.period}</span>
              {role.projects ? (
                <button
                  type="button"
                  className="role-link"
                  onClick={(e) => {
                    e.stopPropagation(); // don't pop up the on-screen keyboard
                    run(`experience ${role.id}`);
                  }}
                >
                  {label}
                </button>
              ) : (
                <span>{label}</span>
              )}
            </div>
          );
        })}
      </div>
      <p className="out-muted out-hint">Underlined roles have more detail. Click one to open it.</p>
    </>
  );
}

export function RoleDetail({ role }: { role: Role }) {
  return (
    <div className="out-block">
      <div className="out-strong">{role.title}</div>
      <div className="out-muted">
        {role.company} | {role.period}
      </div>
      {role.projects ? (
        role.projects.map((project) => (
          <div key={project.name} className="project">
            <div>
              {project.label && <span className="out-muted">{project.label}: </span>}
              <span className="out-strong">{project.name}</span>
            </div>
            <div>{project.description}</div>
            {project.points?.map((point) => (
              <div key={point} className="point">
                {point}
              </div>
            ))}
          </div>
        ))
      ) : (
        <div className="out-muted">No further details on this role.</div>
      )}
    </div>
  );
}

export function SkillsView() {
  return (
    <>
      <Heading>Skills</Heading>
      {SKILL_GROUPS.map((group) => (
        <div key={group.title} className="out-block">
          <div className="out-strong">{group.title}</div>
          <div className="tags">
            {group.items.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export function LanguagesView() {
  return (
    <>
      <Heading>Languages</Heading>
      {LANGUAGES.map((item) => (
        <BarRow key={item.name} item={item} label={item.label} />
      ))}
    </>
  );
}

export function ContactView() {
  return (
    <>
      <Heading>Contact</Heading>
      <div className="contact">
        <span className="out-muted">City</span>
        <span>{CONTACT.city}</span>
        <span className="out-muted">Email</span>
        <ExternalLink href={`mailto:${CONTACT.email}`}>{CONTACT.email}</ExternalLink>
        <span className="out-muted">LinkedIn</span>
        <ExternalLink href={CONTACT.linkedin} />
        <span className="out-muted">GitHub</span>
        <ExternalLink href={CONTACT.github} />
      </div>
    </>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((tag) => (
        <span key={tag} className="tag">
          {tag}
        </span>
      ))}
    </div>
  );
}

export function ArchitectureView() {
  const { run } = useTerminal();
  const [canvasOpen, setCanvasOpen] = useState(false);
  return (
    <>
      <Heading>Agent Studio architecture</Heading>
      <p className="out-muted">Click a box to see what it does.</p>
      <p>
        <button
          type="button"
          className="cmd"
          onClick={(e) => {
            e.stopPropagation(); // don't pop up the on-screen keyboard
            setCanvasOpen(true);
          }}
        >
          [ open interactive diagram ]
        </button>
      </p>
      {canvasOpen && (
        <Suspense fallback={<div className="arch-loading">Loading diagram…</div>}>
          <ArchitectureCanvas onClose={() => setCanvasOpen(false)} />
        </Suspense>
      )}
      <div className="arch">
        {ARCH_NODES.map((node, i) => (
          <div key={node.id} className="arch-step">
            {i > 0 && (
              <div className="arch-arrow" aria-hidden="true">
                ↓
              </div>
            )}
            <button
              type="button"
              className="arch-box"
              onClick={(e) => {
                e.stopPropagation(); // don't pop up the on-screen keyboard
                run(`architecture ${node.id}`);
              }}
            >
              <span className="out-strong">{node.title}</span>
              <Tags items={node.tags} />
            </button>
            {node.note && <div className="arch-note out-muted">{node.note}</div>}
          </div>
        ))}
      </div>
    </>
  );
}

export function ArchitectureNodeView({ node }: { node: ArchNode }) {
  return (
    <>
      <Heading>{node.title}</Heading>
      <p className="out-paragraph">{node.description}</p>
      <Tags items={node.tags} />
      <p className="out-hint out-muted">
        Type <RunButton command="architecture" /> for the full picture.
      </p>
    </>
  );
}
