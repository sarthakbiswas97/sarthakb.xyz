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
          "post-training small open models, building the evals that decide whether they ship, serving them on our own gpu, and designing rag and agent-memory systems.",
        details: [
          {
            title: "document model (post-training)",
            description:
              "fine-tuned qwen3.5-4b with lora to write synopses, tags and notes for long documents, on synthetic data labelled by a deepseek teacher. 22 fine-tunes for $117 in total; picked the base model with a blind 7-arm bake-off and checkpoints by blind reads, not dev loss. hard factual errors 28% → 11% vs the first release (blind read, synthetic documents).",
            href: "/blog/fine-tuning-small-models-to-take-notes",
          },
          {
            title: "agentic model (post-training)",
            description:
              "post-trained qwen3 for tool use against an outcome-contract eval harness. qlora sft on qwen3-32b took held-out task success from 18% to 42% (71 unseen tasks, p = 2e-5, 0 regressions); dpo, rft and grpo on qwen3-8b. a pass@k probe showed where outcome-only rl has a gradient, and a stock 27b measured under production conditions matched the incumbent with no training.",
            href: "/blog/post-training-an-agentic-llm",
          },
          {
            title: "slide-design model (post-training)",
            description:
              "fine-tuned a qwen slide-layout model with lora on tinker (sft; dpo tried). best-of-n with a deterministic layout verifier cut held-out layout failures from 8 to 0 without retraining.",
            href: "/blog/post-training-a-slide-design-model",
          },
          {
            title: "encoder classifier (post-training)",
            description:
              "fine-tuned roberta-large-mnli (355m) as an entailment-style task classifier from 90 labelled rows (34% zero-shot → 40/41 on a sealed set), served it next to the embedding models on our gpu, and ran it in shadow against the incumbent before adoption.",
            href: "/blog/fine-tuning-an-nli-encoder-as-a-classifier",
          },
          {
            title: "evals",
            description:
              "pre-registered, blind-judged evals with sealed answer keys, planted controls and paired bootstrap confidence intervals (reader agreement κ 0.94–0.97). whole-document reading added 30 points of late-fact recall (80 documents, p = 1.5e-11). eval-driven iteration on an llm task-detection feature: accuracy 68% → 93% on 141 labelled cases.",
          },
          {
            title: "inference",
            description:
              "fp8-quantized the 4b model within pre-set quality gates, modelled decode cost from memory bandwidth to rule out a cheaper gpu, and moved every self-hosted model onto one gpu behind a foreground-latency gate: 32% lower serving cost.",
          },
          {
            title: "rag & agent memory",
            description:
              "top contributor to a typescript rag context engine and designer of its fact store: structured facts with deterministic supersession, so no model decides what is current. agent memory that is verified, decays and can be forgotten; fixed silent recall failures (~55% → 28/30 turns with memory) by sizing latency budgets from measured reranker timings.",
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
    website: "https://doubtflix.com",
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
