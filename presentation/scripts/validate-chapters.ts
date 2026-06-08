import { access, readFile, readdir } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

interface CliOptions {
  requireAudio: boolean;
}

interface ChapterEntry {
  id: string;
  title: string;
  narrationsVar: string;
  componentVar: string;
}

interface RegistryMaps {
  componentImports: Map<string, string>;
  narrationImports: Map<string, string>;
  entries: ChapterEntry[];
}

interface Segment {
  chapter: string;
  step: number;
  text: string;
  audio: string;
}

interface ChapterSnapshot {
  id: string;
  title: string;
  narrations: string[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const REGISTRY_PATH = path.resolve(ROOT, "src", "registry", "chapters.ts");
const AUDIO_SEGMENTS_PATH = path.resolve(ROOT, "audio-segments.json");
const AUDIO_ROOT = path.resolve(ROOT, "public", "audio");

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    requireAudio: false,
  };

  for (const arg of argv) {
    if (arg === "--require-audio") {
      options.requireAudio = true;
      continue;
    }
    throw new Error(`unknown arg: ${arg}`);
  }

  return options;
}

async function exists(filePath: string) {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function resolveModuleFile(fromDir: string, specifier: string) {
  const base = path.resolve(fromDir, specifier);
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, "index.ts"),
    path.join(base, "index.tsx"),
  ];

  for (const candidate of candidates) {
    if (await exists(candidate)) return candidate;
  }

  throw new Error(`Could not resolve module "${specifier}" from ${fromDir}`);
}

function parseRegistrySource(source: string): RegistryMaps {
  const componentImports = new Map<string, string>();
  const narrationImports = new Map<string, string>();

  for (const match of source.matchAll(/import\s+(\w+)\s+from\s+["']([^"']+)["'];/g)) {
    componentImports.set(match[1]!, match[2]!);
  }

  for (const match of source.matchAll(/import\s*\{\s*narrations\s+as\s+(\w+)\s*\}\s*from\s+["']([^"']+)["'];/g)) {
    narrationImports.set(match[1]!, match[2]!);
  }

  const entries: ChapterEntry[] = [];
  const entryRegex =
    /\{\s*id:\s*["']([^"']+)["']\s*,\s*title:\s*["']([^"']*)["']\s*,\s*narrations:\s*(\w+)\s*,\s*Component:\s*(\w+)\s*,?\s*\}/gs;

  for (const match of source.matchAll(entryRegex)) {
    entries.push({
      id: match[1]!,
      title: match[2]!,
      narrationsVar: match[3]!,
      componentVar: match[4]!,
    });
  }

  return { componentImports, narrationImports, entries };
}

function extractStepNumbers(source: string) {
  const steps = new Set<number>();

  for (const match of source.matchAll(/\bstep\s*={2,3}\s*(\d+)/g)) {
    steps.add(Number.parseInt(match[1]!, 10));
  }

  for (const match of source.matchAll(/(\d+)\s*={2,3}\s*step\b/g)) {
    steps.add(Number.parseInt(match[1]!, 10));
  }

  return [...steps].sort((a, b) => a - b);
}

function formatNumberList(values: number[]) {
  return values.join(", ");
}

function computeExpectedSegments(chapters: ChapterSnapshot[]) {
  const segments: Segment[] = [];
  for (const chapter of chapters) {
    chapter.narrations.forEach((text: string, index: number) => {
      if (text.trim() === "") return;
      segments.push({
        chapter: chapter.id,
        step: index + 1,
        text,
        audio: `${chapter.id}/${index + 1}.mp3`,
      });
    });
  }
  return segments;
}

function compareSegments(expected: Segment[], actual: Segment[]) {
  if (expected.length !== actual.length) return false;
  return expected.every((segment, index) => {
    const current = actual[index];
    return (
      current?.chapter === segment.chapter &&
      current?.step === segment.step &&
      current?.text === segment.text &&
      current?.audio === segment.audio
    );
  });
}

