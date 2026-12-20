import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { skills } from "../src/commands.js";
import { countSkillDirs } from "../src/commands/skills.js";
import { CTX_DIR } from "../src/core.js";
import { skillsCommandHelp } from "../src/help/skills-command-help.js";
import { SKILL_MIRRORS } from "../src/workflow-artifacts.js";

const REPO_ROOT = join(import.meta.dir, "..");
const dirs: string[] = [];
const origCwd = process.cwd();

afterEach(() => {
  process.chdir(origCwd);
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function tempRepo(): string {
  const dir = mkdtempSync(join(tmpdir(), "vf-skills-validate-mirrors-"));
  dirs.push(dir);
  process.chdir(dir);
  return dir;
}

function skillBody(name: string): string {
  return [
    "---",
    `name: ${name}`,
    `description: A well-formed ${name} skill used to test mirror validation hints.`,
    "---",
    "",
    `# ${name}`,
    "",
    "Use when testing. The body must be at least 50 chars to pass the actionable instructions check.",
    "",
    "## Steps",
    "1. First step. Second step. Third step. Fourth step. Fifth step. Sixth step.",
    "2. Run `ls` to verify the directory listing matches.",
    "3. Confirm output and exit.",
    "",
  ].join("\n");
}

function writeSkill(root: string, name: string): void {
  const dir = join(root, name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "SKILL.md"), skillBody(name));
}

function captureConsole(): { output: () => string; restore: () => void } {
  const lines: string[] = [];
  const origLog = console.log;
  const origErr = console.error;
  console.log = (...args: unknown[]) => {
    lines.push(args.join(" "));
  };
  console.error = (...args: unknown[]) => {
    lines.push(args.join(" "));
  };
  return {
    output: () => lines.join("\n"),
    restore: () => {
      console.log = origLog;
      console.error = origErr;
    },
  };
}

function outputWithPosixSeparators(capture: { output: () => string }): string {
  return capture.output().replace(/\\/g, "/");
}

describe("vf skills validate mirror-only repos", () => {
  test("mirror-only repo fails closed and points to --include-mirrors", async () => {
    const repo = tempRepo();
    mkdirSync(join(repo, CTX_DIR, "skills"), { recursive: true });
    writeSkill(join(repo, ".agents", "skills"), "demo");

    const capture = captureConsole();
    try {
      const rc = await skills("validate", []);
      expect(rc).toBe(1);
      const output = outputWithPosixSeparators(capture);
      expect(output).toContain(".vibeflow/skills");
      expect(output).toContain("found 1 skill(s) under .agents/skills");
      expect(output).toContain("vf skills validate --include-mirrors");
      expect(output).not.toContain("vf skills sync");
    } finally {
      capture.restore();
    }
  });

  test("--include-mirrors validates the mirror-only repo", async () => {
    const repo = tempRepo();
    mkdirSync(join(repo, CTX_DIR, "skills"), { recursive: true });
    writeSkill(join(repo, ".agents", "skills"), "demo");

    const capture = captureConsole();
    try {
      const rc = await skills("validate", ["--include-mirrors"]);
      expect(rc).toBe(0);
      expect(capture.output()).toContain("1 skill(s) valid");
    } finally {
      capture.restore();
    }
  });

  test("empty repo with no mirrors still fails closed without sync hint", async () => {
    const repo = tempRepo();
    mkdirSync(join(repo, CTX_DIR, "skills"), { recursive: true });

    const capture = captureConsole();
    try {
      const rc = await skills("validate", []);
      expect(rc).toBe(1);
      const output = outputWithPosixSeparators(capture);
      expect(output).toContain(".vibeflow/skills");
      expect(output).toContain("add canonical skills under .vibeflow/skills/");
      expect(output).not.toContain("--include-mirrors");
      expect(output).not.toContain("vf skills sync");
    } finally {
      capture.restore();
    }
  });

  test("--include-mirrors with no skills reports all searched roots", async () => {
    const repo = tempRepo();
    mkdirSync(join(repo, CTX_DIR, "skills"), { recursive: true });

    const capture = captureConsole();
    try {
      const rc = await skills("validate", ["--include-mirrors"]);
      expect(rc).toBe(1);
      const output = outputWithPosixSeparators(capture);
      for (const root of [".vibeflow/skills", ".kiro/skills", ...SKILL_MIRRORS]) {
        expect(output).toContain(root);
      }
      expect(output).not.toContain("mirror-only repo");
    } finally {
      capture.restore();
    }
  });

  test("default validate checks only canonical skills when mirrors also exist", async () => {
    const repo = tempRepo();
    writeSkill(join(repo, CTX_DIR, "skills"), "canonical-skill");
    mkdirSync(join(repo, ".claude", "skills", "broken"), { recursive: true });
    writeFileSync(join(repo, ".claude", "skills", "broken", "SKILL.md"), "# broken\n");

    const canonicalCapture = captureConsole();
    try {
      expect(await skills("validate", [])).toBe(0);
      expect(canonicalCapture.output()).toContain("1 skill(s) valid");
    } finally {
      canonicalCapture.restore();
    }

    const mirrorCapture = captureConsole();
    try {
      expect(await skills("validate", ["--include-mirrors"])).toBe(1);
      expect(mirrorCapture.output()).toContain("validation error(s)");
    } finally {
      mirrorCapture.restore();
    }
  });

  test("--include-mirrors still validates .kiro/skills and every SKILL_MIRRORS root", async () => {
    const repo = tempRepo();
    mkdirSync(join(repo, CTX_DIR, "skills"), { recursive: true });
    writeSkill(join(repo, ".kiro", "skills"), "kiro-skill");
    for (const [index, root] of SKILL_MIRRORS.entries()) {
      writeSkill(join(repo, root), `mirror-skill-${index}`);
    }

    const capture = captureConsole();
    try {
      const rc = await skills("validate", ["--include-mirrors"]);
      expect(rc).toBe(0);
      expect(capture.output()).toContain(`${SKILL_MIRRORS.length + 1} skill(s) valid`);
    } finally {
      capture.restore();
    }
  });

  test("counts only directories containing SKILL.md as mirror skills", async () => {
    const repo = tempRepo();
    mkdirSync(join(repo, CTX_DIR, "skills"), { recursive: true });
    mkdirSync(join(repo, ".agents", "skills", "notaskill"), { recursive: true });

    const defaultCapture = captureConsole();
    try {
      expect(await skills("validate", [])).toBe(1);
      const output = defaultCapture.output();
      expect(output).not.toContain("found 1 skill(s)");
      expect(output).not.toContain("--include-mirrors");
    } finally {
      defaultCapture.restore();
    }

    const mirrorCapture = captureConsole();
    try {
      expect(await skills("validate", ["--include-mirrors"])).toBe(1);
      expect(mirrorCapture.output()).toContain("missing SKILL.md");
    } finally {
      mirrorCapture.restore();
    }
  });

  test("tolerates a broken mirror entry when counting skills", () => {
    const repo = tempRepo();
    mkdirSync(join(repo, ".agents", "skills"), { recursive: true });
    const target = join(repo, "missing-target");
    const link = join(repo, ".agents", "skills", "dangling");
    if (process.platform === "win32") {
      try {
        symlinkSync(target, link);
      } catch {
        // Windows symlink creation may require elevation or Developer Mode.
        return;
      }
    } else {
      symlinkSync(target, link);
    }

    expect(countSkillDirs(repo, ".agents/skills")).toBe(0);
  });

  test("does not label .kiro/skills as an engine mirror", async () => {
    const repo = tempRepo();
    mkdirSync(join(repo, CTX_DIR, "skills"), { recursive: true });
    writeSkill(join(repo, ".kiro", "skills"), "kiro-skill");

    const capture = captureConsole();
    try {
      expect(await skills("validate", [])).toBe(1);
      const output = outputWithPosixSeparators(capture);
      expect(output).toContain("found 1 skill(s) under .kiro/skills");
      expect(output).toContain("vf skills validate --include-mirrors");
      const kiroLine = output.split("\n").find((line) => line.includes("under .kiro/skills"));
      expect(kiroLine).not.toContain("(engine mirrors)");
    } finally {
      capture.restore();
    }
  });

  test("help and all doc mirrors document validate --include-mirrors", () => {
    const help = skillsCommandHelp();
    expect(help).toContain("validate [--include-mirrors]");
    expect(help).toContain("--include-mirrors also validates .kiro/skills");
    for (const pair of [
      ["docs/SKILLS_SYSTEM.md", "landing/src/content/wiki/SKILLS_SYSTEM.md"],
      ["docs/COMMAND_REFERENCE.md", "landing/src/content/wiki/COMMAND_REFERENCE.md"],
      ["docs/USER_GUIDE.md", "landing/src/content/wiki/USER_GUIDE.md"],
    ]) {
      for (const path of pair) {
        const doc = readFileSync(join(REPO_ROOT, path), "utf8");
        expect(doc).toContain("vf skills validate --include-mirrors");
      }
    }
  });
});
