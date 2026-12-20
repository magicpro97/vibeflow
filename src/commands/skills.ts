import { readdirSync, statSync } from "node:fs";
import { enrichFreshness, verifyFreshnessCommand } from "../skills/anchor-freshness.js";
import { handleCuratorSubcommand } from "../skills/curator-scan.js";
import { showSkill } from "../skills/lifecycle.js";
import { handleSemanticFilterSubcommand } from "../skills/semantic-filter.js";
import {
  handleSkillsSyncSubcommand,
  handleSkillsVerifySyncSubcommand,
} from "../skills/sync-command.js";
import {
  CANONICAL_SKILL_ROOTS,
  CTX_DIR,
  MIRROR_SKILL_ROOTS,
  SKILL_MIRRORS,
  c,
  crystallize,
  cwd,
  discoverSkills,
  draftSkillName,
  draftSkillTemplate,
  existsSync,
  handleAuditDuplicatesSubcommand,
  handleCiDomainIntegrity,
  handleCiSecurity,
  handleCiValidation,
  handleDomainSubcommand,
  handleFactsSubcommand,
  handleImpactEvidenceSubcommand,
  handleImpactSubcommand,
  handleOptimizeDescription,
  handlePolicyChecksSubcommand,
  handleProposeMergeSubcommand,
  handleProposeSplitSubcommand,
  handleRegistrySubcommand,
  handleSkillAuditLog,
  handleSkillCiGate,
  handleTelemetrySubcommand,
  importSkillFromDir,
  importSkillsFromParent,
  join,
  matchSkillsForTask,
  migrateToSharedCatalog,
  out,
  proposeCrystallizeUpdate,
  readFileSync,
  readState,
  recordSkillResolution,
  renderSkillIndex,
  renderSkillNeeds,
  resolveDraftDomain,
  resolveSkillNeeds,
  scanRepo,
  skillTemplate,
  skillsEvalCmd,
  skillsUpdateDependentCmd,
  validateSkillRoots,
  verifyLockMarketplaceSchemas,
  verifyLockMirrorCompleteness,
  verifyRegistryLockIntegrity,
  verifySkillCommand,
  writeFileSafe,
} from "./_shared.js";
import { handleDraftSkill } from "./skills-draft.js";

export function countSkillDirs(repo: string, root: string): number {
  const base = join(repo, root);
  if (!existsSync(base)) return 0;
  return readdirSync(base).filter((entry) => {
    const dir = join(base, entry);
    try {
      return statSync(dir).isDirectory() && existsSync(join(dir, "SKILL.md"));
    } catch {
      return false;
    }
  }).length;
}

