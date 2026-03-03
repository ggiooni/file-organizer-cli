import { mkdtemp, writeFile, readdir, rm } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';
import { organizeFiles, undoLastOperation } from '../src/organizer.js';

let tempDir;

beforeEach(async () => {
  tempDir = await mkdtemp(join(tmpdir(), 'organizer-test-'));
  await writeFile(join(tempDir, 'photo.jpg'), 'fake image');
  await writeFile(join(tempDir, 'readme.txt'), 'fake doc');
  await writeFile(join(tempDir, 'app.js'), 'console.log("hi")');
});

afterEach(async () => {
  await rm(tempDir, { recursive: true, force: true });
});

describe('organizeFiles', () => {
  it('should organize files by type', async () => {
    await organizeFiles(tempDir, 'type', false);

    const dirs = await readdir(tempDir);
    expect(dirs).toContain('Images');
    expect(dirs).toContain('Documents');
    expect(dirs).toContain('Code');
  });

  it('should not move files in dry-run mode', async () => {
    await organizeFiles(tempDir, 'type', true);

    const files = await readdir(tempDir);
    expect(files).toContain('photo.jpg');
    expect(files).toContain('readme.txt');
    expect(files).toContain('app.js');
  });

  it('should throw for non-existent directory', async () => {
    await expect(
      organizeFiles('/fake/path/that/does/not/exist', 'type', false)
    ).rejects.toThrow('does not exist');
  });

  it('should throw for unknown strategy', async () => {
    await expect(
      organizeFiles(tempDir, 'color', false)
    ).rejects.toThrow('Unknown strategy');
  });
});

describe('undoLastOperation', () => {
  it('should restore files to original location', async () => {
    await organizeFiles(tempDir, 'type', false);
    await undoLastOperation(tempDir);

    const files = await readdir(tempDir);
    expect(files).toContain('photo.jpg');
    expect(files).toContain('readme.txt');
    expect(files).toContain('app.js');
  });
});
