import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const source = path.join(dist, 'index.html')
const target = path.join(dist, '404.html')
if (!fs.existsSync(source)) throw new Error('dist/index.html was not generated')
fs.copyFileSync(source, target)
console.log('Generated dist/404.html for GitHub Pages route fallback')