export async function skills(sub: string | undefined, rest: string[] = []): Promise<number> {
  const repo = cwd();
  const found = discoverSkills(repo);
  if (sub === undefined || sub === "list") {
    if (!found.length) {
      out(
        "vf",
        c.dim(`No skills discovered under ${CTX_DIR}/skills, .kiro/skills, or .claude/skills.`),
      );
      return 0;
    }
    for (const s of found) enrichFreshness(s, repo);
    process.stdout.write(renderSkillIndex(found));
    return 0;
  }
  if (sub === "show") return showSkill(found, rest);
  if (sub === "validate") {
    const includeMirrors = rest.includes("--include-mirrors");
    const result = validateSkillRoots(repo, { includeMirrors });
    for (const w of result.warnings) out("vf", c.yellow(`! ${w}`));
    for (const e of result.errors) out("vf", c.red(`✗ ${e}`));
    if (result.ok) {
      out("vf", c.green(`✔ ${result.skills.length} skill(s) valid`));
      return 0;
    }
    if (result.skills.length === 0) {
      const searched = includeMirrors
        ? [...CANONICAL_SKILL_ROOTS, ...MIRROR_SKILL_ROOTS]
        : CANONICAL_SKILL_ROOTS;
      const lines = [c.red(`✗ no skills found under ${searched.join(", ")}`)];
      if (!includeMirrors) {
        let foundMirrorSkills = false;
        for (const root of MIRROR_SKILL_ROOTS) {
          const count = countSkillDirs(repo, root);
          if (count > 0) {
            foundMirrorSkills = true;
            const label = SKILL_MIRRORS.includes(root) ? " (engine mirrors)" : "";
            lines.push(c.dim(`  found ${count} skill(s) under ${root}${label}`));
          }
        }
        if (foundMirrorSkills) {
          lines.push(c.dim("  mirror-only repo: run `vf skills validate --include-mirrors`"));
        }
        lines.push(c.dim(`  or add canonical skills under ${CANONICAL_SKILL_ROOTS[0]}/`));
      }
      out("vf", lines.join("\n"), { level: "error" });
    } else {
      out("vf", c.red(`✗ ${result.errors.length} validation error(s)`), { level: "error" });
    }
    return 1;
  }
  if (sub === "search") {
    const term = rest.join(" ").trim();
    if (!term) {
      out("vf", c.red("Usage: vf skills search <term>"), {
        level: "error",
      });
      return 2;
    }
    const matches = matchSkillsForTask(found, term);
    if (!matches.length) {
      out("vf", c.dim(`No skill matched "${term}".`));
      return 0;
    }
    for (const m of matches) {
      out("vf", `${c.bold(m.skill.name)} ${c.dim(`(${m.score.toFixed(2)})`)} — ${m.reason}`);
    }
    return 0;
  }
  if (sub === "resolve") {
    const state = readState(repo);
    const needs = resolveSkillNeeds({
      repo,
      attachments: (state?.attachments ?? []).map((a) => a.name),
      task: state?.goal,
      profile: scanRepo(repo),
    });
    recordSkillResolution("resolve", needs);
    process.stdout.write(renderSkillNeeds(needs));
    return 0;
  }
  if (sub === "telemetry") return handleTelemetrySubcommand();
  if (sub === "audit-log") return handleSkillAuditLog(repo, rest);
  if (sub === "audit-duplicates") return handleAuditDuplicatesSubcommand(repo, rest);
  if (sub === "sync") return handleSkillsSyncSubcommand(repo, rest);
  if (sub === "verify-sync") return handleSkillsVerifySyncSubcommand(repo, rest);
  if (sub === "import") {
    const target = rest.join(" ").trim();
    if (!target) {
      out("vf", c.red("Usage: vf skills import <dir>   (a directory containing SKILL.md)"), {
        level: "error",
      });
      return 2;
    }
    if (target.startsWith("context7:")) {
      out(
        "vf",
        c.yellow(
          `! context7 lookup not auto-executed. Run \`vf discover skills ${target.slice("context7:".length)} --yes\` first, then \`vf skills import <download-dir>\`.`,
        ),
      );
      return 2;
    }
    const result = importSkillFromDir(repo, target);
    // If single-skill import found nothing, try parent-dir import.
    const finalResult = result.imported.length > 0 ? result : importSkillsFromParent(repo, target);
    for (const w of finalResult.warnings) out("vf", c.yellow(`! ${w}`));
    for (const e of finalResult.errors) out("vf", c.red(`✗ ${e}`));
    if (finalResult.ok) {
      out(
        "vf",
        c.green(
          `✔ imported ${finalResult.imported.length} skill(s): ${finalResult.imported.join(", ")}`,
        ),
      );
      return 0;
    }
    out("vf", c.red(`✗ import failed: ${finalResult.errors.join("; ")}`), { level: "error" });
    return 1;
  }
  if (sub === "init") {
    const name = rest[0]?.trim();
    if (!name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
      out("vf", c.red("Usage: vf skills init <name>  (lowercase-hyphen, e.g. compose-screen-ux)"), {
        level: "error",
      });
      return 2;
    }
    const dir = join(repo, CTX_DIR, "skills", name);
    const skillMd = join(dir, "SKILL.md");
    if (existsSync(skillMd)) {
      out("vf", c.red(`Skill "${name}" already exists at ${skillMd}.`), {
        level: "error",
      });
      return 1;
    }
    writeFileSafe(skillMd, skillTemplate(name));
    out("vf", c.green(`+ scaffolded skill ${c.bold(name)} → ${skillMd}`));
    out(
      "vf",
      c.dim(
        "Edit triggers/capabilities so `vf skills search <task>` matches it, then fill the steps.",
      ),
    );
    return 0;
  }
  if (sub === "draft") return handleDraftSkill(repo, rest);
  if (sub === "verify") {
    return verifySkillCommand(repo, rest);
  }
  if (sub === "crystallize") {
    const runId = rest[0]?.trim();
    if (!runId) {
      out("vf", c.red("Usage: vf skills crystallize <run-id>"), { level: "error" });
      return 2;
    }
    // Missing run/journal files are empty sources, not errors.
    const logPath = join(repo, CTX_DIR, "logs", "current.log");
    const journalPath = join(repo, CTX_DIR, "knowledge", "log.md");
    const readLines = (p: string): string[] =>
      existsSync(p) ? readFileSync(p, "utf8").split("\n") : [];
    const result = crystallize({
      runId,
      logLines: readLines(logPath),
      journalLines: readLines(journalPath),
    });
    if (!result.hasPatterns) {
      out(
        "vf",
        c.dim(
          `No recurring patterns crossed the threshold for run "${runId}" — nothing to crystallize.`,
        ),
      );
      return 0;
    }
    // #664: check if patterns match an existing skill — propose a patch instead of a draft.
    const proposal = proposeCrystallizeUpdate(repo, result.patterns, runId);
    if (proposal.hasProposal && proposal.proposal) {
      const p = proposal.proposal;
      out("vf", c.bold(`PATCH PROPOSAL for skill "${p.targetSkill}"`));
      out("vf", c.dim("─".repeat(60)));
      out("vf", `Affected files: ${p.affectedFiles.join(", ")}`);
      out("vf", `Eval: ${p.evalCommands.join("; ")}`);
      out("vf", "");
      out("vf", c.dim("Proposed diff:"));
      out("vf", p.diff);
      out("vf", c.dim("─".repeat(60)));
      out("vf", c.dim("No draft written. Review the proposal above and apply manually."));
      return 0;
    }
    // No match — fall through to existing draft behavior.
    const draftDir = join(repo, CTX_DIR, "skills", result.draftName);
    const draftMd = join(draftDir, "SKILL.md");
    if (existsSync(draftMd)) {
      out("vf", c.red(`Draft "${result.draftName}" already exists at ${draftMd}.`), {
        level: "error",
      });
      return 1;
    }
    writeFileSafe(draftMd, result.draft);
    out("vf", c.green(`+ drafted skill ${c.bold(result.draftName)} → ${draftMd}`));
    out(
      "vf",
      c.dim(
        `${result.patterns.length} pattern(s) crystallized. DRAFT only — NOT installed. Review the untracked file, then \`git add\` it if useful.`,
      ),
    );
    return 0;
  }
  if (sub === "migrate") {
    const result = migrateToSharedCatalog(repo);
    if (!result.migrated.length && !result.errors.length) {
      out("vf", c.dim("No project-scoped skills to migrate (nothing at .vibeflow/skills/)."));
      return 0;
    }
    for (const name of result.collisions) {
      out("vf", c.yellow(`! collision: ${name} — backed up existing, overwrote (last-write-wins)`));
    }
    for (const e of result.errors) out("vf", c.red(`✗ ${e}`));
    if (result.migrated.length) {
      out(
        "vf",
        c.green(
          `✔ migrated ${result.migrated.length} skill(s) to ~/.vibeflow/skills/: ${result.migrated.join(", ")}`,
        ),
      );
    }
    return result.errors.length ? 1 : 0;
  }
  if (sub === "domain") return handleDomainSubcommand(repo, rest);
  if (sub === "registry") return handleRegistrySubcommand(repo, rest);
  if (sub === "facts") return handleFactsSubcommand(repo, rest);
  if (sub === "impact-evidence") return handleImpactEvidenceSubcommand(repo, rest);
  if (sub === "impact") return handleImpactSubcommand(repo, rest);
  if (sub === "policy-checks") return handlePolicyChecksSubcommand(repo, rest);
  if (sub === "eval") return await skillsEvalCmd(repo, rest);
  if (sub === "update-dependent") return skillsUpdateDependentCmd(repo, rest);
  if (sub === "verify-lock") {
    const allErrors: string[] = [];
    const allWarnings: string[] = [];
    let ok = true;

    const lock = verifyRegistryLockIntegrity(repo);
    if (!lock.ok) {
      for (const e of lock.errors) out("vf", c.red(`[lock integrity] ${e}`));
      allErrors.push(...lock.errors);
      ok = false;
    }
    allWarnings.push(...lock.warnings.map((w) => `[lock integrity] ${w}`));

    const schema = verifyLockMarketplaceSchemas(repo);
    if (!schema.ok) {
      for (const e of schema.errors) out("vf", c.red(`[marketplace] ${e}`));
      allErrors.push(...schema.errors);
      ok = false;
    }
    allWarnings.push(...schema.warnings.map((w) => `[marketplace] ${w}`));

    const mirror = verifyLockMirrorCompleteness(repo);
    if (!mirror.ok) {
      for (const e of mirror.errors) out("vf", c.red(`[mirror] ${e}`));
      allErrors.push(...mirror.errors);
      ok = false;
    }
    allWarnings.push(...mirror.warnings.map((w) => `[mirror] ${w}`));

    for (const w of allWarnings) out("vf", c.yellow(`! ${w}`));
    if (ok) {
      out("vf", c.green("✔ lock file integrity + marketplace schema + mirror completeness OK"));
      return 0;
    }
    out("vf", c.red(`✗ ${allErrors.length} lock verification error(s)`), { level: "error" });
    return 1;
  }
  if (sub === "optimize-description") return handleOptimizeDescription(repo, rest);
  if (sub === "ci-gate") return handleSkillCiGate(repo, rest);
  if (sub === "ci-validation") return handleCiValidation(repo, rest);
  if (sub === "ci-security") return handleCiSecurity(repo, rest);
  if (sub === "ci-domain-integrity") return handleCiDomainIntegrity(repo, rest);
  if (sub === "verify-freshness") return verifyFreshnessCommand(found, repo);
  if (sub === "curator") return handleCuratorSubcommand(repo, rest);
  if (sub === "semantic-filter") return await handleSemanticFilterSubcommand(repo, rest);
  if (sub === "propose-merge") return handleProposeMergeSubcommand(repo, rest);
  if (sub === "propose-split") return handleProposeSplitSubcommand(repo, rest);
  out("vf", c.dim(`vf skills ${sub} — unrecognized subcommand.`));
  return 0;
}
