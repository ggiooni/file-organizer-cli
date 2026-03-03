import { stat } from 'fs/promises';

const KB = 1024;
const MB = KB * 1024;

export async function bySize(filePath) {
  const stats = await stat(filePath);
  const size = stats.size;

  if (size < 100 * KB) return 'Small';
  if (size < 10 * MB) return 'Medium';
  return 'Large';
}
