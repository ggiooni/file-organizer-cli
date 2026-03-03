import { stat } from 'fs/promises';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export async function byDate(filePath) {
  const stats = await stat(filePath);
  const date = stats.birthtime;
  const year = date.getFullYear();
  const month = MONTHS[date.getMonth()];

  return `${year}/${month}`;
}
