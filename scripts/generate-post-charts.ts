// run with: bun scripts/generate-post-charts.ts
// Bar charts for blog posts, written to public/blog/*.png.

import * as path from "path";
import sharp from "sharp";

const OUT_DIR = path.join(process.cwd(), "public/blog");
const BG = "#f2f2f2";
const FONT = "Helvetica, Arial, sans-serif";

type Bar = { label: string; sublabel: string; value: number; valueText: string; color: string };

function barChart({
  title,
  subtitle,
  bars,
  max,
  axisLabel,
  unit = "%",
}: {
  title: string;
  subtitle: string;
  bars: Bar[];
  max: number;
  axisLabel: string;
  unit?: string;
}): string {
  const width = 1000;
  const height = 520;
  const left = 110;
  const right = 40;
  const top = 120;
  const bottom = 110;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const slot = plotW / bars.length;
  const barW = slot * 0.5;
  const labelSize = bars.length > 4 ? 13 : 17;
  const sublabelSize = bars.length > 4 ? 12 : 14;

  const gridLines = [0, 1, 2, 3, 4, 5]
    .map((step) => {
      const v = (max / 5) * step;
      const y = top + plotH - (v / max) * plotH;
      return `<line x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" stroke="#d6d6d6"/>
<text x="${left - 12}" y="${y + 5}" text-anchor="end" font-family="${FONT}" font-size="15" fill="#666">${v}${unit}</text>`;
    })
    .join("");

  const rects = bars
    .map((bar, i) => {
      const h = (bar.value / max) * plotH;
      const x = left + i * slot + (slot - barW) / 2;
      const y = top + plotH - h;
      const cx = x + barW / 2;
      return `<rect x="${x}" y="${y}" width="${barW}" height="${Math.max(h, 2)}" fill="${bar.color}"/>
<text x="${cx}" y="${y - 12}" text-anchor="middle" font-family="${FONT}" font-size="20" font-weight="700" fill="#1a1a1a">${bar.valueText}</text>
<text x="${cx}" y="${top + plotH + 30}" text-anchor="middle" font-family="${FONT}" font-size="${labelSize}" fill="#1a1a1a">${bar.label}</text>
<text x="${cx}" y="${top + plotH + 54}" text-anchor="middle" font-family="${FONT}" font-size="${sublabelSize}" fill="#777">${bar.sublabel}</text>`;
    })
    .join("");

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
<rect width="100%" height="100%" fill="${BG}"/>
<text x="${left}" y="52" font-family="${FONT}" font-size="26" font-weight="700" fill="#1a1a1a">${title}</text>
<text x="${left}" y="84" font-family="${FONT}" font-size="16" fill="#666">${subtitle}</text>
${gridLines}
<line x1="${left}" y1="${top + plotH}" x2="${width - right}" y2="${top + plotH}" stroke="#bbbbbb"/>
${rects}
<text x="28" y="${top + plotH / 2}" font-family="${FONT}" font-size="15" fill="#666" transform="rotate(-90 28 ${top + plotH / 2})" text-anchor="middle">${axisLabel}</text>
</svg>`;
}

async function render(svg: string, file: string) {
  const out = path.join(OUT_DIR, file);
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log("wrote", path.relative(process.cwd(), out));
}

const DARK = "#1a1a1a";
const MID = "#4a4a4a";
const LIGHT = "#b0b0b0";
const RED = "#c46b6b";

// Post: post-training an agentic LLM
await render(
  barChart({
    title: "Qwen3-32B on 71 unseen tool-use tasks",
    subtitle: "QLoRA SFT, same recipe, only the training data changed",
    max: 50,
    axisLabel: "held-out pass rate",
    bars: [
      { label: "Stock", sublabel: "no training", value: 18.3, valueText: "18.3%", color: LIGHT },
      { label: "run4", sublabel: "150 golds · p = 0.0075", value: 35.2, valueText: "35.2%", color: MID },
      { label: "run5", sublabel: "294 golds · p = 0.00002", value: 42.3, valueText: "42.3%", color: DARK },
    ],
  }),
  "ultra-32b-curve.png"
);

await render(
  barChart({
    title: "pass@16 by chain depth (8B champion)",
    subtitle: "8 winnable multi-step chains × 16 samples · outcome-only reward needs 0 &lt; pass@k &lt; k",
    max: 25,
    axisLabel: "chains concluded",
    bars: [
      { label: "Depth 3", sublabel: "12 / 64", value: 18.75, valueText: "19%", color: DARK },
      { label: "Depth 5", sublabel: "0 / 32", value: 0, valueText: "0%", color: RED },
      { label: "Depth 8", sublabel: "0 / 32", value: 0, valueText: "0%", color: RED },
    ],
  }),
  "ultra-passk-depth.png"
);

// Post: fine-tuning small models to read documents and take notes
await render(
  barChart({
    title: "Blind 7-arm bake-off: documents with a hard error",
    subtitle: "120 documents, blind multi-reader read, same 1,695 training rows (lower is better)",
    max: 50,
    axisLabel: "docs with a hard error",
    bars: [
      { label: "Qwen3.5-4B", sublabel: "chosen", value: 7.6, valueText: "7.6%", color: DARK },
      { label: "v1.0 (2B)", sublabel: "previous", value: 11.7, valueText: "11.7%", color: LIGHT },
      { label: "Qwen3.5-2B", sublabel: "", value: 17.6, valueText: "17.6%", color: MID },
      { label: "LFM2.5-1.2B", sublabel: "", value: 26.1, valueText: "26.1%", color: MID },
      { label: "I1 (2B)", sublabel: "old rows", value: 30.8, valueText: "30.8%", color: LIGHT },
      { label: "LFM2.5-350M", sublabel: "", value: 41.7, valueText: "41.7%", color: MID },
      { label: "LFM2-1.2B-Ext", sublabel: "", value: 45.0, valueText: "45.0%", color: MID },
    ],
  }),
  "distiller-bakeoff.png"
);

await render(
  barChart({
    title: "Planted fake values stated as fact (of 64)",
    subtitle: "Three paid data rounds, then two code guards on every output (lower is better)",
    max: 25,
    unit: "",
    axisLabel: "fakes stated",
    bars: [
      { label: "N2", sublabel: "no conflict rows", value: 21, valueText: "21", color: RED },
      { label: "N3b", sublabel: "+132 conflict rows", value: 15, valueText: "15", color: MID },
      { label: "N3d", sublabel: "+205 targeted rows", value: 7, valueText: "7", color: MID },
      { label: "N3d + guards", sublabel: "code, ~1 day each", value: 0, valueText: "0", color: DARK },
    ],
  }),
  "distiller-fakes.png"
);

// Post: fine-tuning an NLI encoder as a classifier
await render(
  barChart({
    title: "Is-task classifier: accuracy on the sealed 41",
    subtitle: "All trained arms use the same 90 rows · before the blind relabel of the gold",
    max: 100,
    axisLabel: "sealed eval accuracy",
    bars: [
      { label: "MNLI zero-shot", sublabel: "same hypothesis", value: 34.1, valueText: "34.1%", color: RED },
      { label: "Embedding probe", sublabel: "Qwen3-Emb-0.6B", value: 87.8, valueText: "87.8%", color: MID },
      { label: "DistilBERT", sublabel: "fine-tuned", value: 90.2, valueText: "90.2%", color: MID },
      { label: "Incumbent LLM", sublabel: "recall 12/14", value: 95.1, valueText: "95.1%", color: LIGHT },
      { label: "MNLI + EFL", sublabel: "recall 14/14", value: 97.6, valueText: "97.6%", color: DARK },
    ],
  }),
  "encoder-ladder.png"
);

await render(
  barChart({
    title: "Suggestion gate: real suggestions suppressed by padding",
    subtitle: "Unrelated prose appended to the assistant text · 27 positives in the sealed set",
    max: 100,
    axisLabel: "positives suppressed",
    bars: [
      { label: "No padding", sublabel: "≤160 chars", value: 0, valueText: "0%", color: DARK },
      { label: "500 chars", sublabel: "", value: 52, valueText: "52%", color: MID },
      { label: "1,000 chars", sublabel: "", value: 67, valueText: "67%", color: MID },
      { label: "2,500 chars", sublabel: "", value: 93, valueText: "93%", color: RED },
      { label: "5,000 chars", sublabel: "", value: 89, valueText: "89%", color: RED },
    ],
  }),
  "encoder-length-shift.png"
);

// Post: post-training a slide-design model
await render(
  barChart({
    title: "Held-out slides with a layout failure (of 14)",
    subtitle: "Same model weights · best-of-N with a deterministic float check picks the sample",
    max: 10,
    unit: "",
    axisLabel: "layout failures",
    bars: [
      { label: "Single sample", sublabel: "one generation", value: 8, valueText: "8", color: RED },
      { label: "Best-of-N + verifier", sublabel: "no training", value: 0, valueText: "0", color: DARK },
    ],
  }),
  "slides-best-of-n.png"
);

await render(
  barChart({
    title: "Taste judge: mean score out of 5",
    subtitle: "Vision-model judge with a taste rubric, same output contract for every arm",
    max: 5,
    unit: "",
    axisLabel: "mean taste score",
    bars: [
      { label: "Trained model", sublabel: "max 4.0, none ≥ 4.5", value: 2.95, valueText: "2.95", color: MID },
      { label: "Open teacher + best-of-N", sublabel: "taste-guided", value: 3.77, valueText: "3.77", color: LIGHT },
      { label: "Frontier teacher", sublabel: "top 4.4", value: 3.83, valueText: "3.83", color: LIGHT },
    ],
  }),
  "slides-taste.png"
);
