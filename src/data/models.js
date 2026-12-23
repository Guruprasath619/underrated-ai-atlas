import {
  FlaskConical,
  Building2,
  TerminalSquare,
  Languages,
  Cpu,
  Dna,
  Box,
} from 'lucide-react';

export const SITE_URL = 'https://guruprasath619.github.io/underrated-ai-atlas';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`;
export const REPO_URL = 'https://github.com/Guruprasath619/underrated-ai-atlas';

export const categories = [
  {
    id: 'All',
    slug: 'all',
    name: 'Index',
    label: 'All Models',
    icon: Box,
    color: 'bg-stone-800',
    text: 'text-stone-100',
    description:
      'Browse the complete curated index of 30 underrated open-source, enterprise, code, multilingual, edge, and novel architecture AI models with deployment snippets.',
  },
  {
    id: 'Research',
    slug: 'research',
    name: 'Research',
    label: 'Research Models',
    icon: FlaskConical,
    color: 'bg-[#ccff00]',
    text: 'text-stone-900',
    description:
      'Fully open-source research AI models with transparent training datasets, checkpoints, and weights for interpretability and reproducible science.',
  },
  {
    id: 'Enterprise',
    slug: 'enterprise',
    name: 'Enterprise',
    label: 'Enterprise Models',
    icon: Building2,
    color: 'bg-[#2563eb]',
    text: 'text-white',
    description:
      'Production-ready enterprise LLMs optimized for RAG, SQL generation, multi-step tool use, reward modeling, and cost-efficient business deployment.',
  },
  {
    id: 'Code',
    slug: 'code',
    name: 'Code',
    label: 'Code Models',
    icon: TerminalSquare,
    color: 'bg-[#ff4d4d]',
    text: 'text-white',
    description:
      'Specialized open code generation and API orchestration models trained for software engineering, function calling, and long-context repository tasks.',
  },
  {
    id: 'Multilingual',
    slug: 'multilingual',
    name: 'Global',
    label: 'Multilingual Models',
    icon: Languages,
    color: 'bg-[#a855f7]',
    text: 'text-white',
    description:
      'Multilingual LLMs delivering deep localization across Chinese, Korean, Russian, and 20+ global languages beyond English-centric benchmarks.',
  },
  {
    id: 'Edge',
    slug: 'edge',
    name: 'Edge',
    label: 'Edge Models',
    icon: Cpu,
    color: 'bg-[#f97316]',
    text: 'text-white',
    description:
      'Compact, efficient AI models designed for on-device, consumer GPU, mobile, and low-latency inference without sacrificing reasoning quality.',
  },
  {
    id: 'Novel',
    slug: 'novel',
    name: 'Novel',
    label: 'Novel Architecture Models',
    icon: Dna,
    color: 'bg-[#14b8a6]',
    text: 'text-white',
    description:
      'Next-generation AI architectures beyond standard transformers, including Mamba-Transformer hybrids and independent omni-multimodal models.',
  },
];

export const filterableCategories = categories.filter((c) => c.id !== 'All');

export const aiModels = [
  { id: 1, name: 'AI2 OLMo 7B', category: 'Research', params: '7B', desc: 'Fully open model from the Allen Institute—open training data, code, logs, and weights.', tags: ['Open Data', 'Science'], platform: 'Allen AI', link: 'https://allenai.org', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("allenai/OLMo-7B-hf")\ntokenizer = AutoTokenizer.from_pretrained("allenai/OLMo-7B-hf")\ntext = tokenizer("Explain model transparency.", return_tensors="pt")\noutput = model.generate(**text, max_new_tokens=120)' },
  { id: 2, name: 'AI2 OLMoE', category: 'Research', params: '64B / 7B Act', desc: 'A Mixture of Experts version of OLMo. Strong efficiency and performance with total training transparency.', tags: ['MoE', 'Open Weight'], platform: 'Allen AI', link: 'https://allenai.org', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("allenai/OLMoE-1B-7B-0924")\ntokenizer = AutoTokenizer.from_pretrained("allenai/OLMoE-1B-7B-0924")' },
  { id: 3, name: 'EleutherAI Pythia', category: 'Research', params: '12B', desc: 'Designed for interpretability research, with multiple checkpoints across training.', tags: ['Interpretability'], platform: 'EleutherAI', link: 'https://www.eleuther.ai/', accessType: 'python', code: 'from transformers import AutoModelForCausalLM, AutoTokenizer\nmodel = AutoModelForCausalLM.from_pretrained("EleutherAI/pythia-12b")\ntokenizer = AutoTokenizer.from_pretrained("EleutherAI/pythia-12b")' },
  { id: 4, name: 'LLM360 K2', category: 'Research', params: '65B', desc: 'A 65B model with fully open-source datasets and training logs. Rare large-scale transparency.', tags: ['Logs Open'], platform: 'LLM360', link: 'https://llm360.ai/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("llm360/CrystalCoder")\n# swap with the specific K2 repo when using the exact model card' },
  { id: 5, name: 'CrystalCoder', category: 'Research', params: '7B', desc: 'A code model released with full training transparency, completely open.', tags: ['Code'], platform: 'LLM360 Hub', link: 'https://huggingface.co/LLM360', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("LLM360/CrystalCoder")' },
  { id: 6, name: 'Map-Neo', category: 'Research', params: '7B', desc: 'A fully open bilingual English-Chinese model, trained on 4.2T clean tokens.', tags: ['Bilingual'], platform: 'Hugging Face', link: 'https://huggingface.co/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("m-a-p/map-neo-7b")' },
  { id: 7, name: 'BLOOM', category: 'Research', params: '176B', desc: 'The first truly massive multilingual open model (46 languages).', tags: ['Massive', '46 Languages'], platform: 'Hugging Face', link: 'https://huggingface.co/bigscience/mt0-small', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("bigscience/mt0-small")' },

  { id: 8, name: 'Command R+', category: 'Enterprise', params: '104B', desc: 'Best-in-class for RAG, multi-step tool use, and multilingual summarization.', tags: ['RAG', 'Tool Use'], platform: 'Cohere', link: 'https://cohere.com', accessType: 'api', code: 'import requests\nurl = "https://api.cohere.com/v1/chat"\nheaders = {"Authorization": "Bearer YOUR_API_KEY"}\nbody = {"message": "Summarize this RAG dataset."}' },
  { id: 9, name: 'DBRX', category: 'Enterprise', params: '132B / 36B Act', desc: 'A fine-grained MoE built for coding, SQL, and reasoning. Open-weight.', tags: ['SQL', 'MoE'], platform: 'Databricks', link: 'https://www.databricks.com/', accessType: 'python', code: 'from transformers import AutoModelForCausalLM, AutoTokenizer\nmodel = AutoModelForCausalLM.from_pretrained("databricks/dbrx-instruct")' },
  { id: 10, name: 'Arctic', category: 'Enterprise', params: '480B / 17B Act', desc: 'A dense-MoE hybrid optimized for enterprise SQL generation and instruction-following.', tags: ['Enterprise', 'SQL'], platform: 'Snowflake', link: 'https://www.snowflake.com/', accessType: 'api', code: 'import requests\n# Example: call the hosted model endpoint or inference gateway' },
  { id: 11, name: 'Nemotron-4', category: 'Enterprise', params: '340B', desc: 'Released as a reward model and synthetic data generator.', tags: ['Reward Model'], platform: 'NVIDIA NIM', link: 'https://www.nvidia.com/en-us/ai-data-science/nim/', accessType: 'api', code: 'import requests\nresponse = requests.post("https://integrate.api.nvidia.com/v1/chat/completions", json={"messages": [{"role": "user", "content": "Generate synthetic evaluation data."}]})' },
  { id: 12, name: 'Granite 3', category: 'Enterprise', params: '8B, 20B', desc: 'Open-source models purpose-built for business. Small footprint, strong on benchmarks.', tags: ['Business'], platform: 'IBM', link: 'https://www.ibm.com/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("ibm-granite/granite-3.0-8b-instruct")' },
  { id: 13, name: 'XGen', category: 'Enterprise', params: '7B', desc: 'Early mover in long-context models (8K) trained with a unique staged data recipe.', tags: ['Long Context'], platform: 'Salesforce', link: 'https://www.salesforce.com/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("Salesforce/xgen-7b-8k-base")' },

  { id: 14, name: 'StarCoder2', category: 'Code', params: '15B', desc: 'A completely open code model trained on the Software Heritage archive.', tags: ['Software Heritage'], platform: 'Hugging Face', link: 'https://huggingface.co/bigcode/starcoder2-15b', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("bigcode/starcoder2-15b")' },
  { id: 15, name: 'MPT-30B', category: 'Code', params: '30B', desc: 'One of the first open models with an 8K context length.', tags: ['Doc QA'], platform: 'MosaicML', link: 'https://www.mosaicml.com/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("mosaicml/mpt-30b")' },
  { id: 16, name: 'MPT-7B', category: 'Code', params: '7B', desc: 'Smaller version trained on a mix of code and prose; highly customizable.', tags: ['Mixed Data'], platform: 'MosaicML', link: 'https://www.mosaicml.com/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("mosaicml/mpt-7b")' },
  { id: 17, name: 'Gorilla', category: 'Code', params: '7B', desc: 'Specializes in function calling and API orchestration.', tags: ['API Orchestration'], platform: 'Berkeley', link: 'https://gorilla.cs.berkeley.edu/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("gorilla-llm/gorilla-7b")' },

  { id: 18, name: 'Yi-Lightning', category: 'Multilingual', params: 'MoE', desc: 'A MoE model that ranks near the top of the Arena. Top-tier in Chinese and English.', tags: ['Bilingual'], platform: '01.AI', link: 'https://01.ai/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("01-ai/Yi-Lightning")' },
  { id: 19, name: 'Exaone', category: 'Multilingual', params: '8B', desc: "LG AI Research's bilingual Korean-English model. Strong on Korean benchmarks.", tags: ['Korean-English'], platform: 'Hugging Face', link: 'https://huggingface.co/LGAI-EXAONE', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct")' },
  { id: 20, name: 'Vikhr', category: 'Multilingual', params: '7B', desc: 'Open Russian-oriented model with solid performance on Russian generation.', tags: ['Russian'], platform: 'Hugging Face', link: 'https://huggingface.co/Vikhrmodels', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("Vikhrmodels/Vikhr-7B-instruct")' },
  { id: 21, name: 'Aya 23', category: 'Multilingual', params: '35B', desc: 'Covers 23 languages with deep localisation. Purpose-built for translation.', tags: ['23 Languages'], platform: 'Cohere', link: 'https://cohere.com', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("CohereForAI/aya-23-35B")' },
  { id: 22, name: 'BLOOMChat', category: 'Multilingual', params: '176B', desc: 'A fine-tuned version of BLOOM optimised for chat across 6 languages.', tags: ['Chat'], platform: 'Hugging Face', link: 'https://huggingface.co/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("bigscience/mt0-small")' },

  { id: 23, name: 'Phi-3.5 MoE', category: 'Edge', params: '6.6B Act', desc: 'A tiny MoE model that rivals much larger ones on reasoning and math.', tags: ['On-Device'], platform: 'Microsoft', link: 'https://www.microsoft.com/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("microsoft/Phi-3.5-mini-instruct")' },
  { id: 24, name: 'Phi-3-Vision', category: 'Edge', params: '4.2B', desc: 'Combines vision and text reasoning at a small size; superb at document understanding.', tags: ['Vision'], platform: 'Microsoft', link: 'https://www.microsoft.com/', accessType: 'python', code: 'from transformers import AutoProcessor, AutoModelForImageTextToText\nprocessor = AutoProcessor.from_pretrained("microsoft/Phi-3-vision-128k-instruct")' },
  { id: 25, name: 'Stable LM 2', category: 'Edge', params: '12B', desc: 'A compact open model with strong commonsense reasoning and dialogue.', tags: ['Commonsense'], platform: 'Stability AI', link: 'https://stability.ai/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("stabilityai/stablelm-2-12b")' },
  { id: 26, name: 'Danube 3', category: 'Edge', params: '1.8B', desc: 'Extremely compact and tuned for edge deployment. Great for private QA.', tags: ['Micro'], platform: 'H2O.ai', link: 'https://h2o.ai/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("h2oai/h2o-danube3-1.8b-chat")' },
  { id: 27, name: 'Cerebras-GPT', category: 'Edge', params: '13B', desc: 'Trained with a highly efficient scaling recipe.', tags: ['Lightweight'], platform: 'Cerebras', link: 'https://www.cerebras.ai/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("cerebras/Cerebras-GPT-13B")' },
  { id: 28, name: 'Orca 2', category: 'Edge', params: '13B', desc: 'Built using advanced synthetic data, shows chain-of-thought reasoning.', tags: ['CoT'], platform: 'Microsoft', link: 'https://www.microsoft.com/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("microsoft/Orca-2-13b")' },

  { id: 29, name: 'Jamba', category: 'Novel', params: '12B Act', desc: 'The first production-grade Mamba-Transformer hybrid with a 256K context window.', tags: ['Mamba-Transformer'], platform: 'AI21', link: 'https://www.ai21.com/', accessType: 'python', code: 'from transformers import AutoTokenizer, AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained("ai21labs/AI21-Jamba")' },
  { id: 30, name: 'Reka Core', category: 'Novel', params: 'Multi', desc: 'A multimodal model (text, image, video, audio) from an independent lab.', tags: ['Omni-Multimodal'], platform: 'Reka', link: 'https://www.reka.ai/', accessType: 'python', code: 'from transformers import AutoProcessor, AutoModelForVision2Seq\n# Use your local Reka model checkpoint or hosted endpoint' },
];

export const slugify = (value = '') =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const getCategoryConfig = (categoryId) =>
  categories.find((c) => c.id === categoryId) || categories[0];

export const getCategoryBySlug = (categorySlug = '') => {
  const normalized = slugify(categorySlug);
  return categories.find(
    (c) =>
      c.slug === normalized ||
      slugify(c.id) === normalized ||
      slugify(c.name) === normalized
  );
};

export const getModelBySlugOrId = (slugOrId = '') => {
  const normalized = slugify(slugOrId);
  return aiModels.find(
    (entry) => slugify(entry.name) === normalized || String(entry.id) === String(slugOrId)
  );
};

export const getModelPath = (model) => `/models/${slugify(model.name)}`;

export const getCategoryPath = (categoryOrId) => {
  const config =
    typeof categoryOrId === 'string'
      ? categories.find((c) => c.id === categoryOrId) || getCategoryBySlug(categoryOrId)
      : categoryOrId;
  if (!config || config.id === 'All') return '/models';
  return `/category/${config.slug}`;
};

export const getCanonicalUrl = (pathname = '/') => {
  if (!pathname || pathname === '/') return `${SITE_URL}/`;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
};

export const parseParamSize = (params = '') => {
  const match = String(params).match(/(\d+(?:\.\d+)?)\s*B/i);
  return match ? Number.parseFloat(match[1]) : 0;
};
