import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, ExternalLink, MessageSquare, Target, Users } from 'lucide-react';
import { Breadcrumbs, SiteFooter, SiteHeader } from '../components/Layout';
import { aiModels, REPO_URL, getCanonicalUrl } from '../data/models';
import { applyPageSEO, buildBreadcrumbSchema } from '../lib/seo';

export default function About() {
  const [name, setName] = useState('');
  const [feedbackType, setFeedbackType] = useState('Suggest a Model');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [issueUrl, setIssueUrl] = useState('');

  useEffect(() => {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ];
    applyPageSEO({
      title: 'About | Underrated AI Atlas',
      description:
        'Learn why Underrated AI Atlas exists, our mission to surface overlooked open-source and enterprise AI models, creator info, and how to submit feedback.',
      path: '/about',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            name: 'About Underrated AI Atlas',
            url: getCanonicalUrl('/about'),
            description:
              'Mission, curation philosophy, and community feedback for Underrated AI Atlas.',
          },
          buildBreadcrumbSchema(breadcrumbs),
        ],
      },
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Please enter your feedback or model suggestion before submitting.');
      return;
    }
    setError('');
    const title = `[${feedbackType}] ${name.trim() ? `from ${name.trim()}` : 'Atlas Feedback'}`;
    const body = [
      `**Type:** ${feedbackType}`,
      name.trim() ? `**Submitted by:** ${name.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    const url = `${REPO_URL}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    setIssueUrl(url);
  };

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-900 font-sans">
      <SiteHeader />

      <main className="max-w-4xl mx-auto px-6 py-8 md:px-12">
        <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'About' }]} />

        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-4">
            About Underrated AI Atlas
          </h1>
          <p className="text-lg text-stone-600 max-w-2xl">
            An interactive directory celebrating open-source and enterprise AI models that deliver real value outside the mainstream hype cycle.
          </p>
        </section>

        <section className="mb-10 bg-white border border-stone-200 rounded-3xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#ccff00] text-stone-900 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Our Mission</h2>
              <p className="text-stone-700 leading-relaxed">
                The mainstream AI landscape revolves around a handful of household names. Meanwhile, dozens of capable open-source and enterprise models—{aiModels.length} currently indexed in the Atlas and growing—offer standout efficiency, transparency, or domain specialization. Underrated AI Atlas surfaces these hidden gems so developers and researchers can pick the right model for the job, not just the most famous one.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5">Why This Exists</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                title: 'Discovery Bottleneck',
                desc: 'Finding the right model usually requires sifting through dozens of papers, model cards, and leaderboard threads.',
              },
              {
                title: 'Deployment Friction',
                desc: 'Even after picking a model, starter code is often scattered across repositories and outdated blog posts.',
              },
              {
                title: 'Narrow Benchmarks',
                desc: 'General leaderboards miss specialized strengths in SQL, RAG, code orchestration, multilingual quality, and edge footprint.',
              },
              {
                title: 'Cost Awareness',
                desc: 'Smaller open alternatives often match task quality at a fraction of commercial API spend while keeping data private.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-stone-200 rounded-2xl p-5">
                <h3 className="font-bold text-stone-900 mb-1.5">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 bg-white border border-stone-200 rounded-3xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-stone-900 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-3">Curation Philosophy</h2>
              <ul className="space-y-2.5 text-stone-700 text-sm md:text-base">
                <li><strong>Technical Innovation:</strong> Novel architectures (e.g., Mamba hybrids, fine-grained MoE) or efficiency breakthroughs.</li>
                <li><strong>Open Transparency:</strong> Preferring open weights, open code, and documented training pipelines.</li>
                <li><strong>Real-World Utility:</strong> Strong performance on practical developer tasks like SQL, RAG, coding, or edge inference.</li>
                <li><strong>Overlooked Potential:</strong> High capability relative to mainstream adoption or press coverage.</li>
              </ul>
              <Link
                to="/methodology"
                className="inline-flex items-center gap-1.5 mt-4 text-sm font-bold text-stone-900 underline underline-offset-4 hover:text-stone-600"
              >
                Read full methodology <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
            <Users className="w-5 h-5 text-stone-700" />
            Who This Is For & Creator
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white border border-stone-200 rounded-2xl p-5">
              <h3 className="font-bold mb-2">Built For</h3>
              <ul className="space-y-1.5 text-sm text-stone-600">
                <li>• ML researchers exploring transparent training & new architectures</li>
                <li>• Enterprise teams deploying RAG, SQL, and cost-controlled LLMs</li>
                <li>• Developers shipping code assistants and API agents</li>
                <li>• Builders targeting multilingual or edge/offline devices</li>
              </ul>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-bold mb-2">Created & Maintained By</h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  <strong>Guruprasath</strong> (@Guruprasath619) — building an open, MIT-licensed reference atlas in public with community contributions on GitHub.
                </p>
              </div>
              <a
                href="https://github.com/Guruprasath619"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-stone-900 hover:text-stone-600 transition"
              >
                github.com/Guruprasath619 <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        <section id="feedback" className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 scroll-mt-24">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare className="w-5 h-5 text-stone-700" />
            <h2 className="text-2xl font-bold">Contact & Feedback</h2>
          </div>
          <p className="text-sm text-stone-600 mb-6">
            Have a model suggestion, broken link report, or idea for the Atlas? Fill out the form below to generate a pre-filled GitHub issue—no backend tracking or stored emails.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="feedback-name" className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                  Name (Optional)
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or GitHub handle"
                  className="w-full bg-[#f4f4f0] border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-stone-900"
                />
              </div>
              <div>
                <label htmlFor="feedback-type" className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                  Topic
                </label>
                <select
                  id="feedback-type"
                  value={feedbackType}
                  onChange={(e) => setFeedbackType(e.target.value)}
                  className="w-full bg-[#f4f4f0] border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-stone-900"
                >
                  <option>Suggest a Model</option>
                  <option>Report Broken Link / Code</option>
                  <option>General Feedback</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="feedback-message" className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                Message
              </label>
              <textarea
                id="feedback-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the model name, official link, why it's underrated, or your feedback..."
                className="w-full bg-[#f4f4f0] border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-stone-900 resize-y"
              />
            </div>

            {error && <p className="text-sm text-red-600 font-medium">{error}</p>}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="rounded-full bg-stone-900 text-white px-6 py-2.5 text-sm font-semibold hover:bg-stone-700 transition"
              >
                Prepare Feedback Issue
              </button>
              <Link
                to="/models"
                className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:border-stone-400 transition"
              >
                Browse All Models
              </Link>
            </div>
          </form>

          {issueUrl && (
            <div className="mt-5 p-4 rounded-2xl bg-[#f4f4f0] border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-stone-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Your pre-filled GitHub issue is ready to submit.</span>
              </div>
              <a
                href={issueUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 text-white px-4 py-2 text-xs font-semibold hover:bg-stone-700 transition shrink-0"
              >
                Open on GitHub <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
