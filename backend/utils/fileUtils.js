import fs from 'fs';
import path from 'path';
import { storagePath } from '../middleware/multer.js';

/**
 * Delete a file in the storage directory if it exists.
 * Silently ignores ENOENT (file not found), logs other errors.
 * @param {string|undefined} filename
 * @returns {Promise<void>}
 */
export async function deleteFile(filename) {
  if (!filename) return;
  const filePath = path.join(storagePath, filename);
  try {
    await fs.promises.unlink(filePath);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return;
    }
    console.error(`Failed to delete file "${filePath}":`, err);
  }
}
