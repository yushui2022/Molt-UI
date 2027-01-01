#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const srcRegistry = path.join(repoRoot, 'src', 'registry', 'molt');
const srcAssets = path.join(repoRoot, 'public', 'assets');

const args = process.argv.slice(2);
const cmd = args[0] || 'help';

if (cmd === 'help' || cmd === '--help' || cmd === '-h') {
  console.log(`
🍼💿 Molt-UI CLI — 178 Multi-Universe Components (Shed the AI Slop)

Usage:
  npx github:yushui2022/Molt-UI add [targetDir]    Copy all Molt-UI components & sticker assets into your React project
  npx skills add yushui2022/Molt-UI                Install Naiwa & Y2K Design Skills for Claude Code / Codex / Cursor
`);
  process.exit(0);
}

if (cmd === 'add' || cmd === 'init') {
  const destDir = path.resolve(process.cwd(), args[1] || 'src/components/molt');
  fs.mkdirSync(destDir, { recursive: true });

  for (const file of fs.readdirSync(srcRegistry)) {
    const content = fs
      .readFileSync(path.join(srcRegistry, file), 'utf8')
      .replace(/from '@\/lib\/utils'/g, "from './utils'");
    fs.writeFileSync(path.join(destDir, file), content, 'utf8');
  }

  // Write local self-contained cn() utility so target project works immediately
  fs.writeFileSync(
    path.join(destDir, 'utils.ts'),
    `import { clsx, type ClassValue } from 'clsx';\nimport { twMerge } from 'tailwind-merge';\nexport function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }\n`,
    'utf8'
  );

  // Copy mascot & Y2K sticker assets into public/assets if public/ exists
  const destAssets = path.resolve(process.cwd(), 'public', 'assets');
  fs.mkdirSync(destAssets, { recursive: true });
  if (fs.existsSync(srcAssets)) {
    for (const asset of fs.readdirSync(srcAssets)) {
      if (asset.endsWith('.png') || asset.endsWith('.jpg')) {
        fs.copyFileSync(path.join(srcAssets, asset), path.join(destAssets, asset));
      }
    }
  }

  console.log(`✅ Molt-UI components installed to: ${destDir}`);
  console.log(`✅ Mascot & Y2K assets copied to:   ${destAssets}`);
  console.log(`👉 Wrap your app with <MoltProvider defaultSkin="naiwa"> or <MoltProvider defaultSkin="y2k">!`);
  process.exit(0);
}

console.error(`Unknown command: ${cmd}. Run with --help for usage.`);
process.exit(1);
