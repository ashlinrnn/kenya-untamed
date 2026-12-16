
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const imageFolder = './src/images'

const files = fs.readdirSync(imageFolder)

for (const file of files) {
  if (!/\.(jpg|jpeg)$/i.test(file)) continue

  const filePath = path.join(imageFolder, file)
  const tempPath = `${filePath}.tmp`

  await sharp(filePath)
    .rotate()
    .resize({
      width: 1600,
      height: 1200,
      fit: 'inside',
      withoutEnlargement: true
    })
    .jpeg({
      quality: 80,
      mozjpeg: true
    })
    .toFile(tempPath)

  fs.renameSync(tempPath, filePath)

  console.log(`Optimised: ${file}`)
}

console.log('Image optimisation complete!')