async function readAudioStepNumbers(audioDir: string) {
  if (!(await exists(audioDir))) return [];

  const entries = await readdir(audioDir, { withFileTypes: true });
  const steps: number[] = [];
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const match = entry.name.match(/^(\d+)\.mp3$/);
    if (!match) continue;
    steps.push(Number.parseInt(match[1]!, 10));
  }
  return steps.sort((a, b) => a - b);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const registrySource = await readFile(REGISTRY_PATH, "utf8");
  const registryDir = path.dirname(REGISTRY_PATH);
  const registry = parseRegistrySource(registrySource);

  const errors: string[] = [];
  const warnings: string[] = [];
  const summaries: string[] = [];

  const seenIds = new Set<string>();
  let totalSteps = 0;
  const chapters: ChapterSnapshot[] = [];

  for (let index = 0; index < registry.entries.length; index++) {
    const entry = registry.entries[index]!;

    if (seenIds.has(entry.id)) {
      errors.push(`Duplicate chapter id "${entry.id}".`);
      continue;
    }
    seenIds.add(entry.id);

    const componentSpecifier = registry.componentImports.get(entry.componentVar);
    const narrationSpecifier = registry.narrationImports.get(entry.narrationsVar);

    if (!componentSpecifier) {
      errors.push(`Chapter "${entry.id}" is missing component import "${entry.componentVar}".`);
      continue;
    }
    if (!narrationSpecifier) {
      errors.push(`Chapter "${entry.id}" is missing narrations import "${entry.narrationsVar}".`);
      continue;
    }

    const componentFile = await resolveModuleFile(registryDir, componentSpecifier);
    const narrationFile = await resolveModuleFile(registryDir, narrationSpecifier);
    const narrationModule = (await import(
      pathToFileURL(narrationFile).href
    )) as { narrations?: unknown };
    const narrations = narrationModule.narrations;

    if (!Array.isArray(narrations) || narrations.some((item) => typeof item !== "string")) {
      errors.push(`Chapter "${entry.id}" must export narrations: string[] from ${narrationFile}.`);
      continue;
    }

    const chapter: ChapterSnapshot = {
      id: entry.id,
      title: entry.title,
      narrations,
    };
    chapters.push(chapter);

    if (chapter.title.trim() === "") {
      errors.push(`Chapter "${chapter.id}" has an empty title.`);
    }

    if (chapter.narrations.length === 0) {
      errors.push(`Chapter "${chapter.id}" must export a non-empty narrations array.`);
      continue;
    }

    totalSteps += chapter.narrations.length;
    const folderName = path.basename(path.dirname(componentFile));

    if (!folderName.endsWith(`-${chapter.id}`)) {
      warnings.push(
        `Chapter "${chapter.id}" lives in folder "${folderName}". Expected suffix "-${chapter.id}" for consistency.`,
      );
    }

    if (path.dirname(componentFile) !== path.dirname(narrationFile)) {
      errors.push(
        `Chapter "${chapter.id}" component and narrations are not in the same folder:\n` +
          `  ${componentFile}\n  ${narrationFile}`,
      );
      continue;
    }

    const componentSource = await readFile(componentFile, "utf8");
    const stepNumbers = extractStepNumbers(componentSource);

    if (stepNumbers.length === 0) {
      errors.push(`Chapter "${chapter.id}" has no detectable "step === N" checks in ${componentFile}.`);
      continue;
    }

    const expectedSteps = Array.from(
      { length: chapter.narrations.length },
      (_, step) => step,
    );
    const missingInComponent = expectedSteps.filter(
      (step) => !stepNumbers.includes(step),
    );
    const extraInComponent = stepNumbers.filter(
      (step) => !expectedSteps.includes(step),
    );

    if (missingInComponent.length > 0) {
      errors.push(
        `Chapter "${chapter.id}" is missing render branches for step(s): ${formatNumberList(missingInComponent)}.`,
      );
    }

    if (extraInComponent.length > 0) {
      errors.push(
        `Chapter "${chapter.id}" references step(s) beyond narrations length: ${formatNumberList(extraInComponent)}.`,
      );
    }

    const expectedAudioSteps = chapter.narrations
      .map((text: string, step: number) => (text.trim() === "" ? null : step + 1))
      .filter((step): step is number => step !== null);
    const audioDir = path.join(AUDIO_ROOT, chapter.id);
    const actualAudioSteps = await readAudioStepNumbers(audioDir);
    const missingAudio = expectedAudioSteps.filter(
      (step) => !actualAudioSteps.includes(step),
    );
    const extraAudio = actualAudioSteps.filter(
      (step) => !expectedAudioSteps.includes(step),
    );

    if (options.requireAudio && missingAudio.length > 0) {
      errors.push(
        `Chapter "${chapter.id}" is missing audio file(s): ${formatNumberList(missingAudio)}.`,
      );
    } else if (missingAudio.length > 0 && actualAudioSteps.length > 0) {
      warnings.push(
        `Chapter "${chapter.id}" audio is incomplete: missing ${formatNumberList(missingAudio)}.`,
      );
    }

    if (options.requireAudio && expectedAudioSteps.length > 0 && actualAudioSteps.length === 0) {
      errors.push(`Chapter "${chapter.id}" has no generated audio files under ${audioDir}.`);
    }

    if (extraAudio.length > 0) {
      warnings.push(
        `Chapter "${chapter.id}" has extra audio file(s): ${formatNumberList(extraAudio)}.`,
      );
    }

    summaries.push(
      `${chapter.id.padEnd(14)} steps=${String(chapter.narrations.length).padStart(2, " ")} ` +
        `component=${path.basename(componentFile)} audio=${actualAudioSteps.length}/${expectedAudioSteps.length}`,
    );
  }

  if (await exists(AUDIO_SEGMENTS_PATH)) {
    const expectedSegments = computeExpectedSegments(chapters);
    const actualSegments = JSON.parse(
      await readFile(AUDIO_SEGMENTS_PATH, "utf8"),
    ) as Segment[];
    if (!compareSegments(expectedSegments, actualSegments)) {
      errors.push(
        `audio-segments.json is stale or mismatched. Run "npm run extract-narrations".`,
      );
    }
  } else {
    warnings.push(`audio-segments.json does not exist yet. Run "npm run extract-narrations" before TTS.`);
  }

  console.log(`Validated ${chapters.length} chapter(s), ${totalSteps} step(s).`);
  for (const summary of summaries) {
    console.log(`  ${summary}`);
  }

  if (warnings.length > 0) {
    console.log();
    console.log(`Warnings (${warnings.length}):`);
    for (const warning of warnings) {
      console.log(`  - ${warning}`);
    }
  }

  if (errors.length > 0) {
    console.log();
    console.log(`Errors (${errors.length}):`);
    for (const error of errors) {
      console.log(`  - ${error}`);
    }
    process.exit(1);
  }

  console.log();
  console.log("Chapter validation passed.");
}

main().catch((error) => {
  console.error(`ERROR: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
