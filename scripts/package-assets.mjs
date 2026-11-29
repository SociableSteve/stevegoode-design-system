import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('artifacts', { recursive: true });
copyFileSync('src/styles.css', 'dist/styles.css');
