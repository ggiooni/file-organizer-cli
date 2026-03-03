import { mkdtemp, writeFile, rm } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';
import { byDate } from '../src/strategies/byDate.js';

let tempDir;
let testFile;

beforeEach(async () => {
  tempDir = await mkdtemp(join(tmpdir(), 'bydate-test-'));
  testFile = join(tempDir, 'test.txt');
  await writeFile(testFile, 'content');
});

afterEach(async () => {
  await rm(tempDir, { recursive: true, force: true });
});

describe('byDate strategy', () => {
  it('should return year/month format', async () => {
    const result = await byDate(testFile);
    expect(result).toMatch(/^\d{4}\/(January|February|March|April|May|June|July|August|September|October|November|December)$/);
  });

  it('should use the current year for new files', async () => {
    const result = await byDate(testFile);
    const currentYear = new Date().getFullYear();
    expect(result).toContain(String(currentYear));
  });
});
