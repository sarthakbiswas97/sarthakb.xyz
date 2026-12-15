export interface Skill {
  id: string;
  title: string;
  items: string[];
}

export const skills: Skill[] = [
  {
    id: "ai-ml",
    title: "ai / ml",
    items: ["PyTorch", "Hugging Face", "TRL", "PEFT", "Unsloth", "LLM Post-Training", "Reinforcement Learning", "RAG"],
  },
  {
    id: "ml-systems",
    title: "ml systems",
    items: ["vLLM", "TEI", "ONNX Runtime", "MLflow", "Modal", "Tinker", "Quantization"],
  },
  {
    id: "engineering",
    title: "engineering",
    items: ["Python", "TypeScript", "SQL", "FastAPI", "PostgreSQL", "Qdrant", "Redis", "Hatchet", "Docker", "AWS/GCP"],
  },
];
