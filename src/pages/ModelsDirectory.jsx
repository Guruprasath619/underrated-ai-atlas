import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpDown, Search } from 'lucide-react';
import {
  aiModels,
  filterableCategories,
  getCategoryConfig,
  getCategoryPath,
  getModelPath,
  parseParamSize,
} from '../data/models';
import { Breadcrumbs, SiteFooter, SiteHeader } from '../components/Layout';
import { applyPageSEO, buildBreadcrumbSchema } from '../lib/seo';

export default function ModelsDirectory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Models', path: '/models' },
    ];
    applyPageSEO({
      title: 'All AI Models Directory | Underrated AI Atlas',
      description:
        'Search, filter, and sort all 30 curated underrated open-source, enterprise, code, multilingual, edge, and novel architecture AI models.',
      path: '/models',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'All Models — Underrated AI Atlas',
            description:
              'Complete searchable index of 30 underrated AI models with deployment snippets.',
            url: 'https://guruprasath619.github.io/underrated-ai-atlas/models',
            numberOfItems: aiModels.length,
          },
          buildBreadcrumbSchema(breadcrumbs),
        ],
      },
    });
  }, []);

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = aiModels.filter((model) => {
      const matchesCategory = selectedCategory === 'All' || model.category === selectedCategory;
      const matchesSearch =
        !q ||
        model.name.toLowerCase().includes(q) ||
        model.desc.toLowerCase().includes(q) ||
        model.platform.toLowerCase().includes(q) ||
        model.params.toLowerCase().includes(q) ||
        model.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'params-desc') {
      sorted.sort((a, b) => parseParamSize(b.params) - parseParamSize(a.params));
    } else if (sortBy === 'params-asc') {
      sorted.sort((a, b) => parseParamSize(a.params) - parseParamSize(b.params));
    } else {
      sorted.sort((a, b) => a.id - b.id);
    }
    return sorted;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-900 font-sans">
      <SiteHeader showSearch searchValue={searchQuery} onSearchChange={handleSearchChange} />

      <main className="max-w-[1400px] mx-auto px-6 py-8 md:px-12">
        <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'Models' }]} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-3">
              All AI Models
            </h1>
            <p className="text-stone-600 max-w-2xl">
              Explore all {aiModels.length} curated models across 6 categories. Filter by domain, search tags or architectures, and jump directly to deployment code.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ArrowUpDown className="w-4 h-4 text-stone-500" aria-hidden="true" />
            <label htmlFor="models-sort" className="text-sm font-medium text-stone-600">
              Sort:
            </label>
            <select
              id="models-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-stone-200 rounded-full px-4 py-2 text-sm font-medium text-stone-900 outline-none focus:border-stone-900"
            >
              <option value="relevance">Relevance (Atlas Order)</option>
              <option value="name">Name (A–Z)</option>
              <option value="params-desc">Size (Largest First)</option>
              <option value="params-asc">Size (Smallest First)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === 'All'
                ? 'bg-stone-900 text-white'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-stone-400'
            }`}
          >
            All ({aiModels.length})
          </button>
          {filterableCategories.map((cat) => {
            const Icon = cat.icon;
            const count = aiModels.filter((m) => m.category === cat.id).length;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? `${cat.color} ${cat.text}`
                    : 'bg-white border border-stone-200 text-stone-700 hover:border-stone-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.id} ({count})
              </button>
            );
          })}
        </div>

        <div className="mb-6 flex items-center justify-between text-sm text-stone-500">
          <span>
            Showing <strong className="text-stone-900">{filteredModels.length}</strong> of {aiModels.length} models
          </span>
          {selectedCategory !== 'All' && (
            <Link
              to={getCategoryPath(selectedCategory)}
              className="font-semibold text-stone-900 underline underline-offset-4 hover:text-stone-600"
            >
              Open {selectedCategory} category page →
            </Link>
          )}
        </div>

        {filteredModels.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-3xl p-12 text-center">
            <Search className="w-8 h-8 text-stone-400 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-stone-900 mb-2">No models matched</h2>
            <p className="text-stone-600 mb-5">Try clearing your search query or switching categories.</p>
            <button
              type="button"
              onClick={() => {
                handleSearchChange('');
                setSelectedCategory('All');
              }}
              className="rounded-full bg-stone-900 text-white px-5 py-2.5 text-sm font-semibold hover:bg-stone-700 transition"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filteredModels.map((model) => {
              const config = getCategoryConfig(model.category);
              const Icon = config.icon;
              return (
                <Link
                  key={model.id}
                  to={getModelPath(model)}
                  className="group relative bg-white rounded-3xl p-6 border border-stone-200 hover:border-stone-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden flex flex-col"
                >
                  <div className={`absolute top-0 left-0 w-full h-2 ${config.color}`} />
                  <div className="flex justify-between items-start">
                    <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-600 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                      <Icon className="w-3.5 h-3.5" />
                      {model.category}
                    </span>
                    <span className="text-stone-400 font-mono text-sm">{String(model.id).padStart(2, '0')}</span>
                  </div>

                  <div className="mt-6 flex-1">
                    <h2 className="text-2xl font-bold tracking-tight mb-2 group-hover:text-stone-600 transition-colors">
                      {model.name}
                    </h2>
                    <p className="text-sm text-stone-600 line-clamp-2 mb-4">{model.desc}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                    <span className="text-stone-500 font-medium text-sm">{model.params}</span>
                    <div className={`w-8 h-8 rounded-full ${config.color} ${config.text} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all`}>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
