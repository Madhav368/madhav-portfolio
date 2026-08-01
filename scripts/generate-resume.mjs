/**
 * Generates `public/Madhav_Aggarwal_Resume.pdf` from src/data/portfolio.js.
 *
 * Written against the PDF spec directly (no dependencies) so the résumé the
 * site hands out can never drift from the content the site displays. Run it
 * after editing the data file:
 *
 *   npm run resume
 *
 * Swap in a designed PDF at the same path any time — nothing else references
 * this script at build time.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  achievements,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from '../src/data/portfolio.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(HERE, '../public/Madhav_Aggarwal_Resume.pdf')

/* ------------------------------------------------------------------ */
/* Font metrics (Helvetica, 1000-unit em) for accurate wrapping        */
/* ------------------------------------------------------------------ */
const WIDTHS = {
  regular: [
    278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556,
    556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667,
    611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667,
    667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500,
    222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
  ],
  bold: [
    278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556,
    556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667,
    611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667,
    667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556,
    278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584,
  ],
}

/** Unicode punctuation used in the data → WinAnsi code points. */
const WIN_ANSI = {
  '—': 0x97,
  '–': 0x96,
  '’': 0x92,
  '‘': 0x91,
  '“': 0x93,
  '”': 0x94,
  '·': 0xb7,
  '•': 0x95,
  '…': 0x85,
  é: 0xe9,
  '→': 0x3e,
}

/** `https://example.com/path/` → `example.com/path` for compact print links. */
const shortUrl = (url) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')

