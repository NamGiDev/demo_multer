import * as fs from 'fs';
import * as path from 'path';

export function deleteFile(filePath: string) {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  } catch (error) {
    console.error('Error al eliminar archivo:', error);
  }
}
