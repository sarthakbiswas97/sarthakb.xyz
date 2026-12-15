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
        period: "jun 2026 - dec 2026",
        type: "full time, remote",
        description:
          "post-trained small open models and the evals that judged them; built the memory, retrieval and serving layers of a rag context engine, plus project-scoped agents.",
        details: [
          {
            title: "agent memory (extraction)",
            description:
              "designed and built most of the agent-memory layer of a typescript rag context engine. the model only proposes memories; code accepts one only if it is grounded in the user's own words: every number appears whole, the subject is the user or someone they named, links and ids are dropped, and addresses, phone numbers and medications are always marked sensitive. on a synthetic adversarial extraction eval, precision went from 90.9% to 97.7% at 100% recall, with no third-party leakage.",
          },
          {
            title: "agent memory (lifecycle)",
            description:
              "facts are structured with deterministic supersession, so no model decides what is current, and the profile is built by code from those facts. a nightly pass checks them with code rules first and one llm pass after, with every change ledgered and revertible; facts decay unless used, except identity and health.",
          },
          {
            title: "memory recall debugging",
            description:
              "traced silent memory-recall failures from per-turn traces to three causes: a misleading timeout log, cold connections to the embedding and rerank servers, and a time budget smaller than measured latency. fixed all three: log only real overruns, keep-alive connections, and budgets sized from measured latency.",
          },
          {
            title: "knowledge graph (postgres)",
            description:
              "built a knowledge graph inside postgres (recursive ctes over adjacency tables) instead of adding a graph database, checking org and visibility on every hop of the walk. walks stayed under 10 ms p95 on a synthetic 400k-edge graph (local benchmark); a planner misestimate on hub nodes made one walk take 3.2 s until i restructured the join (~2 ms). one access rule is shared by every read path, and a ci test fails when a new user-scoped table isn't covered by deletion.",
          },
          {
            title: "privacy (fail closed)",
            description:
              "secrets and ids are scrubbed before text reaches a model or a log, failing closed: 80/80 planted secrets caught and 0 false alarms across 732 clean samples (constructed test sets). traces carry ids and timings but no content, enforced by tests, and a privacy taint stops an agent repeating what it read to a wider audience.",
          },
          {
            title: "agent systems",
            description:
              "end-to-end project-scoped agents with self-recovering task execution, resilient data ingestion, privacy safeguards and observability.",
          },
          {
            title: "agentic model (qlora sft)",
            description:
              "built the eval before the model: simulated tools, scored on final state, with the scorer itself checked as a classifier (f1 0.81 → 0.98). qlora sft on qwen3-32b then took held-out task success from 18% to 42% (71 unseen simulated tasks, p = 2e-5, zero regressions). dpo, rft and grpo missed their bars or failed to transfer, and an untrained newer open model matched the reference model in the full agent loop, so further fine-tuning wasn't justified.",
            href: "/blog/post-training-an-agentic-llm",
          },
          {
            title: "synopsis model (lora)",
            description:
              "fine-tuned qwen3.5-4b with lora to write synopses and tags for long documents, on synthetic data distilled from an llm teacher: about 20 fine-tunes, with the base chosen in a blind bake-off (5 new bases and 2 references) and every model picked by blind llm-judge reads rather than dev loss. the 4b synopsis model cut hard factual errors from 28% to 11% against the earlier 2b (blind judge, synthetic documents).",
          },
          {
            title: "notes model (lora)",
            description:
              "added notes typed as fact, decision, action, change or open question, each pointing back to its source lines. three rounds of better data took planted false statements from 21 to 7 of 64; two code checks took it to 0/64 (in-sample). with its stored notes, an llm answered 93% of document questions correctly versus 56% without (llm judge, 120 questions, synthetic documents), though the final notes model still makes more errors per document than the earlier 4b.",
            href: "/blog/fine-tuning-small-models-to-take-notes",
          },
          {
            title: "entailment classifier (roberta)",
            description:
              "fine-tuned roberta-large-mnli (355m) as an entailment-style classifier from 90 labelled rows: 14/41 zero-shot to 40/41 on a sealed set, level with an llm baseline at 39/41 (mcnemar p = 1.0). a blind llm relabel then overturned 9 of the 41 labels, so i treated the score as an internal-consistency check, not proof.",
            href: "/blog/fine-tuning-an-nli-encoder-as-a-classifier",
          },
          {
            title: "slide-design model (moe lora)",
            description:
              "fine-tuned qwen3.6-35b-a3b (moe, ~3b active) with lora to lay out slides as editable html (sft and dpo). best-of-n with a deterministic layout verifier cut held-out failures from 8 to 0 (n = 14) without retraining, and the real defect turned out to be in the prompt contract.",
            href: "/blog/post-training-a-slide-design-model",
          },
          {
            title: "evals (pre-registered)",
            description:
              "ran pre-registered evals judged blind by llm readers: sealed answer keys, planted controls the readers had to catch, and paired bootstrap confidence intervals (agreement between ai readers κ 0.72–0.97). reading whole documents instead of only the first part took late-fact recall from 1% to 32% (80 synthetic documents, p = 1.5e-11).",
          },
          {
            title: "task suggestion (internal evals)",
            description:
              "improved task suggestion accuracy from 68% to 93% in internal evaluations.",
          },
          {
            title: "inference (fp8)",
            description:
              "fp8-quantized a 4b hybrid linear-attention model inside a pre-set llm-judge bar (+1.7 pts on a 5-point scale against a +5 limit). modelled decode cost from weights, kv-cache and recurrent-state traffic over memory bandwidth; fitted on one measured point, it ran 16–28% pessimistic on new hardware and ruled out a cheaper gpu before any benchmark.",
          },
          {
            title: "inference (shared gpu)",
            description:
              "served a 4b llm on the same gpu as latency-sensitive models. the first load test failed — foreground latency ran 5.5× idle under llm load — so i capped the llm's concurrent slots from 12 to 4 until foreground latency was back to about 1× idle.",
          },
          {
            title: "serving costs (self-hosted)",
            description:
              "self-hosted model serving plus embedding and reranking infrastructure, with fp8 quantization and gpu resource optimization, cut model serving costs by 32%.",
          },
        ],
      },
    ],
  },
  {
    id: 0,
    company: "promptanim",
    website: "https://promptanim.com/",
    stacks: [
      "manim",
      "elevenlabs",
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
        period: "jul 2025 - apr 2026",
        type: "full time, remote",
        description:
          "built the end-to-end ai video generation pipeline behind an animation product: programmatic animation and synchronized narration, plus the llm, data and retrieval layers around it. 280K+ videos across 14+ languages.",
        details: [
          {
            title: "video pipeline (manim + tts)",
            description:
              "built the original generation pipeline: manim scene code rendered into animation, elevenlabs tts narration, 16:9 and 9:16 output, 14+ languages. a question in, a narrated video out in under two minutes; the platform shipped 280K+ videos.",
          },
          {
            title: "generation orchestration (routing)",
            description:
              "a multi-stage pipeline with model routing, tool calling and async execution: routing picks a model per stage instead of one model for everything, and async tasks let rendering, narration and retrieval overlap instead of running as one blocking chain.",
          },
          {
            title: "language rollout (14+)",
            description:
              "one composition path for every language, not a fork per locale: adding a language changed the narration and the text, and the animation came from the same pipeline.",
          },
          {
            title: "fine-tuning data (sft + dpo)",
            description:
              "built sft and dpo datasets on unsloth across 13 subjects, curated per subject so domain fine-tuning stayed scoped rather than pooled.",
          },
          {
            title: "retrieval (contextual rag)",
            description:
              "rag over lesson notes, transcripts and textbook sections, with contextual retrieval so each chunk carries its surrounding lesson rather than standing alone.",
          },
        ],
      },
    ],
  },
];
