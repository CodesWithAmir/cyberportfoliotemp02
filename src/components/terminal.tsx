"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { site } from "@/lib/site";

type Tone = "default" | "muted" | "strong" | "dim";

type TerminalLine =
  | { kind: "text"; text: string; tone?: Tone }
  | { kind: "run"; command: string; note: string }
  | {
      kind: "link";
      label: string;
      href: string;
      prefix?: string;
      external?: boolean;
    }
  | { kind: "anchor"; label: string; href: string };

type TerminalEntry =
  | { id: number; type: "command"; text: string }
  | { id: number; type: "output"; lines: TerminalLine[] };

const TONE_CLASS: Record<Tone, string> = {
  default: "text-paper/80",
  muted: "text-paper/45",
  strong: "text-paper",
  dim: "text-paper/35",
};

const BOOT_LINES: TerminalLine[] = [
  { kind: "text", text: "AMIR.SEC // SECURE SHELL v1.0", tone: "strong" },
  {
    kind: "text",
    text: "session established — guest@muhammad-amir",
    tone: "muted",
  },
  {
    kind: "text",
    text: 'Type "help" then press Enter to list commands.',
    tone: "default",
  },
];

const HELP_LINES: TerminalLine[] = [
  { kind: "text", text: "AVAILABLE COMMANDS", tone: "strong" },
  { kind: "run", command: "help", note: "list available commands" },
  { kind: "run", command: "whoami", note: "identity and current focus" },
  { kind: "run", command: "projects", note: "open the project dossier index" },
  { kind: "run", command: "skills", note: "technical capabilities" },
  { kind: "run", command: "socials", note: "verified channels and contact" },
  { kind: "run", command: "clear", note: "wipe terminal output" },
];

function resolveCommand(command: string): TerminalLine[] {
  switch (command) {
    case "help":
      return HELP_LINES;

    case "whoami":
      return [
        { kind: "text", text: "Muhammad Amir", tone: "strong" },
        {
          kind: "text",
          text: "Security operations — detection engineering, incident response, cloud hardening.",
        },
        {
          kind: "text",
          text: "Handle: CodesWithAmir · BSCS at NUML Lahore, Pakistan.",
          tone: "muted",
        },
        {
          kind: "text",
          text: "Status: open to security operations roles and projects.",
          tone: "muted",
        },
      ];

    case "projects": {
      const lines: TerminalLine[] = [
        {
          kind: "text",
          text: `PROJECT DOSSIERS — ${String(site.projects.dossiers.length).padStart(2, "0")} ON FILE`,
          tone: "strong",
        },
      ];
      site.projects.dossiers.forEach((dossier) => {
        lines.push({
          kind: "text",
          text: `${dossier.fileNo} / ${dossier.name} — ${dossier.classification.toLowerCase()}`,
        });
        lines.push({
          kind: "text",
          text: `${dossier.tagLabel.toLowerCase()}: ${dossier.tags.join(" · ")}`,
          tone: "muted",
        });
        if (dossier.repo) {
          lines.push({
            kind: "link",
            prefix: "repo",
            label: dossier.repo.label,
            href: dossier.repo.href,
            external: true,
          });
        } else {
          lines.push({
            kind: "text",
            text: "repo: on request",
            tone: "dim",
          });
        }
      });
      lines.push({
        kind: "anchor",
        label: "open the dossier archive",
        href: "#projects",
      });
      return lines;
    }

    case "skills": {
      const lines: TerminalLine[] = [
        { kind: "text", text: "CAPABILITY INDEX", tone: "strong" },
      ];
      site.capabilities.forEach((capability) => {
        lines.push({
          kind: "text",
          text: capability.title.toUpperCase(),
        });
        lines.push({
          kind: "text",
          text: capability.tags.join(" · "),
          tone: "muted",
        });
      });
      return lines;
    }

    case "socials": {
      const lines: TerminalLine[] = [
        { kind: "text", text: "VERIFIED CHANNELS", tone: "strong" },
      ];
      site.socials.forEach((social) => {
        lines.push({
          kind: "link",
          prefix: social.label.toLowerCase(),
          label: social.handle,
          href: social.href,
          external: !social.href.startsWith("mailto:"),
        });
      });
      return lines;
    }

    default:
      return [
        {
          kind: "text",
          text: `✗ command not found: ${command}`,
          tone: "strong",
        },
        {
          kind: "text",
          text: 'Type "help" for the list of available commands.',
          tone: "muted",
        },
      ];
  }
}

