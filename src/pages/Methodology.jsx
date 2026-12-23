import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BarChart3, CheckCircle2, ChevronDown, Scale, Zap } from 'lucide-react';
import { Breadcrumbs, SiteFooter, SiteHeader } from '../components/Layout';
import { aiModels, getCanonicalUrl } from '../data/models';
import { applyPageSEO, buildBreadcrumbSchema } from '../lib/seo';

const CRITERIA = [
  {
    id: 'innovation',
    title: 'Technical Innovation',
    icon: Zap,
    accent: 'bg-[#ccff00] text-stone-900',
    intro: 'Models must demonstrate genuine innovation in one or more areas:',
    points: [
      { label: 'Novel Architecture', text: 'Mamba state-space hybrids, fine-grained MoE, or other structural breakthroughs.' },
      { label: 'Efficiency Innovation', text: 'Strong speed, memory efficiency, or performance per active parameter.' },
      { label: 'Specialization', text: 'Purpose-built excellence for code, SQL, RAG, multilingual, or function calling.' },
      { label: 'Training Methodology', text: 'Distinct approaches to dataset curation, synthetic data, or checkpoint transparency.' },
    ],
    note: 'Excluded: incremental fine-tunes or minor wrapper releases without technical differentiation.',
  },
  {
    id: 'transparency',
    title: 'Open Transparency',
    icon: Award,
    accent: 'bg-[#2563eb] text-white',
    intro: 'We prioritize models the community can inspect, reproduce, and build upon:',
    points: [
      { label: 'Open Weights', text: 'Available via Hugging Face, GitHub, or official direct distribution.' },
      { label: 'Open Source Code', text: 'Reproducible inference, evaluation, or training code where disclosed.' },
      { label: 'Data Documentation', text: 'Dataset composition, filtering, and methodology described clearly.' },
      { label: 'Technical Reports', text: 'Peer-reviewed papers or detailed public release documentation.' },
    ],
    note: 'Enterprise models may offer hosted APIs alongside open or partially disclosed research artifacts.',
  },
  {
    id: 'performance',
    title: 'Real-World Performance',
    icon: BarChart3,
    accent: 'bg-[#ff4d4d] text-white',
    intro: 'Evaluation emphasizes practical practitioner metrics alongside leaderboards:',
    points: [
      { label: 'Standard Benchmarks', text: 'Official reports, OpenCompass, LMArena, HumanEval, GSM8K, and domain suites.' },
      { label: 'Inference Speed', text: 'Throughput and latency characteristics across cloud, consumer GPU, and CPU targets.' },
      { label: 'Memory Efficiency', text: 'VRAM footprint and compatibility with 4-bit/8-bit quantization.' },
      { label: 'Task Excellence', text: 'Real-world reliability for RAG faithfulness, SQL accuracy, and multilingual quality.' },
    ],
    note: 'Always run a small domain-specific evaluation on your own prompts before production deployment.',
  },
  {
    id: 'deployment',
    title: 'Deployment Viability',
    icon: Zap,
    accent: 'bg-[#a855f7] text-white',
    intro: 'Listed models must have a practical path from discovery to running code:',
    points: [
      { label: 'Local & Self-Hosted Support', text: 'Compatible with Hugging Face Transformers, vLLM, Ollama, or llama.cpp.' },
      { label: 'Quantization Paths', text: 'Community or official GGUF / bitsandbytes / AWQ formats where applicable.' },
      { label: 'API Accessibility', text: 'Clear official endpoints when hosted inference is the primary option.' },
      { label: 'Starter Snippets', text: 'Every model page includes copy-paste starter code and an official link.' },
    ],
    note: null,
  },
  {
    id: 'overlooked',
    title: 'Overlooked Potential',
    icon: Award,
    accent: 'bg-[#f97316] text-white',
    intro: 'The core filter of Underrated AI Atlas:',
    points: [
      { label: 'Attention Gap', text: 'Strong capability without mainstream press saturation.' },
      { label: 'Niche Strength', text: 'Outperforms larger generalists on specific workloads.' },
      { label: 'Cost-Benefit Ratio', text: 'High task quality relative to footprint and serving cost.' },
      { label: 'Independent Labs', text: 'Highlights open collectives, research institutes, and emerging teams.' },
    ],
    note: null,
  },
];

