/**
 * Generates `public/Madhav_Aggarwal_Resume.pdf` from src/data/resume.js.
 *
 * Written against the PDF spec directly (no dependencies) so the file stays a
 * single command away from the content:
 *
 *   npm run resume
 *
 * ATS notes: one column, no tables, no images, standard Times faces, real
 * selectable text and standard section headings — everything a parser needs
 * and nothing that breaks it. Links are also real PDF annotations so a human
 * can click them.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { resume } from '../src/data/resume.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(HERE, '../public/Madhav_Aggarwal_Resume.pdf')

/* ------------------------------------------------------------------ */
/* Font metrics — Adobe AFM widths for the four Times faces (1000/em)  */
/* Indexed by character code 32…126.                                   */
/* ------------------------------------------------------------------ */
const WIDTHS = {
  R: [
    250, 333, 408, 500, 500, 833, 778, 180, 333, 333, 500, 564, 250, 333, 250, 278, 500, 500, 500,
    500, 500, 500, 500, 500, 500, 500, 278, 278, 564, 564, 564, 444, 921, 722, 667, 667, 722, 611,
    556, 722, 722, 333, 389, 722, 611, 889, 722, 722, 556, 722, 667, 556, 611, 722, 722, 944, 722,
    722, 611, 333, 278, 333, 469, 500, 333, 444, 500, 444, 500, 444, 333, 500, 500, 278, 278, 500,
    278, 778, 500, 500, 500, 500, 333, 389, 278, 500, 500, 722, 500, 500, 444, 480, 200, 480, 541,
  ],
  B: [
    250, 333, 555, 500, 500, 1000, 833, 278, 333, 333, 500, 570, 250, 333, 250, 278, 500, 500, 500,
    500, 500, 500, 500, 500, 500, 500, 333, 333, 570, 570, 570, 500, 930, 722, 667, 722, 722, 667,
    611, 778, 778, 389, 500, 778, 667, 944, 722, 778, 611, 778, 722, 556, 667, 722, 722, 1000, 722,
    722, 667, 333, 278, 333, 581, 500, 333, 500, 556, 444, 556, 444, 333, 500, 556, 278, 333, 556,
    278, 833, 556, 500, 556, 556, 444, 389, 333, 556, 500, 722, 500, 500, 444, 394, 220, 394, 520,
  ],
  I: [
    250, 333, 420, 500, 500, 833, 778, 214, 333, 333, 500, 675, 250, 333, 250, 278, 500, 500, 500,
    500, 500, 500, 500, 500, 500, 500, 333, 333, 675, 675, 675, 500, 920, 611, 611, 667, 722, 611,
    611, 722, 722, 333, 444, 667, 556, 833, 667, 722, 611, 722, 611, 500, 556, 722, 611, 833, 611,
    556, 556, 389, 278, 389, 422, 500, 333, 500, 500, 444, 500, 444, 278, 500, 500, 278, 278, 444,
    278, 722, 500, 500, 500, 500, 389, 389, 278, 500, 444, 667, 444, 444, 389, 400, 275, 400, 541,
  ],
  BI: [
    250, 389, 555, 500, 500, 833, 778, 278, 333, 333, 500, 570, 250, 333, 250, 278, 500, 500, 500,
    500, 500, 500, 500, 500, 500, 500, 333, 333, 570, 570, 570, 500, 832, 667, 667, 667, 722, 667,
    667, 722, 778, 389, 500, 667, 611, 889, 722, 722, 611, 722, 667, 556, 611, 722, 667, 889, 667,
    611, 611, 333, 278, 333, 570, 500, 333, 500, 500, 444, 500, 444, 333, 500, 556, 278, 278, 500,
    278, 778, 556, 500, 500, 500, 389, 389, 278, 556, 444, 667, 500, 444, 389, 348, 220, 348, 570,
  ],
}

/** Unicode punctuation used in the data → WinAnsi code point + Times width. */
const WIN_ANSI = {
  '—': [0x97, 1000],
  '–': [0x96, 500],
  '’': [0x92, 333],
  '‘': [0x91, 333],
  '“': [0x93, 444],
  '”': [0x94, 444],
  '·': [0xb7, 250],
  '•': [0x95, 350],
  '…': [0x85, 1000],
  é: [0xe9, 444],
}

const FONT_KEY = { R: '/F1', B: '/F2', I: '/F3', BI: '/F4' }