function LineView({
  line,
  onRun,
}: {
  line: TerminalLine;
  onRun: (command: string) => void;
}) {
  if (line.kind === "run") {
    return (
      <div className="grid grid-cols-[9ch_1fr] gap-x-2">
        <button
          type="button"
          onClick={() => onRun(line.command)}
          className="rounded-sm text-left text-paper underline decoration-line underline-offset-4 transition-colors duration-200 ease-signal hover:decoration-signal"
        >
          {line.command}
        </button>
        <span className="text-paper/45">{line.note}</span>
      </div>
    );
  }

  if (line.kind === "link") {
    return (
      <div className="[overflow-wrap:anywhere]">
        {line.prefix ? (
          <span className="mr-2 uppercase text-paper/45">{line.prefix}</span>
        ) : null}
        <a
          href={line.href}
          {...(line.external
            ? { target: "_blank", rel: "noreferrer noopener" }
            : {})}
          className="rounded-sm text-paper/85 underline decoration-line underline-offset-4 transition-colors duration-200 ease-signal hover:text-paper hover:decoration-signal"
        >
          {line.label}
        </a>
      </div>
    );
  }

  if (line.kind === "anchor") {
    return (
      <div>
        <a
          href={line.href}
          className="inline-flex items-baseline gap-2 rounded-sm text-paper/70 transition-colors duration-200 ease-signal hover:text-paper"
        >
          <span aria-hidden="true" className="text-signal">
            ↳
          </span>
          {line.label}
        </a>
      </div>
    );
  }

  return (
    <p
      className={`whitespace-pre-wrap [overflow-wrap:anywhere] ${TONE_CLASS[line.tone ?? "default"]}`}
    >
      {line.text}
    </p>
  );
}

export function Terminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    { id: 0, type: "output", lines: BOOT_LINES },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const nextIdRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep the newest output in view inside the terminal scrollback.
  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [entries]);

  const runCommand = useCallback((raw: string) => {
    const value = raw.trim();
    if (!value) return;

    const normalized = value.toLowerCase();
    setHistory((prev) =>
      prev[prev.length - 1] === value ? prev : [...prev, value],
    );
    setHistoryIndex(-1);
    setInput("");

    if (normalized === "clear") {
      setEntries([]);
      return;
    }

    const commandId = nextIdRef.current;
    const outputId = nextIdRef.current + 1;
    nextIdRef.current += 2;

    setEntries((prev) => [
      ...prev,
      { id: commandId, type: "command", text: value },
      { id: outputId, type: "output", lines: resolveCommand(normalized) },
    ]);
  }, []);

  const runFromOutput = useCallback(
    (command: string) => {
      runCommand(command);
      requestAnimationFrame(() => {
        inputRef.current?.focus({ preventScroll: true });
      });
    },
    [runCommand],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      if (history.length === 0) return;
      event.preventDefault();
      const next =
        historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next]);
      return;
    }

    if (event.key === "ArrowDown") {
      if (historyIndex < 0) return;
      event.preventDefault();
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    }
  };

  const handlePanelClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (target.closest("a, button, input, label")) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      onClick={handlePanelClick}
      className="terminal-surface overflow-hidden rounded-2xl border border-line shadow-[0_28px_90px_-44px_rgba(0,0,0,0.9)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-signal shadow-[0_0_10px_rgba(225,29,72,0.55)]"
          />
          <span className="text-paper/70">amir@portfolio</span>
          <span aria-hidden="true" className="text-paper/25">
            {"//"}
          </span>
          <span className="hidden sm:inline">secure shell</span>
          <span className="sm:hidden">shell</span>
        </div>
        <span aria-hidden="true" className="text-paper/35">
          TTY-01
        </span>
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        data-lenis-prevent
        className="terminal-scroll h-[300px] overflow-y-auto overscroll-contain px-4 py-4 font-mono text-xs leading-5 sm:h-[332px] sm:px-5 sm:py-5 sm:text-sm sm:leading-6"
      >
        {entries.length === 0 ? (
          <p className="text-paper/35">
            {'// screen cleared. Type "help" to list commands.'}
          </p>
        ) : (
          entries.map((entry) =>
            entry.type === "command" ? (
              <div
                key={entry.id}
                className="flex gap-2"
                data-terminal-entry="command"
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 select-none text-paper/40"
                >
                  guest@amir:~$
                </span>
                <span className="break-all text-paper/55">{entry.text}</span>
              </div>
            ) : (
              <div
                key={entry.id}
                className="space-y-0.5 pb-3.5 last:pb-0"
                data-terminal-entry={entry.type}
              >
                {entry.lines.map((line, index) => (
                  <LineView key={index} line={line} onRun={runFromOutput} />
                ))}
              </div>
            ),
          )
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-line px-4 py-3 sm:px-5"
      >
        <label htmlFor="terminal-input" className="sr-only">
          Terminal command
        </label>
        <span
          aria-hidden="true"
          className="shrink-0 select-none font-mono text-base leading-6 sm:text-sm"
        >
          <span className="text-paper/45">guest@amir</span>
          <span className="text-paper/30">:</span>
          <span className="text-paper/60">~</span>
          <span className="text-signal">$</span>
        </span>
        <input
          ref={inputRef}
          id="terminal-input"
          name="terminal-command"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={120}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          placeholder='type "help"'
          aria-describedby="terminal-hint"
          className="min-w-0 flex-1 rounded-sm bg-transparent font-mono text-base leading-6 text-paper caret-signal placeholder:text-paper/30 sm:text-sm"
        />
        <p id="terminal-hint" className="sr-only">
          Type help and press Enter to list commands. Use the up and down arrow
          keys to browse command history.
        </p>
      </form>
    </div>
  );
}
