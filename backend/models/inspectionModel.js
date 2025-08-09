import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = path.join(__dirname, '../data/inspections.json');

export function readInspections() {
    const data = fs.readFileSync(filePath, 'utf8');
    return data ? JSON.parse(data) : [];
}

export function writeInspections(data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
