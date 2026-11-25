import { readFileSync, readdirSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'fde', 'exercises', 'labs')
const re = /\r?\n\s*duration:\s*(?:'[^']*'|"[^"]*"),/g

for (const name of readdirSync(dir)) {
  if (!name.endsWith('.js')) continue
  const path = join(dir, name)
  const before = readFileSync(path, 'utf8')
  const after = before.replace(re, '')
  if (after !== before) {
    writeFileSync(path, after)
    console.log('stripped duration from', name)
  }
}