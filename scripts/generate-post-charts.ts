// run with: bun scripts/generate-post-charts.ts
// Bar charts for blog posts, written to public/blog/<name>.png and a dark variant <name>-dark.png.
// lib/blog.ts shows the dark variant when the site is in dark mode.

import * as path from "path";
import sharp from "sharp";

const OUT_DIR = path.join(process.cwd(), "public/blog");
const FONT = "Helvetica, Arial, sans-serif";

// The PNGs are 1000 px wide but render about 360 CSS px wide on a phone, so every size below
// is roughly three times the size it should read at.
const WIDTH = 1000;
const MARGIN = 40;
const LABEL_COLUMN_WIDTH = 380;
const BARS_LEFT = MARGIN + LABEL_COLUMN_WIDTH + 24;
const VALUE_TEXT_SPACE = 100;
const BARS_RIGHT = WIDTH - MARGIN - VALUE_TEXT_SPACE;
const BAR_THICKNESS = 48;
const ROW_GAP = 36;
const TICK_STEPS = 5;

const FONT_SIZE = {
  title: 46,
  subtitle: 30,
  label: 34,
  sublabel: 30,
  value: 34,
  tick: 30,
};

// Rough Helvetica advance width per character, as a fraction of the font size.
// Used only to wrap text, so it errs wide.
const CHAR_WIDTH_EM = 0.55;
const LINE_HEIGHT = 1.25;

type Tone = "strong" | "mid" | "faint" | "bad";

type Palette = {
  background: string;
  text: string;
  muted: string;
  grid: string;
  axis: string;
  bars: Record<Tone, string>;
};

const PALETTES: Record<"light" | "dark", Palette> = {
  light: {
    background: "#f2f2f2",
    text: "#1a1a1a",
    muted: "#555555",
    grid: "#d6d6d6",
    axis: "#aaaaaa",
    bars: { strong: "#1a1a1a", mid: "#4a4a4a", faint: "#b0b0b0", bad: "#c46b6b" },
  },
  dark: {
    background: "#161616",
    text: "#ededed",
    muted: "#b5b5b5",
    grid: "#333333",
    axis: "#555555",
    bars: { strong: "#ededed", mid: "#a8a8a8", faint: "#5c5c5c", bad: "#d98a8a" },
  },
};

type Bar = { label: string; sublabel: string; value: number; valueText: string; tone: Tone };

type Chart = {
  file: string;
  title: string;
  subtitle: string;
  bars: Bar[];
  max: number;
  axisLabel: string;
  unit?: string;
};

function escapeXml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Greedy word wrap. A word too long for one line may break after a hyphen.
 */
function wrap(text: string, fontSize: number, maxWidth: number): string[] {
  if (!text) return [];
  const maxChars = Math.max(1, Math.floor(maxWidth / (fontSize * CHAR_WIDTH_EM)));
  const pieces = text
    .split(" ")
    .flatMap((word) => (word.length > maxChars ? word.split(/(?<=-)/) : [word]));
  const lines: string[] = [];
  let line = "";
  for (const piece of pieces) {
    const separator = line.endsWith("-") || !line ? "" : " ";
    const candidate = line + separator + piece;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = piece;
    } else {
      line = candidate;
    }
  }
  lines.push(line);
  return lines;
}

function textLines(
  lines: string[],
  { x, y, size, fill, anchor = "start", weight = "400" }: {
    x: number;
    y: number;
    size: number;
    fill: string;
    anchor?: "start" | "middle" | "end";
    weight?: string;
  }
): string {
  return lines
    .map(
      (line, i) =>
        `<text x="${x}" y="${y + i * lineHeight(size)}" text-anchor="${anchor}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}">${escapeXml(line)}</text>`
    )
    .join("\n");
}

function lineHeight(size: number): number {
  return size * LINE_HEIGHT;
}

