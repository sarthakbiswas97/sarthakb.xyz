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
    result: "18% → 42% on 71 unseen tasks",
    summary:
      "qlora sft on qwen3-32b against an outcome-contract eval harness, dpo three times, rejection-sampling fine-tuning and grpo on qwen3-8b, and a pass@k probe that showed where reinforcement learning actually has a gradient.",
  },
  {
    slug: "fine-tuning-small-models-to-take-notes",
    title: "small models that read documents and take notes",
    period: "jun – nov 2026",
    area: "post-training · evals · inference",
    result: "hard errors 28% → 11%",
    summary:
      "a 230m lfm in june, then about 20 lora fine-tunes on qwen3.5 and lfm bases on synthetic, teacher-labelled data, a blind 7-arm bake-off, a pre-registered eval, fp8 quantization and a decode-cost model for a hybrid linear-attention architecture.",
  },
  {
    slug: "fine-tuning-an-nli-encoder-as-a-classifier",
    title: "an nli encoder as a 90-row classifier",
    period: "aug – sep 2026",
    area: "post-training · evals",
    result: "40/41 from 90 rows",
    summary:
      "roberta-large-mnli fine-tuned with an entailment reformulation, a blind relabel that overturned 9 of 41 gold labels, and a padding experiment that showed an embedding probe was reading length, not intent.",
  },
  {
    slug: "post-training-a-slide-design-model",
    title: "a slide-design model, and the bug in the prompt",
    period: "jun 2026",
    area: "post-training · best-of-n",
    result: "held-out failures 8 → 0",
    summary:
      "qwen3.6-35b-a3b fine-tuned on tinker to lay out slides as strict, editable html: sft and a float dpo run improved single samples, best-of-n with a cheap verifier removed the remaining held-out failures, and the defect turned out to be in the prompt contract.",
  },
];
