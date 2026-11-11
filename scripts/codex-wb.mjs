// Codex adapter for the upstream Workbuddy CLI. Explicit user settings win.
import { existsSync, readdirSync } from 'node:fs'
import { dirname, join, delimiter } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
const here = dirname(fileURLToPath(import.meta.url))
const root = dirname(here)
const env = { ...process.env }
const bin = join(root, 'ffmpeg-py', 'imageio_ffmpeg', 'binaries')
if (!env.WORKBUDDY_FFMPEG_PATH && !env.DRAWAI_FFMPEG_PATH && existsSync(bin)) {
  const name = readdirSync(bin).find(x => /^ffmpeg.*\.exe$/i.test(x))
  if (name) env.WORKBUDDY_FFMPEG_PATH = join(bin, name)
}
const probe = join(root, 'ffmpeg', 'node_modules', '@ffprobe-installer', 'win32-x64')
if (existsSync(probe)) env.PATH = probe + delimiter + (env.PATH || '')
if (!env.WORKBUDDY_CHROME_PATH && !env.DRAWAI_CHROME_PATH) {
  const browser = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  if (existsSync(browser)) env.WORKBUDDY_CHROME_PATH = browser
}
const p = spawnSync(process.execPath, [join(here, 'wb.mjs'), ...process.argv.slice(2)], { stdio: 'inherit', env })
if (p.error) { console.error(p.error.message); process.exit(1) }
process.exit(p.status ?? 1)
