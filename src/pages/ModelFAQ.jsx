import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ExternalLink, HelpCircle, Search } from 'lucide-react';
import { Breadcrumbs, SiteFooter, SiteHeader } from '../components/Layout';
import { REPO_URL, getCanonicalUrl, getModelBySlugOrId, getModelPath } from '../data/models';
import { applyPageSEO, buildBreadcrumbSchema } from '../lib/seo';

const TOPICS = ['All', 'Getting Started', 'Selection', 'Deployment', 'Licensing', 'Roadmap'];

const FAQS = [
  {
    id: 'how-to-choose',
    topic: 'Selection',
    question: 'How do I choose the right model for my project?',
    answer:
      'Start with your primary bottleneck rather than parameter count:\n\n• Code & API orchestration: Try StarCoder2 or Gorilla.\n• Enterprise RAG & SQL: Evaluate Command R+, DBRX, or Arctic.\n• Research & transparency: Pick AI2 OLMo 7B, AI2 OLMoE, or EleutherAI Pythia.\n• Non-English workloads: Compare Yi-Lightning, Exaone, or Aya 23.\n• Edge & consumer hardware: Start with Danube 3 (1.8B), Phi-3-Vision, or Phi-3.5 MoE.\n• Long-context or novel architectures: Explore Jamba (256K context hybrid).',
    relatedModels: ['starcoder2', 'gorilla', 'command-r', 'dbrx', 'ai2-olmo-7b', 'jamba'],
  },
  {
    id: 'what-underrated',
    topic: 'Getting Started',
    question: 'What does "underrated" actually mean?',
    answer:
      'By "underrated," we mean models that deliver exceptional quality, innovation, or value but lack mainstream recognition:\n\n• Performance: Strong benchmark results that fly under the radar compared to household names.\n• Specialization: Excelling in one domain (code, SQL, RAG, multilingual) where larger generalists underperform.\n• Cost-Effectiveness: Smaller models delivering strong quality at a fraction of API or compute costs.\n• Innovation: Novel architectures or open training pipelines worth studying and building on.\n\nWe exclude proprietary-only models so developers can focus on alternatives they can inspect, fine-tune, or self-host.',
    relatedModels: ['ai2-olmo-7b', 'dbrx', 'jamba'],
  },
  {
    id: 'how-selected',
    topic: 'Selection',
    question: 'How do you select which models to include?',
    answer:
      'Every model passes five filters:\n\n1. Technical Innovation: Novel architecture, efficiency technique, or specialized capability.\n2. Open Transparency: Open weights, code, and methodology (or transparent enterprise practices).\n3. Real-World Performance: Credible published benchmarks and practical inference speed.\n4. Deployment Viability: Runnable via Hugging Face Transformers, CLI tools, or accessible APIs.\n5. Overlooked Potential: Underrepresented relative to its strengths.\n\nSee the Methodology page for the full curation framework and bias disclosures.',
    relatedModels: ['llm360-k2', 'crystalcoder'],
  },
  {
    id: 'when-updated',
    topic: 'Getting Started',
    question: 'How often is the directory updated?',
    answer:
      'The Atlas is refreshed quarterly as new open models ship and benchmarks evolve. We track new innovative releases, updated evaluation results, link health, and deployment snippet accuracy.',
    relatedModels: [],
  },
  {
    id: 'run-locally',
    topic: 'Deployment',
    question: 'Can I run these models locally on my computer?',
    answer:
      'Most models in the Atlas can run locally depending on your hardware:\n\n• Consumer GPU (RTX 4090 / 4080): Most 7B–13B models run smoothly.\n• Modest GPU (RTX 3090 / A40): 7B models natively or 13B–70B models quantized.\n• CPU-only / Edge: Quantized small models (like Danube 3 or Phi-3.5 MoE) via llama.cpp or Ollama.\n\nEach model page includes copy-paste starter code for Python Transformers or hosted APIs.',
    relatedModels: ['danube-3', 'phi-3-5-moe', 'stable-lm-2'],
  },
  {
    id: 'cost-comparison',
    topic: 'Selection',
    question: 'How do these compare to OpenAI/Anthropic APIs?',
    answer:
      'Hosted frontier APIs charge per token, whereas self-hosted open models trade upfront infrastructure for predictable costs, privacy, and customization:\n\n• Self-hosted inference: Control your latency, data residency, and fine-tuning.\n• Smaller & specialized: A 7B–15B specialist often matches or beats larger generalists on narrow tasks like SQL or function calling.\n• Trade-off: For low-volume prototypes, hosted APIs are faster to start with; for steady production traffic, open models can reduce cost substantially.',
    relatedModels: ['granite-3', 'command-r', 'arctic'],
  },
  {
    id: 'deployment-options',
    topic: 'Deployment',
    question: 'What deployment options are available?',
    answer:
      'Models support three common deployment paths:\n\n1. Local Inference: Hugging Face Transformers, Ollama, llama.cpp.\n2. Self-Hosted Cloud: vLLM, Ray Serve, or GPU containers on AWS, GCP, or Azure.\n3. Managed APIs: Official provider endpoints (Cohere, NVIDIA NIM, Databricks, etc.) or open inference hosts.\n\nChoose based on latency targets, compliance requirements, and team ops capacity.',
    relatedModels: ['command-r', 'nemotron-4', 'dbrx'],
  },
  {
    id: 'commercial-use',
    topic: 'Licensing',
    question: 'Can I use these models commercially?',
    answer:
      'Many models carry permissive licenses (MIT, Apache 2.0, OpenRAIL), while some enterprise or regional models include custom terms. Always review the official model card license before shipping to production.',
    relatedModels: ['starcoder2', 'ai2-olmo-7b', 'granite-3'],
  },
  {
    id: 'different-models',
    topic: 'Selection',
    question: "What's the difference between Research, Enterprise, and Code models?",
    answer:
      'Our six categories organize models by primary strength:\n\n• Research: Transparent training data, checkpoints, and weights for scientific study.\n• Enterprise: Production-ready models focused on RAG, SQL, tool use, and business workflows.\n• Code: Specialized for programming, repository understanding, and API orchestration.\n• Multilingual: Strong performance across non-English and low-resource languages.\n• Edge: Compact models designed for mobile, local, or low-latency environments.\n• Novel: Experimental architectures like Mamba-Transformer hybrids and omni-multimodal models.',
    relatedModels: ['eleutherai-pythia', 'dbrx', 'starcoder2', 'aya-23', 'danube-3', 'jamba'],
  },
  {
    id: 'license-attribution',
    topic: 'Licensing',
    question: 'Do I need to attribute or cite these models?',
    answer:
      'Attribution depends on the license. MIT and Apache 2.0 require retaining license notices, OpenRAIL variants include use-based provisions, and academic models like OLMo and Pythia request citations in published work. Always link the official model card or paper.',
    relatedModels: ['ai2-olmo-7b', 'eleutherai-pythia'],
  },
  {
    id: 'fine-tune',
    topic: 'Deployment',
    question: 'Can I fine-tune these models on my data?',
    answer:
      'Yes—open-weight models support LoRA/QLoRA parameter-efficient fine-tuning via PEFT, as well as full fine-tuning when compute allows. Fine-tuning a compact 7B–12B model on clean domain data frequently outperforms prompting a much larger generalist.',
    relatedModels: ['mpt-7b', 'map-neo', 'stable-lm-2'],
  },
  {
    id: 'offline-use',
    topic: 'Deployment',
    question: 'Can I use these models without internet?',
    answer:
      'Yes. Once you download model weights locally (typically 2GB–70GB depending on size and quantization), inference runs fully offline with zero external API calls. Models like Danube 3 and Phi-3-Vision are well suited for offline setups.',
    relatedModels: ['danube-3', 'phi-3-vision'],
  },
  {
    id: 'vs-huggingface',
    topic: 'Getting Started',
    question: 'How is this different from just browsing Hugging Face?',
    answer:
      'Hugging Face is the full ecosystem repository with hundreds of thousands of checkpoints. Underrated AI Atlas is a curated shortlist of 30 standout models organized by practical category, with transparent selection criteria and quick-start snippets.',
    relatedModels: ['ai2-olmoe', 'exaone', 'vikhr'],
  },
  {
    id: 'benchmark-trust',
    topic: 'Selection',
    question: 'How much should I trust the benchmarks?',
    answer:
      'Treat public leaderboards (MMLU, HumanEval, GSM8K, Arena) as directional signals rather than definitive rankings. Always run a small evaluation on your own prompts, languages, and latency targets before deploying.',
    relatedModels: ['yi-lightning', 'orca-2'],
  },
  {
    id: 'future-plans',
    topic: 'Roadmap',
    question: "What's planned for Underrated AI Atlas?",
    answer:
      'Upcoming phases include deep "Why Underrated?" category guides, side-by-side comparison matrices, reproducible hardware benchmarks, real-world deployment case studies, and expanding the catalog toward 50+ curated models.',
    relatedModels: [],
  },
  {
    id: 'suggest-model',
    topic: 'Roadmap',
    question: 'How can I suggest a model for inclusion?',
    answer:
      'Open an issue on our GitHub repository or use the feedback form on the About page. Share the model name, official link, why it is underrated, available benchmarks, license, and deployment options.',
    relatedModels: [],
  },
];