function encode(text) {
  let out = ''
  for (const char of text) {
    const mapped = WIN_ANSI[char]
    if (mapped !== undefined) {
      out += String.fromCharCode(mapped)
      continue
    }
    const code = char.codePointAt(0)
    out += code < 256 ? char : '?'
  }
  return out.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

function textWidth(text, size, weight = 'regular') {
  const table = WIDTHS[weight]
  let total = 0
  for (const char of text) {
    const code = char.charCodeAt(0)
    total += table[code - 32] ?? 556
  }
  return (total * size) / 1000
}

/** Greedy word wrap against the real glyph widths. */
function wrap(text, size, weight, maxWidth) {
  const words = text.split(/\s+/)
  const lines = []
  let line = ''

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (textWidth(candidate, size, weight) <= maxWidth || !line) {
      line = candidate
    } else {
      lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  return lines
}

/* ------------------------------------------------------------------ */
/* Page model                                                          */
/* ------------------------------------------------------------------ */
const PAGE_W = 595.28 // A4
const PAGE_H = 841.89
const MARGIN = 44
const CONTENT_W = PAGE_W - MARGIN * 2

const INK = '0.10 0.11 0.14'
const MUTED = '0.35 0.37 0.42'
const ACCENT = '0.31 0.33 0.86'

const ops = []
let y = PAGE_H - MARGIN

const moveDown = (amount) => {
  y -= amount
}

function drawText(text, { x = MARGIN, size = 9.5, weight = 'regular', color = INK } = {}) {
  const font = weight === 'bold' ? '/F2' : '/F1'
  ops.push(`BT ${color} rg ${font} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${encode(text)}) Tj ET`)
}

function drawRightText(text, { size = 9, weight = 'regular', color = MUTED } = {}) {
  const x = PAGE_W - MARGIN - textWidth(text, size, weight)
  drawText(text, { x, size, weight, color })
}

function drawRule(color = '0.85 0.86 0.89', thickness = 0.7) {
  ops.push(`${color} RG ${thickness} w ${MARGIN} ${y.toFixed(2)} m ${PAGE_W - MARGIN} ${y.toFixed(2)} l S`)
}

function sectionTitle(title) {
  moveDown(20)
  drawText(title.toUpperCase(), { size: 9.5, weight: 'bold', color: ACCENT })
  moveDown(5)
  drawRule()
  moveDown(12)
}

function paragraph(text, { size = 9, indent = 0, color = MUTED, leading = 11.5 } = {}) {
  const lines = wrap(text, size, 'regular', CONTENT_W - indent)
  for (const line of lines) {
    drawText(line, { x: MARGIN + indent, size, color })
    moveDown(leading)
  }
}

function bullet(text) {
  drawText('\u2022', { x: MARGIN + 4, size: 9, color: ACCENT })
  paragraph(text, { indent: 14 })
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

// Header
drawText(profile.name, { size: 21, weight: 'bold' })
moveDown(15)
drawText(profile.role, { size: 9.5, color: MUTED })
moveDown(13)

// Two short lines beat one that runs off the page edge.
drawText([profile.email, profile.location].join('  ·  '), { size: 8.4, color: MUTED })
moveDown(11)
drawText([profile.github, profile.linkedin, profile.leetcode].map(shortUrl).join('  ·  '), {
  size: 8.4,
  color: MUTED,
})
moveDown(9)
drawRule('0.31 0.33 0.86', 1.1)

// Summary
sectionTitle('Summary')
paragraph(
  `${profile.tagline} Focused on the MERN stack and Generative AI, with 1200+ LeetCode problems solved and two production applications shipped end to end.`,
)

// Education
sectionTitle('Education')
drawText(education.school, { size: 10, weight: 'bold' })
drawRightText(education.period)
moveDown(12)
paragraph(`${education.degree} — ${education.score}`)

// Skills
sectionTitle('Technical Skills')
for (const group of skillGroups) {
  const label = `${group.title}: `
  drawText(label, { size: 9, weight: 'bold', color: INK })
  const labelWidth = textWidth(label, 9, 'bold')
  const names = group.skills.map((skill) => skill.name).join(', ')
  const lines = wrap(names, 9, 'regular', CONTENT_W - labelWidth)
  drawText(lines[0], { x: MARGIN + labelWidth, size: 9, color: MUTED })
  moveDown(11.5)
  for (const line of lines.slice(1)) {
    drawText(line, { x: MARGIN + labelWidth, size: 9, color: MUTED })
    moveDown(11.5)
  }
}

// Projects
sectionTitle('Projects')
for (const project of projects) {
  drawText(`${project.name} — ${project.subtitle}`, { size: 10, weight: 'bold' })
  drawRightText(project.year)
  moveDown(11.5)
  drawText(project.tech.join(' · '), { size: 8.2, color: ACCENT })
  moveDown(11.5)
  for (const feature of project.features.slice(0, 4)) bullet(feature)
  paragraph(`Live: ${shortUrl(project.live)}  ·  Code: ${shortUrl(project.repo)}`, { size: 8.2 })
  moveDown(4)
}

// Experience
sectionTitle('Experience')
for (const item of experience) {
  drawText(item.role, { size: 10, weight: 'bold' })
  drawRightText(item.period)
  moveDown(11.5)
  drawText(item.org, { size: 9, color: ACCENT })
  moveDown(11.5)
  for (const point of item.points) bullet(point)
  moveDown(4)
}

// Achievements
sectionTitle('Achievements')
// One line each — the detail lives on the site, the résumé stays to one page.
for (const item of achievements) {
  bullet(`${item.metric} — ${item.title}`)
}

/* ------------------------------------------------------------------ */
/* Serialise                                                           */
/* ------------------------------------------------------------------ */
const content = ops.join('\n')

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,
  `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  `<< /Title (${encode(`${profile.name} — Resume`)}) /Author (${encode(profile.name)}) /Subject (Software Engineer Resume) /Creator (portfolio/scripts/generate-resume.mjs) >>`,
]

let pdf = '%PDF-1.4\n'
const offsets = [0]
objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, 'latin1'))
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`
})

const xrefOffset = Buffer.byteLength(pdf, 'latin1')
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
for (let i = 1; i <= objects.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info ${objects.length} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`

mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, Buffer.from(pdf, 'latin1'))

const overflow = y < MARGIN
console.log(`✓ ${OUT}`)
console.log(`  ${(Buffer.byteLength(pdf, 'latin1') / 1024).toFixed(1)} kB · content ends at y=${y.toFixed(0)}`)
if (overflow) {
  console.warn('  ⚠ Content overflows one A4 page — trim bullets in src/data/portfolio.js.')
}