export default function Methodology() {
  const [expandedSection, setExpandedSection] = useState('innovation');

  useEffect(() => {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Methodology', path: '/methodology' },
    ];
    applyPageSEO({
      title: 'Methodology | Underrated AI Atlas',
      description:
        'How Underrated AI Atlas selects, evaluates, and updates its curated catalog of underrated AI models—including criteria, sources, and bias transparency.',
      path: '/methodology',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'TechArticle',
            headline: 'Underrated AI Atlas Curation Methodology',
            url: getCanonicalUrl('/methodology'),
            description:
              'Selection criteria, benchmark sources, update cadence, and transparency around potential biases.',
          },
          buildBreadcrumbSchema(breadcrumbs),
        ],
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-900 font-sans">
      <SiteHeader />

      <main className="max-w-4xl mx-auto px-6 py-8 md:px-12">
        <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'Methodology' }]} />

        <section className="mb-10">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-4">
            Our Methodology
          </h1>
          <p className="text-lg text-stone-600 max-w-2xl">
            How we select, evaluate, and maintain our catalog of {aiModels.length} curated underrated AI models (expanding toward 50+) with openness and rigor.
          </p>
        </section>

        <section className="mb-10 bg-white border border-stone-200 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-2">Selection Criteria & Evaluation Framework</h2>
          <p className="text-stone-600 leading-relaxed">
            Each model is reviewed against five weighted pillars balancing technical merit, transparency, real-world usefulness, practical deployability, and whether it is genuinely overlooked relative to mainstream options.
          </p>
        </section>

        <section className="space-y-3 mb-10">
          {CRITERIA.map((criterion) => {
            const Icon = criterion.icon;
            const isOpen = expandedSection === criterion.id;
            return (
              <div
                key={criterion.id}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:border-stone-400 transition"
              >
                <button
                  type="button"
                  onClick={() => setExpandedSection(isOpen ? null : criterion.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 md:p-6 flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 ${criterion.accent}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-stone-900">{criterion.title}</h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-6 md:px-6 border-t border-stone-100 pt-4 text-stone-700 space-y-4">
                    <p className="text-sm md:text-base">{criterion.intro}</p>
                    <ul className="space-y-2.5 text-sm md:text-base">
                      {criterion.points.map((point) => (
                        <li key={point.label} className="flex gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-stone-900 flex-shrink-0 mt-1" />
                          <span>
                            <strong>{point.label}:</strong> {point.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {criterion.note && (
                      <p className="text-xs md:text-sm text-stone-500 italic">{criterion.note}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        <section className="grid md:grid-cols-2 gap-4 mb-10">
          <div className="bg-white border border-stone-200 rounded-3xl p-6">
            <h2 className="text-xl font-bold mb-3">Benchmark Sources & Updates</h2>
            <ul className="space-y-2.5 text-sm text-stone-700">
              <li><strong>Update Frequency:</strong> Reviewed quarterly, with link and metadata checks as releases shift.</li>
              <li><strong>Sources:</strong> Official technical reports, Hugging Face model cards, OpenCompass, and LMArena.</li>
              <li><strong>Last Updated:</strong> December 2026.</li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 rounded-3xl p-6">
            <h2 className="text-xl font-bold mb-3">What We Don't Include</h2>
            <ul className="space-y-2.5 text-sm text-stone-700">
              <li>• Proprietary-only frontier models (GPT-4, Claude, Gemini)</li>
              <li>• Unmaintained projects with broken weights or links</li>
              <li>• Marginal fine-tunes without meaningful differentiation</li>
              <li>• Claims lacking published documentation or reproducible evals</li>
            </ul>
          </div>
        </section>

        <section className="mb-10 bg-white border border-stone-200 rounded-3xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#14b8a6] text-white flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Transparency & Potential Biases</h2>
              <p className="text-stone-700 text-sm md:text-base mb-3 leading-relaxed">
                Curating an "underrated" index inherently involves editorial judgment. We explicitly disclose known limitations:
              </p>
              <ul className="space-y-2 text-sm text-stone-700">
                <li><strong>English-Language Visibility Bias:</strong> Models with English papers and Hugging Face releases are easier to discover than strong regional models documented primarily in other languages.</li>
                <li><strong>Recency Lag:</strong> Quarterly refreshes mean brand-new breakthroughs may take time to appear, and older entries may be superseded before the next cycle.</li>
                <li><strong>Self-Reported Benchmarks:</strong> Until Phase 3 independent evaluations are published, benchmark context relies primarily on vendor papers and public leaderboards.</li>
                <li><strong>Subjective "Underrated" Threshold:</strong> Whether a model counts as overlooked depends on community awareness at the time of curation. Suggest additions or corrections anytime via our <Link to="/about#feedback" className="font-semibold underline underline-offset-4">feedback form</Link>.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-stone-900 text-white rounded-3xl p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold mb-1">Next Up: Phase 3 Research</h2>
            <p className="text-sm text-stone-300">
              Category deep-dives, comparison matrices, hardware benchmarks, and real-world case studies.
            </p>
          </div>
          <Link
            to="/models"
            className="rounded-full bg-[#ccff00] text-stone-900 px-5 py-2.5 text-sm font-bold hover:opacity-90 transition shrink-0 text-center"
          >
            Explore Models
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
