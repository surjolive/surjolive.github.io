import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dataDir = path.join(root, 'public', 'data')
const required = ['videos.json','streams.json','channels.json','creators.json','games.json','categories.json']
let failed = false
for (const file of required) {
  const filePath = path.join(dataDir, file)
  if (!fs.existsSync(filePath)) { console.error(`Missing ${file}`); failed = true; continue }
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    if (!Array.isArray(data)) throw new Error('must contain an array')
    if (file.endsWith('json') && data.length === 0) console.warn(`Warning: ${file} is empty`)
  } catch (error) { console.error(`${file}: ${error.message}`); failed = true }
}
if (failed) process.exit(1)
console.log(`Validated ${required.length} catalog JSON files`)
