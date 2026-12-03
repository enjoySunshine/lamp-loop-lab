import GIFEncoder from '../src/index.js'

const palette = [
  [12, 16, 28],
  [236, 236, 228],
  [24, 140, 96],
  [210, 96, 48],
]

function board(width, height, seed) {
  const pixels = new Uint8Array(width * height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) pixels[y * width + x] = (x + y * seed) & 3
  }
  return pixels
}

function encode(pixels, width, height, interlace) {
  const encoder = GIFEncoder()
  encoder.writeFrame(pixels, width, height, {palette, delay: 10, repeat: 0, interlace})
  encoder.finish()
  return Buffer.from(encoder.bytes()).toString('hex')
}

const square = board(8, 8, 1)
const strip = board(5, 7, 3)
const plainSquare = encode(square, 8, 8, false)
const plainStrip = encode(strip, 5, 7, false)
const laceSquare = encode(square, 8, 8, true)
const laceStrip = encode(strip, 5, 7, true)
console.log('plain8', plainSquare)
console.log('plain5', plainStrip)
if (laceSquare === plainSquare || laceStrip === plainStrip) {
  console.log('interlace missing')
} else {
  console.log('lace8', laceSquare)
  console.log('lace5', laceStrip)
}