/**
 * Horizontal bars: each row has its label and sublabel on the left, the bar on the right, and
 * the value at the bar's end. Rows grow with their wrapped labels, so the canvas grows too.
 */
function barChart(chart: Chart, palette: Palette): string {
  const { title, subtitle, bars, max, axisLabel, unit = "%" } = chart;
  const textWidth = WIDTH - MARGIN * 2;
  const titleLines = wrap(title, FONT_SIZE.title, textWidth);
  const subtitleLines = wrap(subtitle, FONT_SIZE.subtitle, textWidth);
  const titleY = MARGIN + FONT_SIZE.title;
  const subtitleY = titleY + titleLines.length * lineHeight(FONT_SIZE.title) + 4;
  const plotTop = subtitleY + (subtitleLines.length - 1) * lineHeight(FONT_SIZE.subtitle) + 48;

  const barSpan = BARS_RIGHT - BARS_LEFT;
  let rowTop = plotTop;
  const rows = bars.map((bar) => {
    const label = wrap(bar.label, FONT_SIZE.label, LABEL_COLUMN_WIDTH);
    const sublabel = wrap(bar.sublabel, FONT_SIZE.sublabel, LABEL_COLUMN_WIDTH);
    const textHeight =
      label.length * lineHeight(FONT_SIZE.label) + sublabel.length * lineHeight(FONT_SIZE.sublabel);
    const height = Math.max(textHeight, BAR_THICKNESS);
    const row = { bar, label, sublabel, top: rowTop, height };
    rowTop += height + ROW_GAP;
    return row;
  });
  const plotBottom = rowTop - ROW_GAP / 2;

  const tickY = plotBottom + FONT_SIZE.tick + 12;
  const axisLabelY = tickY + lineHeight(FONT_SIZE.tick) + 12;
  const height = Math.ceil(axisLabelY + MARGIN);

  const ticks = Array.from({ length: TICK_STEPS + 1 }, (_, step) => {
    const value = (max / TICK_STEPS) * step;
    const x = BARS_LEFT + (value / max) * barSpan;
    return `<line x1="${x}" y1="${plotTop - ROW_GAP / 2}" x2="${x}" y2="${plotBottom}" stroke="${palette.grid}"/>
<text x="${x}" y="${tickY}" text-anchor="middle" font-family="${FONT}" font-size="${FONT_SIZE.tick}" fill="${palette.muted}">${value}</text>`;
  }).join("\n");

  const rowMarks = rows
    .map(({ bar, label, sublabel, top, height: rowHeight }) => {
      const barWidth = Math.max((bar.value / max) * barSpan, 3);
      const barY = top + (rowHeight - BAR_THICKNESS) / 2;
      const labelY = top + FONT_SIZE.label;
      const sublabelY = top + label.length * lineHeight(FONT_SIZE.label) + FONT_SIZE.sublabel;
      return [
        textLines(label, { x: MARGIN, y: labelY, size: FONT_SIZE.label, fill: palette.text }),
        textLines(sublabel, { x: MARGIN, y: sublabelY, size: FONT_SIZE.sublabel, fill: palette.muted }),
        `<rect x="${BARS_LEFT}" y="${barY}" width="${barWidth}" height="${BAR_THICKNESS}" fill="${palette.bars[bar.tone]}"/>`,
        `<text x="${BARS_LEFT + barWidth + 12}" y="${barY + BAR_THICKNESS / 2 + FONT_SIZE.value * 0.36}" font-family="${FONT}" font-size="${FONT_SIZE.value}" font-weight="700" fill="${palette.text}">${escapeXml(bar.valueText)}</text>`,
      ].join("\n");
    })
    .join("\n");

  const axisText = unit ? `${axisLabel} (${unit})` : axisLabel;
  return `<svg width="${WIDTH}" height="${height}" xmlns="http://www.w3.org/2000/svg">
<rect width="100%" height="100%" fill="${palette.background}"/>
${textLines(titleLines, { x: MARGIN, y: titleY, size: FONT_SIZE.title, fill: palette.text, weight: "700" })}
${textLines(subtitleLines, { x: MARGIN, y: subtitleY, size: FONT_SIZE.subtitle, fill: palette.muted })}
${ticks}
<line x1="${BARS_LEFT}" y1="${plotTop - ROW_GAP / 2}" x2="${BARS_LEFT}" y2="${plotBottom}" stroke="${palette.axis}"/>
${rowMarks}
<text x="${(BARS_LEFT + BARS_RIGHT) / 2}" y="${axisLabelY}" text-anchor="middle" font-family="${FONT}" font-size="${FONT_SIZE.tick}" fill="${palette.muted}">${escapeXml(axisText)}</text>
</svg>`;
}

