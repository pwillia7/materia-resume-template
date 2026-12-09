// Makes the portrait and every app icon from one photo.
//
//   npm run portrait -- path/to/photo.jpg   crop the photo (face-aware) into all the sizes below
//   npm run portrait                        draw the placeholder silhouette instead
//
// Writes public/img/portrait.jpg (384²), app/icon.png (512²), app/apple-icon.png (180²),
// and app/favicon.ico (16, 32, 48). Uses sharp, which Next.js already installs.
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const input = process.argv[2]

const placeholder = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a55c4"/><stop offset="1" stop-color="#0b1450"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <circle cx="256" cy="200" r="96" fill="#cfd8ff"/>
  <path d="M64 512c0-112 86-188 192-188s192 76 192 188z" fill="#cfd8ff"/>
</svg>`)

// A square master, cropped around the most interesting region (usually the face).
const master = await sharp(input ?? placeholder)
  .rotate()
  .resize(1024, 1024, { fit: 'cover', position: sharp.strategy.attention })
  .toBuffer()

const square = (size) => sharp(master).resize(size, size)

await mkdir(join(root, 'public/img'), { recursive: true })
await square(384).jpeg({ quality: 86, mozjpeg: true }).toFile(join(root, 'public/img/portrait.jpg'))
await square(512).png().toFile(join(root, 'app/icon.png'))
await square(180).png().toFile(join(root, 'app/apple-icon.png'))

// ICO with PNG-encoded entries, which every current browser reads.
const sizes = [16, 32, 48]
const pngs = await Promise.all(sizes.map((s) => square(s).png().toBuffer()))
const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((size, i) => {
  const entry = 6 + 16 * i
  header.writeUInt8(size, entry)
  header.writeUInt8(size, entry + 1)
  header.writeUInt8(0, entry + 2)
  header.writeUInt8(0, entry + 3)
  header.writeUInt16LE(1, entry + 4)
  header.writeUInt16LE(32, entry + 6)
  header.writeUInt32LE(pngs[i].length, entry + 8)
  header.writeUInt32LE(offset, entry + 12)
  offset += pngs[i].length
})
await writeFile(join(root, 'app/favicon.ico'), Buffer.concat([header, ...pngs]))

console.log(`Portrait and icons written from ${input ?? 'the placeholder silhouette'}.`)
