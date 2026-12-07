export type WorkItem = {
  slug: string;
  title: string;
  period: string;
  area: string;
  result: string;
  summary: string;
};

export const work: WorkItem[] = [
  {
    slug: "post-training-an-agentic-llm",
    title: "post-training an agentic llm",
    period: "jul – aug 2026",
    area: "post-training · evals",
    result: "18% → 42% on 71 unseen simulated tasks (p = 2e-5)",
    summary:
      "qlora sft on qwen3-32b against an outcome-contract eval harness; dpo on both sizes and rft on qwen3-8b missed their pre-set bars, and grpo on qwen3-8b did not transfer. status: stopped. training froze on serving cost, then an untrained stock 27b matched the incumbent api model and the program moved to a shadow release of it; no fine-tune shipped.",
  },
  {
    slug: "fine-tuning-small-models-to-take-notes",
    title: "a 4b model that reads documents and takes notes",
    period: "jun – nov 2026",
    area: "post-training · evals · inference",
    result: "whole-doc reading: late-fact recall 1% → 32% (pre-registered)",
    summary:
      "about 20 lora fine-tunes on code-planned synthetic data, $117 all-in. the 4b synopsis model cut blind-read hard errors 28% → 11%; the final notes model went to fp8, with a decode-cost model to pick its gpu. status: fp8 model live on staging; not promoted to production.",
  },
  {
    slug: "fine-tuning-an-nli-encoder-as-a-classifier",
    title: "an nli encoder as a 90-row classifier",
    period: "aug – sep 2026",
    area: "post-training · evals",
    result: "40/41 from 90 rows (llm 39/41, p = 1.0)",
    summary:
      "roberta-large-mnli fine-tuned with an entailment reformulation, a blind relabel that overturned 9 of 41 gold labels, and a padding test that caught an embedding probe reading length, not intent. status: shadow only; decides nothing.",
  },
  {
    slug: "post-training-a-slide-design-model",
    title: "a slide-design model, and the bug in the prompt",
    period: "jun 2026",
    area: "post-training · best-of-n",
    result: "held-out failures 8 → 0 (n = 14)",
    summary:
      "qwen3.6-35b-a3b fine-tuned on tinker to lay out slides as strict, editable html: best-of-n with a cheap verifier removed the held-out failures, and the defect turned out to be in the prompt contract. status: merged behind a flag that stayed off; removed in a later rewrite.",
  },
];