function encode(text) {
  let out = ''
  for (const char of text) {
    const mapped = WIN_ANSI[char]
    if (mapped) {
      out += String.fromCharCode(mapped[0])
      continue
    }
    const code = char.codePointAt(0)
    out += code < 256 ? char : '?'
  }
  return out.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

function textWidth(text, size, face = 'R') {
  const table = WIDTHS[face]
  let total = 0
  for (const char of text) {
    const mapped = WIN_ANSI[char]
    if (mapped) {
      total += mapped[1]
      continue
    }
    total += table[char.charCodeAt(0) - 32] ?? 500
  }
  return (total * size) / 1000
}

/* ------------------------------------------------------------------ */
/* Rich text: a line is a list of runs, each with its own face          */
/* ------------------------------------------------------------------ */

/** `'plain **bold** plain'` → `[{ text, face }]`. */
function parseRuns(markup, base = 'R') {
  const boldFace = base === 'I' ? 'BI' : 'B'
  return markup
    .split(/\*\*/)
    .map((chunk, index) => ({ text: chunk, face: index % 2 ? boldFace : base }))
    .filter((run) => run.text)
}

/** Greedy word wrap that respects per-run faces. */
function wrapRuns(runs, size, maxWidth) {
  const lines = []
  let line = []
  let used = 0

  for (const run of runs) {
    // Keep the spaces so runs re-join without losing word gaps.
    for (const word of run.text.split(/(\s+)/)) {
      if (!word) continue
      const width = textWidth(word, size, run.face)
      const isSpace = /^\s+$/.test(word)

      if (used + width > maxWidth && line.length && !isSpace) {
        lines.push(line)
        line = []
        used = 0
      }
      if (isSpace && !line.length) continue

      const last = line[line.length - 1]
      if (last && last.face === run.face) last.text += word
      else line.push({ text: word, face: run.face })
      used += width
    }
  }
  if (line.length) lines.push(line)
  return lines
}

/* ------------------------------------------------------------------ */
/* Page model                                                          */
/* ------------------------------------------------------------------ */
const PAGE_W = 595.28 // A4
const PAGE_H = 841.89
const MARGIN = 40
const CONTENT_W = PAGE_W - MARGIN * 2

const INK = '0 0 0'
const LINK = '0.05 0.28 0.63'

const BODY = 9.3 // one-page budget: nudge to 9 or 9.6 to trade density for air
const LEADING = 11.4

const ops = []
const annots = []
let y = PAGE_H - MARGIN

const moveDown = (amount) => {
  y -= amount
}

function drawRuns(lineRuns, { x = MARGIN, size = BODY, color = INK } = {}) {
  let cursor = x
  for (const run of lineRuns) {
    const runColor = run.url ? LINK : color
    ops.push(
      `BT ${runColor} rg ${FONT_KEY[run.face]} ${size} Tf 1 0 0 1 ${cursor.toFixed(2)} ${y.toFixed(2)} Tm (${encode(run.text)}) Tj ET`,
    )
    const width = textWidth(run.text, size, run.face)
    if (run.url) {
      const underline = y - size * 0.11
      ops.push(
        `${LINK} RG 0.5 w ${cursor.toFixed(2)} ${underline.toFixed(2)} m ${(cursor + width).toFixed(2)} ${underline.toFixed(2)} l S`,
      )
      annots.push({
        rect: [cursor - 1, y - 2.5, cursor + width + 1, y + size * 0.78],
        url: run.url,
      })
    }
    cursor += width
  }
  return cursor
}

function drawText(text, options = {}) {
  return drawRuns([{ text, face: options.face ?? 'R', url: options.url }], options)
}

function drawRight(text, { size = BODY, face = 'R' } = {}) {
  drawText(text, { x: PAGE_W - MARGIN - textWidth(text, size, face), size, face })
}

function rule(thickness = 0.6, color = '0 0 0') {
  ops.push(
    `${color} RG ${thickness} w ${MARGIN} ${y.toFixed(2)} m ${PAGE_W - MARGIN} ${y.toFixed(2)} l S`,
  )
}

/** Section heading: uppercase, bold, underscored full width. */
function heading(title) {
  moveDown(15)
  drawText(title.toUpperCase(), { size: 10.2, face: 'B' })
  moveDown(3.2)
  rule(0.8)
  moveDown(11.5)
}

/** Bold role/company on the left, dates flush right on the same baseline. */
function entryRow(left, right, { face = 'B', rightFace = 'B', size = 10 } = {}) {
  drawText(left, { size, face })
  if (right) drawRight(right, { size, face: rightFace })
  moveDown(LEADING)
}

function paragraph(markup, { indent = 0, size = BODY, base = 'R' } = {}) {
  const lines = wrapRuns(parseRuns(markup, base), size, CONTENT_W - indent)
  for (const line of lines) {
    drawRuns(line, { x: MARGIN + indent, size })
    moveDown(LEADING)
  }
}

function bullet(markup, { indent = 10 } = {}) {
  const gap = 9
  const lines = wrapRuns(parseRuns(markup), BODY, CONTENT_W - indent - gap)
  drawText('•', { x: MARGIN + indent, size: BODY })
  for (const line of lines) {
    drawRuns(line, { x: MARGIN + indent + gap })
    moveDown(LEADING)
  }
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */
const { contact } = resume

drawText(resume.name, { size: 19, face: 'B' })
moveDown(14)

paragraph([contact.email, contact.phone, contact.location].join('  |  '), { size: 9 })

// Links get their own line so the contact row never runs off the page edge.
let x = MARGIN
contact.links.forEach((link, index) => {
  if (index) x = drawText('  |  ', { x, size: 9 })
  x = drawText(link.label, { x, size: 9, url: link.url })
})
moveDown(6)
rule(1)

heading('Summary')
paragraph(resume.summary)

heading('Education')
for (const item of resume.education) {
  entryRow(item.org, item.period)
  entryRow(item.degree, item.location, { face: 'I', rightFace: 'I', size: 9.3 })
  for (const point of item.bullets) bullet(point)
}

heading('Technical Skills')
for (const group of resume.skills) {
  paragraph(`**${group.label}:** ${group.items}`, { indent: 0 })
}

heading('Projects')
resume.projects.forEach((project, index) => {
  if (index) moveDown(3)
  // Name + one-line subtitle left, live/code links right.
  drawRuns(
    [
      { text: project.name, face: 'B' },
      { text: ` — ${project.subtitle}`, face: 'R' },
    ],
    { size: 10 },
  )
  const linkRuns = []
  project.links.forEach((link, i) => {
    if (i) linkRuns.push({ text: ' | ', face: 'R' })
    linkRuns.push({ text: link.label, face: 'R', url: link.url })
  })
  const linksWidth = linkRuns.reduce((sum, run) => sum + textWidth(run.text, 9, run.face), 0)
  drawRuns(linkRuns, { x: PAGE_W - MARGIN - linksWidth, size: 9 })
  moveDown(LEADING)

  paragraph(`Tech Stack: ${project.tech}`, { base: 'I', size: 9 })
  for (const point of project.bullets) bullet(point)
})

heading('Experience & Leadership')
resume.experience.forEach((item, index) => {
  if (index) moveDown(3)
  entryRow(item.org, item.period)
  entryRow(item.role, item.location, { face: 'I', rightFace: 'I', size: 9.3 })
  for (const point of item.bullets) bullet(point)
})

heading('Achievements')
for (const item of resume.achievements) bullet(item)

/* ------------------------------------------------------------------ */
/* Serialise                                                           */
/* ------------------------------------------------------------------ */
const content = ops.join('\n')

// Annotations start after the six fixed objects; the page references them all.
const ANNOT_BASE = 8
const annotRefs = annots.map((_, index) => `${ANNOT_BASE + index} 0 R`).join(' ')

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 9999 0 R /F4 9998 0 R >> >> /Contents 4 0 R /Annots [${annotRefs}] >>`,
  `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>',
  `<< /Title (${encode(`${resume.name} — Resume`)}) /Author (${encode(resume.name)}) /Subject (Software Engineer Resume) /Keywords (Software Engineer, Full Stack Developer, MERN, React, Node.js, Java, DSA, GenAI) /Creator (portfolio/scripts/generate-resume.mjs) >>`,
  ...annots.map(
    ({ rect, url }) =>
      `<< /Type /Annot /Subtype /Link /Rect [${rect.map((n) => n.toFixed(2)).join(' ')}] /Border [0 0 0] /A << /S /URI /URI (${encode(url)}) >> >>`,
  ),
  '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Times-BoldItalic /Encoding /WinAnsiEncoding >>',
]

// Italic faces are appended last so annotation numbering stays contiguous.
const italicIndex = objects.length - 1
objects[2] = objects[2]
  .replace('9999 0 R', `${italicIndex} 0 R`)
  .replace('9998 0 R', `${italicIndex + 1} 0 R`)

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
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`

mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, Buffer.from(pdf, 'latin1'))

console.log(`✓ ${OUT}`)
console.log(
  `  ${(Buffer.byteLength(pdf, 'latin1') / 1024).toFixed(1)} kB · ${annots.length} links · content ends ${(y - MARGIN).toFixed(0)}pt above the bottom margin`,
)
if (y < MARGIN) {
  console.warn('  ⚠ Content overflows one A4 page — trim bullets in src/data/resume.js.')
}
if (resume.contact.phone.includes('X')) {
  console.warn('  ⚠ Phone number is still a placeholder — set it in src/data/resume.js.')
}
