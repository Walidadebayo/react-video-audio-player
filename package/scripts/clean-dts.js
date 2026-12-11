import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

for (const file of ['VideoPlayer.d.ts', 'AudioPlayer.d.ts']) {
  const filePath = path.join(distDir, file);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const updated = content.replace(/import\s+["'][^"']+\.css["'];?\r?\n?/g, '');
    fs.writeFileSync(filePath, updated);
  }
}
