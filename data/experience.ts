export const experiences = [
  {
    id: 1,
    company: "libra ai",
    website: "https://trylibra.ai/",
    stacks: [
      "pytorch",
      "trl",
      "peft",
      "vllm",
      "tei",
      "qdrant",
      "postgresql",
      "typescript",
      "modal",
      "tinker",
    ],
    roles: [
      {
        title: "applied ai engineer",
        period: "jun 2026 - present",
        type: "full time, remote",
        description:
          "post-training small open models, building the evals that decide whether they ship, serving them, and designing rag and agent-memory systems.",
        details: [
          {
            title: "document model (post-training)",
            description:
              "a pre-registered eval showed whole-document reading took late-fact recall from 1% to 32% (80 synthetic documents, p = 1.5e-11), which set how the model reads. fine-tuned qwen3.5-4b with lora to write synopses, tags and notes for long documents, on synthetic data labelled by an llm teacher: about 20 lora fine-tunes across qwen3.5 and lfm bases, $117 all-in; chose the base with a blind 7-arm bake-off and picked models by blind reads, not dev loss. the 4b synopsis model cut hard factual errors 28% → 11% vs the 2b first release (blind read, synthetic documents). the final notes model runs on staging in fp8.",
            href: "/blog/fine-tuning-small-models-to-take-notes",
          },
          {
            title: "agentic model (post-training)",
            description:
              "post-trained qwen3 for tool use against an outcome-contract eval harness. qlora sft on qwen3-32b took held-out task success from 18% to 42% (71 unseen simulated tasks, p = 2e-5, 0 regressions); dpo on both sizes and rft on qwen3-8b missed their pre-set bars, and grpo on qwen3-8b did not transfer. training froze on serving cost; then a stock 27b matched the incumbent api model untrained in the full agent loop (0.67 vs ~0.68, within noise), so training stayed stopped, no fine-tune shipped, and the program moved to a shadow release of the stock model.",
            href: "/blog/post-training-an-agentic-llm",
          },
          {
            title: "slide-design model (post-training)",
            description:
              "fine-tuned qwen3.6-35b-a3b (moe, ~3b active) with lora on tinker to lay out slides as editable html (sft and dpo). best-of-n with a deterministic layout verifier cut held-out failures from 8 to 0 (n = 14) without retraining, and the real defect turned out to be in the prompt contract. merged behind a flag that stayed off.",
            href: "/blog/post-training-a-slide-design-model",
          },
          {
            title: "encoder classifier (post-training)",
            description:
              "fine-tuned roberta-large-mnli (355m) as an entailment-style task classifier from 90 labelled rows: 14/41 zero-shot → 40/41 on a sealed set, level with an llm baseline at 39/41 (mcnemar p = 1.0); a blind relabel then overturned 9 of the 41 labels, so i treated the score as an internal-consistency check, not proof.",
            href: "/blog/fine-tuning-an-nli-encoder-as-a-classifier",
          },
          {
            title: "evals",
            description:
              "pre-registered, blind-judged evals with sealed answer keys, planted controls and paired bootstrap confidence intervals (reader agreement κ 0.72–0.97 across reads). eval-driven iteration on llm task detection against a labelled set.",
          },
          {
            title: "inference",
            description:
              "fp8-quantized the 4b model (blind read +1.7 pts [0, 5] vs a pre-set +5 bar), modelled decode cost from memory bandwidth to rule out a cheaper gpu, and moved every self-hosted model onto one gpu behind a foreground-latency gate: 32% lower serving cost.",
          },
          {
            title: "rag & agent memory",
            description:
              "top contributor to a typescript rag context engine and designer of its fact store: structured facts with deterministic supersession, so no model decides what is current. agent memory that is verified, decays and can be forgotten; fixed silent recall failures (6/11 → 28/30 staging turns with memory) by sizing latency budgets from measured embed and rerank timings.",
          },
          {
            title: "agents & privacy",
            description:
              "per-project agent workspaces with isolated rag and quote-verified memory; a cross-turn privacy taint on an agent's writes; secret scrubbing before models and logs (80/80 planted secrets caught, 0 false alarms on 732 clean samples); content-free llm tracing.",
          },
        ],
      },
    ],
  },
  {
    id: 0,
    company: "doubtflix (aiprep)",
    stacks: [
      "fastapi",
      "postgresql",
      "docker",
      "s3",
      "hugging face",
      "unsloth ai",
    ],
    roles: [
      {
        title: "ai engineer",
        period: "nov 2025 - apr 2026",
        type: "full time, remote",
        description:
          "ai video generation pipeline (0 to 1), llm orchestration, model fine-tuning, rag search, and recommendation systems for an edtech platform.",
        details: [
          {
            title: "video generation pipeline",
            description:
              "ai video generation pipeline (0 to 1) using manim + elevenlabs tts, multilingual narration across 14+ languages.",
          },
          {
            title: "llm orchestration",
            description:
              "multi-stage llm pipeline with model routing, tool calling, and async task execution.",
          },
          {
            title: "dataset engineering & finetuning",
            description:
              "sft/dpo data pipelines using unsloth ai, curated datasets across 13 subjects for domain-specific fine-tuning.",
          },
          {
            title: "rag & search",
            description:
              "rag-powered search and production apis, contextual retrieval across educational content.",
          },
          {
            title: "recommendation system",
            description:
              "personalized recommendation engine using collaborative filtering, vector embeddings, weighted ranking with cold-start handling.",
          },
        ],
      },
    ],
  },
];
