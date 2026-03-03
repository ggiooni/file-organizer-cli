import { extname } from 'path';

const TYPE_MAP = {
  Images: ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp', '.bmp', '.ico'],
  Documents: ['.pdf', '.doc', '.docx', '.txt', '.xlsx', '.pptx', '.csv', '.md'],
  Videos: ['.mp4', '.avi', '.mkv', '.mov', '.wmv', '.flv', '.webm'],
  Audio: ['.mp3', '.wav', '.flac', '.aac', '.ogg', '.wma'],
  Archives: ['.zip', '.rar', '.7z', '.tar', '.gz', '.bz2'],
  Code: ['.js', '.ts', '.py', '.java', '.c', '.cpp', '.html', '.css', '.json', '.xml'],
};

export function getStrategy(filePath, fileName) {
  const ext = extname(fileName).toLowerCase();

  for (const [folder, extensions] of Object.entries(TYPE_MAP)) {
    if (extensions.includes(ext)) {
      return folder;
    }
  }

  return 'Other';
}
