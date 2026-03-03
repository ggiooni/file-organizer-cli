# File Organizer CLI

[![CI](https://github.com/ggiooni/file-organizer-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/ggiooni/file-organizer-cli/actions/workflows/ci.yml)

A CLI tool that organizes files in a directory by type, date, or size. Supports dry-run previews and undo operations.

## Features

- Three organization strategies: by file type, by date, or by size
- Dry-run mode to preview changes before applying
- Undo feature to restore files to their original location
- Color-coded terminal output

## Installation

```bash
npm install -g file-organizer-cli
```

## Usage

```bash
# Organize by file type (default)
organize ./Downloads

# Organize by creation date
organize ./Downloads --by date

# Organize by file size
organize ./Downloads --by size

# Preview changes without moving files
organize ./Downloads --dry-run

# Undo the last operation
organize ./Downloads --undo
```

### Example Output

```
  Moved: photo.jpg -> Images/
  Moved: report.pdf -> Documents/
  Moved: song.mp3 -> Audio/
  Moved: app.js -> Code/
  Moved: movie.mp4 -> Videos/

  Organized 5 file(s) by type.
```

## Strategies

### By Type
Organizes files into folders based on their extension:

| Folder | Extensions |
|--------|-----------|
| Images | .jpg, .png, .gif, .svg, .webp... |
| Documents | .pdf, .doc, .txt, .xlsx, .csv... |
| Videos | .mp4, .avi, .mkv, .mov... |
| Audio | .mp3, .wav, .flac, .aac... |
| Archives | .zip, .rar, .7z, .tar... |
| Code | .js, .py, .html, .css, .json... |
| Other | Everything else |

### By Date
Organizes files into `Year/Month` folders based on creation date.

### By Size
| Folder | Size Range |
|--------|-----------|
| Small | < 100 KB |
| Medium | 100 KB - 10 MB |
| Large | > 10 MB |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/new-strategy`)
3. Commit your changes (`git commit -m 'Add new strategy'`)
4. Push to the branch (`git push origin feature/new-strategy`)
5. Open a Pull Request

## License

[MIT](LICENSE)

## Author

**Nicolas Boggioni Troncoso** - [GitHub](https://github.com/ggiooni)