async function render(chart: Chart) {
  for (const [variant, palette] of Object.entries(PALETTES)) {
    const file = variant === "dark" ? chart.file.replace(/\.png$/, "-dark.png") : chart.file;
    const out = path.join(OUT_DIR, file);
    await sharp(Buffer.from(barChart(chart, palette))).png().toFile(out);
    console.log("wrote", path.relative(process.cwd(), out));
  }
}

const CHARTS: Chart[] = [
  // Post: post-training an agentic LLM
  {
    file: "agentic-32b-curve.png",
    title: "Qwen3-32B on 71 unseen tool-use tasks",
    subtitle: "QLoRA SFT, same recipe, only the training data changed",
    max: 50,
    axisLabel: "held-out pass rate",
    bars: [
      { label: "Stock", sublabel: "no training", value: 18.3, valueText: "18.3%", tone: "faint" },
      { label: "run4", sublabel: "150 golds · p = 0.0075", value: 35.2, valueText: "35.2%", tone: "mid" },
      { label: "run5", sublabel: "294 golds · p = 0.00002", value: 42.3, valueText: "42.3%", tone: "strong" },
    ],
  },
  {
    file: "agentic-passk-depth.png",
    title: "pass@16 by chain depth (8B champion)",
    subtitle: "8 winnable chains × 16 samples · outcome-only reward needs 0 < pass@k < k",
    max: 25,
    axisLabel: "chains concluded",
    bars: [
      { label: "Depth 3", sublabel: "12 / 64", value: 18.75, valueText: "19%", tone: "strong" },
      { label: "Depth 5", sublabel: "0 / 32", value: 0, valueText: "0%", tone: "bad" },
      { label: "Depth 8", sublabel: "0 / 32", value: 0, valueText: "0%", tone: "bad" },
    ],
  },
  // Post: fine-tuning small models to read documents and take notes
  {
    file: "notes-model-bakeoff.png",
    title: "Blind 7-arm bake-off: documents with a hard error",
    subtitle: "120 documents, blind LLM-reader read; 5 new arms on the same 1,695 rows, 2 grey reference arms on other data (lower is better)",
    max: 50,
    axisLabel: "docs with a hard error",
    bars: [
      { label: "Qwen3.5-4B", sublabel: "chosen", value: 7.6, valueText: "7.6%", tone: "strong" },
      { label: "First 2B", sublabel: "previous", value: 11.7, valueText: "11.7%", tone: "faint" },
      { label: "Qwen3.5-2B", sublabel: "", value: 17.6, valueText: "17.6%", tone: "mid" },
      { label: "LFM2.5-1.2B", sublabel: "", value: 26.1, valueText: "26.1%", tone: "mid" },
      { label: "Bigger-store 2B", sublabel: "old rows", value: 30.8, valueText: "30.8%", tone: "faint" },
      { label: "LFM2.5-350M", sublabel: "", value: 41.7, valueText: "41.7%", tone: "mid" },
      { label: "LFM2-1.2B-Ext", sublabel: "", value: 45.0, valueText: "45.0%", tone: "mid" },
    ],
  },
  {
    file: "notes-model-fakes.png",
    title: "Planted fake values stated as fact (of 64)",
    subtitle: "Three paid data rounds, then two code guards on every output (lower is better)",
    max: 25,
    unit: "",
    axisLabel: "fakes stated",
    bars: [
      { label: "Notes model 2", sublabel: "no conflict rows", value: 21, valueText: "21", tone: "bad" },
      { label: "Notes model 4", sublabel: "+132 conflict rows", value: 15, valueText: "15", tone: "mid" },
      { label: "Final notes model", sublabel: "+205 targeted rows", value: 7, valueText: "7", tone: "mid" },
      { label: "Final model + guards", sublabel: "code, ~1 day each", value: 0, valueText: "0", tone: "strong" },
    ],
  },
  // Post: fine-tuning an NLI encoder as a classifier
  {
    file: "encoder-ladder.png",
    title: "Is-task classifier: accuracy on the sealed 41",
    subtitle: "All trained arms use the same 90 rows · before the blind relabel of the gold",
    max: 100,
    axisLabel: "sealed eval accuracy",
    bars: [
      { label: "MNLI zero-shot", sublabel: "same hypothesis", value: 34.1, valueText: "34.1%", tone: "bad" },
      { label: "Embedding probe", sublabel: "Qwen3-Emb-0.6B", value: 87.8, valueText: "87.8%", tone: "mid" },
      { label: "DistilBERT", sublabel: "fine-tuned", value: 90.2, valueText: "90.2%", tone: "mid" },
      { label: "LLM baseline", sublabel: "recall 12/14", value: 95.1, valueText: "95.1%", tone: "faint" },
      { label: "MNLI + EFL", sublabel: "recall 14/14", value: 97.6, valueText: "97.6%", tone: "strong" },
    ],
  },
  {
    file: "encoder-length-shift.png",
    title: "Suggestion gate: real suggestions suppressed by padding",
    subtitle: "Unrelated prose appended to the assistant text · 27 positives in the sealed set",
    max: 100,
    axisLabel: "positives suppressed",
    bars: [
      { label: "No padding", sublabel: "≤160 chars", value: 0, valueText: "0%", tone: "strong" },
      { label: "500 chars", sublabel: "", value: 52, valueText: "52%", tone: "mid" },
      { label: "1,000 chars", sublabel: "", value: 67, valueText: "67%", tone: "mid" },
      { label: "2,500 chars", sublabel: "", value: 93, valueText: "93%", tone: "bad" },
      { label: "5,000 chars", sublabel: "", value: 89, valueText: "89%", tone: "bad" },
    ],
  },
  // Post: post-training a slide-design model
  {
    file: "slides-best-of-n.png",
    title: "Held-out slides with a layout failure (of 14)",
    subtitle: "Same model weights · best-of-N with a deterministic float check picks the sample",
    max: 10,
    unit: "",
    axisLabel: "layout failures",
    bars: [
      { label: "Single sample", sublabel: "one generation", value: 8, valueText: "8", tone: "bad" },
      { label: "Best-of-N + verifier", sublabel: "no training", value: 0, valueText: "0", tone: "strong" },
    ],
  },
  {
    file: "slides-taste.png",
    title: "Taste judge: mean score out of 5",
    subtitle: "Vision-model judge with a taste rubric, same output contract for every arm",
    max: 5,
    unit: "",
    axisLabel: "mean taste score",
    bars: [
      { label: "Trained model", sublabel: "max 4.0, none ≥ 4.5", value: 2.95, valueText: "2.95", tone: "mid" },
      { label: "Open teacher + best-of-N", sublabel: "taste-guided", value: 3.77, valueText: "3.77", tone: "faint" },
      { label: "Frontier teacher", sublabel: "top 4.4", value: 3.83, valueText: "3.83", tone: "faint" },
    ],
  },
];

for (const chart of CHARTS) {
  await render(chart);
}