function resolveRelatedModel(slugCandidate) {
  return (
    getModelBySlugOrId(slugCandidate) ||
    getModelBySlugOrId(slugCandidate.replace(/-$/g, '')) ||
    null
  );
}

export default function ModelFAQ() {
  const [expandedFAQ, setExpandedFAQ] = useState(FAQS[0].id);
  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState('All');

  useEffect(() => {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ];
    applyPageSEO({
      title: 'Frequently Asked Questions | Underrated AI Atlas',
      description:
        'Searchable FAQs about Underrated AI Atlas: how to choose an underrated AI model, deploy locally, evaluate benchmarks, and check commercial licensing.',
      path: '/faq',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'FAQPage',
            url: getCanonicalUrl('/faq'),
            mainEntity: FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
          buildBreadcrumbSchema(breadcrumbs),
        ],
      },
    });
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((faq) => {
      const matchesTopic = activeTopic === 'All' || faq.topic === activeTopic;
      const matchesQuery =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.topic.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [query, activeTopic]);

  const toggleFAQ = (id) => {
    setExpandedFAQ((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-900 font-sans">
      <SiteHeader />

      <main className="max-w-4xl mx-auto px-6 py-8 md:px-12">
        <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'FAQ' }]} />

        <section className="mb-10">
          <div className="inline-flex items-center gap-2 bg-white border border-stone-200 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-stone-600 mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Knowledge Base
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-stone-600 max-w-2xl">
            Answers on choosing the right model, local and cloud deployment, licensing, and how we curate Underrated AI Atlas.
          </p>
        </section>

        <section className="mb-8 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., local, license, RAG, benchmarks)..."
              aria-label="Search FAQs"
              className="w-full bg-white border border-stone-200 rounded-full py-3 pl-11 pr-4 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-stone-900 transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                  activeTopic === topic
                    ? 'bg-stone-900 text-white'
                    : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
                }`}
              >
                {topic}
              </button>
            ))}
            <span className="ml-auto text-xs text-stone-500">
              {filteredFaqs.length} {filteredFaqs.length === 1 ? 'question' : 'questions'}
            </span>
          </div>
        </section>

        <section className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-3xl p-10 text-center">
              <p className="font-semibold text-stone-900 mb-2">No matching questions found.</p>
              <p className="text-sm text-stone-600 mb-4">Try another keyword or clear your topic filter.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveTopic('All');
                }}
                className="rounded-full bg-stone-900 text-white px-5 py-2 text-sm font-semibold hover:bg-stone-700 transition"
              >
                Reset search
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = expandedFAQ === faq.id;
              const linkedModels = (faq.relatedModels || [])
                .map(resolveRelatedModel)
                .filter(Boolean);
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:border-stone-400 transition"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full p-5 md:p-6 flex items-start justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-stone-400 mb-1">
                        {faq.topic}
                      </span>
                      <h2 className="text-base md:text-lg font-bold text-stone-900">{faq.question}</h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-stone-500 flex-shrink-0 mt-1 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 md:px-6 border-t border-stone-100 pt-4 text-stone-700 text-sm md:text-base leading-relaxed space-y-4">
                      <div className="whitespace-pre-wrap">{faq.answer}</div>
                      {linkedModels.length > 0 && (
                        <div className="pt-3 border-t border-stone-100">
                          <div className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">
                            Related Models
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {linkedModels.map((model) => (
                              <Link
                                key={model.id}
                                to={getModelPath(model)}
                                className="inline-flex items-center gap-1.5 bg-stone-100 hover:bg-stone-900 hover:text-white text-stone-800 px-3 py-1 rounded-full text-xs font-semibold transition"
                              >
                                {model.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>

        <section className="mt-14 bg-white border border-stone-200 rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-black tracking-tight mb-2">Still have questions?</h2>
          <p className="text-stone-600 mb-6">
            Explore the full model catalog, read our curation methodology, or open a GitHub issue.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/models"
              className="rounded-full bg-stone-900 text-white px-5 py-2.5 text-sm font-semibold hover:bg-stone-700 transition"
            >
              Browse All Models
            </Link>
            <Link
              to="/methodology"
              className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:border-stone-400 transition"
            >
              Read Methodology
            </Link>
            <a
              href={`${REPO_URL}/issues`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:border-stone-400 transition"
            >
              GitHub Issues <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
