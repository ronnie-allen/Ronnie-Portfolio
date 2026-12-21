import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const mode = process.argv[2] ?? 'validate';
const tempDir = mkdtempSync(join(tmpdir(), 'work-index-checks-'));

try {
  if (mode === 'test') {
    const outfile = join(tempDir, 'validate.test.mjs');
    await build({
      entryPoints: ['src/content/validate.test.ts'],
      bundle: true,
      platform: 'node',
      format: 'esm',
      outfile,
    });
    execFileSync(process.execPath, ['--test', outfile], { stdio: 'inherit' });
  } else {
    const outfile = join(tempDir, 'validate.mjs');
    await build({
      entryPoints: ['src/content/validate.ts'],
      bundle: true,
      platform: 'node',
      format: 'esm',
      outfile,
    });
    const mod = await import(`file://${outfile.replace(/\\/g, '/')}`);
    const errors = mod.validateAllContent();
    if (errors.length > 0) {
      console.error('Content validation failed:\n' + errors.map((e) => `- ${e}`).join('\n'));
      process.exit(1);
    }
    console.log('Content validation passed.');
  }
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
