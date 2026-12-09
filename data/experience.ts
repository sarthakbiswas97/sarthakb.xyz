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
          "post-training small open models and the evals that judge them, and designing the memory layer of a rag context engine.",
        details: [
          {
            title: "agent memory",
            description:
              "designed and built most of the agent-memory layer of a typescript rag context engine. the model only proposes memories; code accepts one only if it's grounded in the user's own words: every number appears whole in what they said, the subject is the user or someone they named, links and ids are dropped, and addresses, phone numbers and medication are always marked sensitive. facts are structured with deterministic supersession, so no model decides what is current, and the profile is built by code from those facts. a nightly pass checks stored facts with code rules first and one llm pass after, every change ledgered and revertible; facts decay unless used, except identity and health. an extraction eval on a synthetic adversarial set took precision from 90.9% to 97.7% at 100% recall, with no third-party leakage.",
          },
          {
            title: "recall debugging",
            description:
              "traced silent memory-recall failures from per-turn traces: a misleading timeout log, cold connections to the embedding and rerank servers, and a time budget smaller than measured latency. fixed all three: log only real overruns, keep-alive connections, and budgets sized from measured latency.",
          },
          {
            title: "agentic model (post-training)",
            description:
              "built the eval first: simulated tools, scored on the final state, with the scorer itself checked as a classifier (f1 0.81 → 0.98) before any result was trusted. then qlora sft on qwen3-32b took held-out task success from 18% to 42% (71 unseen simulated tasks, p = 2e-5, 0 regressions). dpo, rft and grpo on the 8b didn't beat sft. an untrained newer open model then matched the reference model in the full agent loop, so further fine-tuning wasn't justified.",
            href: "/blog/post-training-an-agentic-llm",
          },
          {
            title: "document model (post-training)",
            description:
              "fine-tuned qwen3.5-4b with lora to write synopses, tags and notes for long documents, on synthetic data labelled by an llm teacher: about 20 lora fine-tunes; chose the base in a blind bake-off (5 new bases + 2 references) and picked models by blind llm-judge reads, not dev loss. the 4b synopsis model cut hard factual errors 28% → 11% vs the earlier 2b (blind llm-judge read, synthetic documents). three rounds of better data took planted false statements from 21 to 7 of 64; two code checks took it to 0/64 (in-sample, on the set they were built against). with its stored notes, an llm answered 93% of document questions correctly vs 56% without (llm judge, 120 questions, synthetic documents), though the final notes model makes more errors per document than the earlier 4b.",
            href: "/blog/fine-tuning-small-models-to-take-notes",
          },
          {
            title: "evals",
            description:
              "pre-registered evals judged blind by llm readers: sealed answer keys, planted controls the readers had to catch, paired bootstrap cis (agreement between ai readers κ 0.72–0.97). whole-document reading took late-fact recall 1% → 32% (80 synthetic documents, p = 1.5e-11).",
          },
          {
            title: "inference",
            description:
              "fp8-quantized a 4b hybrid linear-attention model within a pre-set llm-judge bar (+1.7 pts [0, 5] vs a +5 limit). modelled decode cost from weights, kv-cache and recurrent-state traffic over memory bandwidth; fit on one measured point, it ran 16–28% pessimistic on new hardware and ruled out a cheaper gpu before any benchmark. served a 4b llm on the same gpu as latency-sensitive embedding and rerank models: the first load test failed (search 5.5× slower than idle under llm load), so i capped the llm's concurrent slots (12 → 4) until search latency was back to ~1× idle.",
          },
          {
            title: "knowledge graph & access",
            description:
              "built a knowledge graph inside postgres (recursive ctes over adjacency tables) instead of adding a graph database, with org and visibility checked on every hop of the walk. walks stayed under 10 ms p95 on a synthetic 400k-edge graph (local benchmark); a planner misestimate on hub nodes made one walk take 3.2 s until i restructured the join (~2 ms). one access rule shared by every read path, and a ci test that fails when a new user-scoped table isn't covered by deletion.",
          },
          {
            title: "privacy",
            description:
              "secrets and ids scrubbed before text reaches a model or a log, failing closed (80/80 planted secrets caught, 0 false alarms on 732 clean samples; constructed test sets). traces carry ids and timings but no content, enforced by tests. a privacy taint stops an agent repeating what it read to a wider audience.",
          },
          {
            title: "encoder classifier (post-training)",
            description:
              "fine-tuned roberta-large-mnli (355m) as an entailment-style classifier from 90 labelled rows: 14/41 zero-shot → 40/41 on a sealed set, level with an llm baseline at 39/41 (mcnemar p = 1.0); a blind llm relabel then overturned 9 of the 41 labels, so i treated the score as an internal-consistency check, not proof.",
            href: "/blog/fine-tuning-an-nli-encoder-as-a-classifier",
          },
          {
            title: "slide-design model (post-training)",
            description:
              "fine-tuned qwen3.6-35b-a3b (moe, ~3b active) with lora to lay out slides as editable html (sft and dpo). best-of-n with a deterministic layout verifier cut held-out failures from 8 to 0 (n = 14) without retraining, and the real defect turned out to be in the prompt contract.",
            href: "/blog/post-training-a-slide-design-model",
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
          "built an ai video generation pipeline, llm orchestration, fine-tuning data pipelines, rag search and a recommender for an edtech platform.",
        details: [
          {
            title: "video generation pipeline",
            description:
              "built the ai video generation pipeline from scratch: manim animations with elevenlabs tts narration in 14+ languages.",
          },
          {
            title: "llm orchestration",
            description:
              "multi-stage llm pipeline with model routing, tool calling, and async task execution.",
          },
          {
            title: "dataset engineering for fine-tuning",
            description:
              "sft/dpo data pipelines using unsloth ai, curated datasets across 13 subjects for domain-specific fine-tuning.",
          },
          {
            title: "rag & search",
            description:
              "rag search over educational content with contextual retrieval.",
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
