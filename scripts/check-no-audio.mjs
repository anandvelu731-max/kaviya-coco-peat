// Fails the build if any audio/video/sound API sneaks into source or public assets.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'

const SRC_DIRS = ['app', 'components', 'lib']
const SRC_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.html'])
const MEDIA_EXT = new Set(['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.flac', '.mp4', '.webm', '.mov', '.mkv'])
const PATTERNS = [/<audio\b/i, /<video\b/i, /<source\b/i, /\bnew\s+Audio\s*\(/, /\bAudioContext\b/, /\bHTMLAudioElement\b/, /\bHTMLMediaElement\b/, /use-sound|howler|tone\.js/i]

const problems = []
function walk(dir, visit) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.next') continue
    const full = join(dir, name)
    statSync(full).isDirectory() ? walk(full, visit) : visit(full)
  }
}
for (const d of SRC_DIRS) {
  walk(d, (f) => {
    if (!SRC_EXT.has(extname(f))) return
    const text = readFileSync(f, 'utf8')
    for (const re of PATTERNS) if (re.test(text)) problems.push(`${f}: matches ${re}`)
  })
}
walk('public', (f) => {
  if (MEDIA_EXT.has(extname(f).toLowerCase())) problems.push(`${f}: audio/video file in public/`)
})

if (problems.length) {
  console.error('ZERO-AUDIO check failed:\n' + problems.join('\n'))
  process.exit(1)
}
console.log('Zero-audio check passed: no audio/video elements, APIs or media files.')
