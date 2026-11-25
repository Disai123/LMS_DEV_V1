import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const path = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'fde', 'data', 'stages.json')
const data = JSON.parse(readFileSync(path, 'utf8'))

for (const stage of data.stages) {
  for (const list of ['reads', 'practise']) {
    for (const item of stage[list] || []) {
      delete item.minutes
    }
  }
}

writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`)
console.log('Removed minutes from all reads and practise items')