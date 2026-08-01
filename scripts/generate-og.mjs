/**
 * Renders the social share card (`public/og-image.png`) and the iOS home-screen
 * icon (`public/apple-touch-icon.png`) from inline SVG.
 *
 *   npm run og
 *
 * `sharp` is a devDependency only — the generated PNGs are committed, so
 * production builds and Vercel never touch this script.
 */
import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

import { profile } from '../src/data/portfolio.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const PUBLIC = resolve(HERE, '../public')

const W = 1200
const H = 630

const shared = `
  <defs>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="50%" stop-color="#6366f1" />
      <stop offset="100%" stop-color="#a855f7" />
    </linearGradient>
    <radialGradient id="glowA" cx="0.15" cy="0.1" r="0.6">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.42" />
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowB" cx="0.9" cy="0.85" r="0.65">
      <stop offset="0%" stop-color="#a855f7" stop-opacity="0.38" />
      <stop offset="100%" stop-color="#a855f7" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowC" cx="0.55" cy="0.15" r="0.5">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1" />
    </pattern>
  </defs>
`

const FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif"

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${shared}
  <rect width="${W}" height="${H}" fill="#05060a" />
  <rect width="${W}" height="${H}" fill="url(#grid)" />
  <rect width="${W}" height="${H}" fill="url(#glowA)" />
  <rect width="${W}" height="${H}" fill="url(#glowB)" />
  <rect width="${W}" height="${H}" fill="url(#glowC)" />

  <!-- Availability pill -->
  <rect x="80" y="94" width="330" height="42" rx="21" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.12" />
  <circle cx="106" cy="115" r="5" fill="#2dd4bf" />
  <text x="124" y="121" font-family="${FONT}" font-size="17" fill="#a2aabd">
    Open to SDE Internships — Summer 2026
  </text>

  <!-- Name -->
  <text x="80" y="248" font-family="${FONT}" font-size="82" font-weight="700" fill="#e8eaf2" letter-spacing="-2">
    ${profile.name}
  </text>

  <!-- Role -->
  <text x="80" y="308" font-family="${FONT}" font-size="34" font-weight="600" fill="url(#accent)">
    Software Engineer · Full Stack Developer · Problem Solver
  </text>

  <!-- Tagline -->
  <text x="80" y="370" font-family="${FONT}" font-size="24" fill="#a2aabd">
    B.Tech @ NSUT Delhi — building scalable MERN and GenAI applications.
  </text>

  <!-- Stat strip -->
  <g font-family="${FONT}">
    ${[
      ['1200+', 'LeetCode solved'],
      ['8.15', 'CGPA'],
      ['99.46%', 'JEE Main'],
      ['2', 'Shipped apps'],
    ]
      .map(([value, label], index) => {
        const x = 80 + index * 262
        return `
    <rect x="${x}" y="424" width="238" height="96" rx="18" fill="#ffffff" fill-opacity="0.04" stroke="#ffffff" stroke-opacity="0.1" />
    <text x="${x + 24}" y="470" font-size="34" font-weight="700" fill="#e8eaf2">${value}</text>
    <text x="${x + 24}" y="498" font-size="17" fill="#6b7488">${label}</text>`
      })
      .join('')}
  </g>

  <!-- Footer handle -->
  <text x="80" y="580" font-family="${FONT}" font-size="19" fill="#6b7488">
    ${profile.siteUrl.replace('https://', '')}  ·  github.com/${profile.githubUser}
  </text>

  <rect x="0" y="0" width="${W}" height="6" fill="url(#accent)" />
</svg>
`

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  ${shared}
  <rect width="180" height="180" rx="40" fill="#05060a" />
  <rect width="180" height="180" rx="40" fill="url(#glowC)" />
  <text x="90" y="118" text-anchor="middle" font-family="${FONT}" font-size="84" font-weight="700" fill="url(#accent)">MA</text>
</svg>
`

async function render(svg, file, width) {
  const buffer = await sharp(Buffer.from(svg), { density: 144 })
    .resize({ width })
    .png({ compressionLevel: 9 })
    .toBuffer()
  writeFileSync(resolve(PUBLIC, file), buffer)
  console.log(`✓ public/${file} — ${(buffer.length / 1024).toFixed(1)} kB`)
}

await render(ogSvg, 'og-image.png', W)
await render(iconSvg, 'apple-touch-icon.png', 180)
