import { getStrategy } from '../src/strategies/byType.js';

describe('byType strategy', () => {
  it('should categorize image files', () => {
    expect(getStrategy('/test/photo.jpg', 'photo.jpg')).toBe('Images');
    expect(getStrategy('/test/icon.png', 'icon.png')).toBe('Images');
    expect(getStrategy('/test/logo.svg', 'logo.svg')).toBe('Images');
  });

  it('should categorize document files', () => {
    expect(getStrategy('/test/readme.txt', 'readme.txt')).toBe('Documents');
    expect(getStrategy('/test/report.pdf', 'report.pdf')).toBe('Documents');
    expect(getStrategy('/test/data.csv', 'data.csv')).toBe('Documents');
  });

  it('should categorize code files', () => {
    expect(getStrategy('/test/app.js', 'app.js')).toBe('Code');
    expect(getStrategy('/test/main.py', 'main.py')).toBe('Code');
    expect(getStrategy('/test/index.html', 'index.html')).toBe('Code');
  });

  it('should categorize video files', () => {
    expect(getStrategy('/test/movie.mp4', 'movie.mp4')).toBe('Videos');
  });

  it('should categorize audio files', () => {
    expect(getStrategy('/test/song.mp3', 'song.mp3')).toBe('Audio');
  });

  it('should return Other for unknown extensions', () => {
    expect(getStrategy('/test/file.xyz', 'file.xyz')).toBe('Other');
  });
});
