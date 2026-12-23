import React, { useEffect, useMemo, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpDown,
  Code2,
  Link as LinkIcon,
  X,
} from 'lucide-react';
import Logo from './components/Logo';
import SEOIntro from './components/SEOIntro';
import { Breadcrumbs, SiteFooter, SiteHeader } from './components/Layout';
import About from './pages/About';
import Methodology from './pages/Methodology';
import ModelFAQ from './pages/ModelFAQ';
import ModelsDirectory from './pages/ModelsDirectory';
import {
  aiModels,
  categories,
  filterableCategories,
  getCanonicalUrl,
  getCategoryBySlug,
  getCategoryConfig,
  getCategoryPath,
  getModelBySlugOrId,
  getModelPath,
  parseParamSize,
  slugify,
} from './data/models';
import { applyPageSEO, buildBreadcrumbSchema } from './lib/seo';

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    const redirect = params.get('redirect');
    if (redirect) {
      const target = redirect.startsWith('/') ? redirect : `/${redirect}`;
      navigate(target, { replace: true });
      return;
    }

    // Legacy query-parameter URL redirects (?category=research, ?model=1)
    if (location.pathname === '/') {
      const legacyModel = params.get('model');
      if (legacyModel) {
        const foundModel = getModelBySlugOrId(legacyModel);
        if (foundModel) {
          navigate(getModelPath(foundModel), { replace: true });
          return;
        }
      }

      const legacyCategory = params.get('category');
      if (legacyCategory) {
        const foundCategory = getCategoryBySlug(legacyCategory);
        if (foundCategory && foundCategory.id !== 'All') {
          navigate(getCategoryPath(foundCategory), { replace: true });
          return;
        }
      }
    }
  }, [location.pathname, location.search, navigate]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <Routes>
      <Route path="/" element={<AtlasHome />} />
      <Route path="/models" element={<ModelsDirectory />} />
      <Route path="/category/:categoryName" element={<CategoryPage />} />
      <Route path="/models/:modelSlug" element={<ModelPage />} />
      <Route path="/model/:modelSlug" element={<ModelRedirect />} />
      <Route path="/faq" element={<ModelFAQ />} />
      <Route path="/models/faq" element={<Navigate to="/faq" replace />} />
      <Route path="/about" element={<About />} />
      <Route path="/methodology" element={<Methodology />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function ModelRedirect() {
  const { modelSlug } = useParams();
  const model = getModelBySlugOrId(modelSlug);
  if (!model) {
    return <Navigate to="/models" replace />;
  }
  return <Navigate to={getModelPath(model)} replace />;
}

function AtlasHome() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    applyPageSEO({
      title: 'Underrated AI Atlas – Interactive Directory of Hidden-Gem AI Models',
      description:
        'Discover 30 underrated open-source, enterprise, code, multilingual, edge, and novel AI models with instant deployment code.',
      path: '/',
      jsonLd: buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
    });
  }, []);

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return aiModels.filter((model) => {
      if (!q) return true;
      return (
        model.name.toLowerCase().includes(q) ||
        model.desc.toLowerCase().includes(q) ||
        model.category.toLowerCase().includes(q) ||
        model.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-900 font-sans selection:bg-stone-300">
      <SiteHeader showSearch searchValue={searchQuery} onSearchChange={setSearchQuery} />
      <SEOIntro />

      {showLogo && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowLogo(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Underrated AI Atlas artwork"
        >
          <div className="relative w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setShowLogo(false)}
              className="absolute -top-12 right-0 bg-white hover:bg-stone-100 rounded-full p-2 transition-colors z-10"
              aria-label="Close logo preview"
            >
              <X className="w-6 h-6 text-stone-900" />
            </button>
            <Logo />
          </div>
        </div>
      )}

      <div className="px-6 pt-8 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-white border border-stone-200 rounded-[32px] p-6 md:p-8 shadow-sm">
          <button
            type="button"
            onClick={() => setShowLogo(true)}
            className="group relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 shrink-0 rounded-2xl overflow-hidden border border-stone-200 shadow-md hover:shadow-xl transition focus:outline-none focus:ring-2 focus:ring-stone-900"
            aria-label="View full Underrated AI Atlas title artwork"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Underrated AI Atlas — An Exploration of the Hidden Landscapes of Artificial Intelligence"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </button>

          <div className="flex-1 min-w-0">
            <p className="text-stone-500 font-medium tracking-widest uppercase text-xs mb-2">
              Interactive Directory · {aiModels.length} Curated Models
            </p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-2">
              Underrated AI Atlas.
            </h1>
            <p className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-2">
              An Exploration of the Hidden Landscapes of Artificial Intelligence
            </p>
            <p className="text-stone-600 max-w-2xl">
              Explore hidden-gem open-source, enterprise, code, multilingual, edge, and novel architecture models with ready-to-run snippets.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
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
              Methodology
            </Link>
          </div>
        </div>
      </div>

      <main className="px-6 md:px-12 pb-8 max-w-[1400px] mx-auto">
        <div className="mb-8 flex flex-wrap gap-2">
          {filterableCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                to={getCategoryPath(cat)}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-white border border-stone-200 text-stone-700 hover:border-stone-400 transition"
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredModels.map((model) => {
            const config = getCategoryConfig(model.category);
            const Icon = config.icon;
            return (
              <Link
                key={model.id}
                to={getModelPath(model)}
                className="group relative bg-white rounded-3xl p-6 border border-stone-200 hover:border-stone-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-2 ${config.color}`} />
                <div className="flex justify-between items-start mb-auto">
                  <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-600 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    <Icon className="w-3.5 h-3.5" />
                    {model.category}
                  </span>
                  <div className="text-stone-400 font-mono text-sm">{String(model.id).padStart(2, '0')}</div>
                </div>

                <div className="mt-6">
                  <h2 className="text-3xl font-bold tracking-tight mb-2 group-hover:text-stone-600 transition-colors">
                    {model.name}
                  </h2>
                  <div className="flex items-end justify-between">
                    <p className="text-stone-500 font-medium">{model.params}</p>
                    <div className={`w-8 h-8 rounded-full ${config.color} ${config.text} flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all`}>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-30 w-[95%] md:w-auto overflow-x-auto hide-scrollbar">
        <div className="bg-white/85 backdrop-blur-xl border border-stone-200 p-2 rounded-full shadow-2xl flex items-center gap-1 min-w-max mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === 'All';
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(cat.id === 'All' ? '/' : getCategoryPath(cat))}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                  isActive
                    ? `${cat.color} ${cat.text} shadow-md`
                    : 'text-stone-500 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className={`${isActive ? 'block' : 'hidden md:block'}`}>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <SiteFooter extraBottomPadding />

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `,
        }}
      />
    </div>
  );
}

function CategoryPage() {
  const { categoryName } = useParams();
  const [sortBy, setSortBy] = useState('relevance');
  const [searchQuery, setSearchQuery] = useState('');

  const matchedCategory = getCategoryBySlug(categoryName || '');
  const isAlias =
    matchedCategory &&
    matchedCategory.id !== 'All' &&
    slugify(categoryName || '') !== matchedCategory.slug;

  useEffect(() => {
    if (!matchedCategory || matchedCategory.id === 'All' || isAlias) return;
    const categoryPath = getCategoryPath(matchedCategory);
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Models', path: '/models' },
      { name: matchedCategory.id, path: categoryPath },
    ];
    applyPageSEO({
      title: `${matchedCategory.label} | Underrated AI Atlas`,
      description: matchedCategory.description,
      path: categoryPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: matchedCategory.label,
            description: matchedCategory.description,
            url: getCanonicalUrl(categoryPath),
          },
          buildBreadcrumbSchema(breadcrumbs),
        ],
      },
    });
  }, [matchedCategory, isAlias]);

  const matchedId = matchedCategory?.id || '';

  const filteredModels = useMemo(() => {
    if (!matchedId || matchedId === 'All') return [];
    const q = searchQuery.trim().toLowerCase();
    const list = aiModels.filter((model) => {
      if (model.category !== matchedId) return false;
      if (!q) return true;
      return (
        model.name.toLowerCase().includes(q) ||
        model.desc.toLowerCase().includes(q) ||
        model.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
    const sorted = [...list];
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
  }, [matchedId, searchQuery, sortBy]);

  if (!matchedCategory || matchedCategory.id === 'All') {
    return <Navigate to="/models" replace />;
  }

  if (isAlias) {
    return <Navigate to={getCategoryPath(matchedCategory)} replace />;
  }

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-900 font-sans">
      <SiteHeader showSearch searchValue={searchQuery} onSearchChange={setSearchQuery} />

      <main className="max-w-[1400px] mx-auto px-6 py-8 md:px-12">
        <Breadcrumbs
          items={[
            { name: 'Home', to: '/' },
            { name: 'Models', to: '/models' },
            { name: matchedCategory.id },
          ]}
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
              {matchedCategory.label}
            </h1>
            <p className="max-w-2xl text-stone-600">{matchedCategory.description}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ArrowUpDown className="w-4 h-4 text-stone-500" aria-hidden="true" />
            <label htmlFor="category-sort" className="text-sm font-medium text-stone-600">
              Sort:
            </label>
            <select
              id="category-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-stone-200 rounded-full px-4 py-2 text-sm font-medium text-stone-900 outline-none focus:border-stone-900"
            >
              <option value="relevance">Relevance</option>
              <option value="name">Name (A–Z)</option>
              <option value="params-desc">Size (Largest)</option>
              <option value="params-asc">Size (Smallest)</option>
            </select>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            to="/models"
            className="rounded-full px-4 py-2 text-sm font-semibold bg-white border border-stone-200 text-stone-700 hover:border-stone-400 transition"
          >
            All Models
          </Link>
          {filterableCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === matchedCategory.id;
            return (
              <Link
                key={cat.id}
                to={getCategoryPath(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? `${cat.color} ${cat.text}`
                    : 'bg-white border border-stone-200 text-stone-700 hover:border-stone-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.id}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredModels.map((model) => {
            const config = getCategoryConfig(model.category);
            const Icon = config.icon;
            return (
              <Link
                key={model.id}
                to={getModelPath(model)}
                className="group relative bg-white rounded-3xl p-6 border border-stone-200 hover:border-stone-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-2 ${config.color}`} />
                <div className="flex justify-between items-start">
                  <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-600 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    <Icon className="w-3.5 h-3.5" />
                    {model.category}
                  </span>
                  <div className="text-stone-400 font-mono text-sm">{String(model.id).padStart(2, '0')}</div>
                </div>
                <div className="mt-6">
                  <h2 className="text-2xl font-bold tracking-tight mb-2">{model.name}</h2>
                  <p className="text-sm text-stone-600 line-clamp-2 mb-3">{model.desc}</p>
                  <p className="text-stone-500 font-medium text-sm">{model.params}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

function ModelPage() {
  const { modelSlug } = useParams();
  const model = getModelBySlugOrId(modelSlug);
  const [copied, setCopied] = useState(false);

  const canonicalSlug = model ? slugify(model.name) : '';
  const needsCanonicalRedirect = model && modelSlug !== canonicalSlug;

  useEffect(() => {
    if (!model || needsCanonicalRedirect) return;
    const modelPath = getModelPath(model);
    const categoryPath = getCategoryPath(model.category);
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: model.category, path: categoryPath },
      { name: model.name, path: modelPath },
    ];
    applyPageSEO({
      title: `${model.name} (${model.params}) — ${model.category} Model | Underrated AI Atlas`,
      description: `${model.desc} Platform: ${model.platform}. Copy-paste deployment code included.`,
      path: modelPath,
      type: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareSourceCode',
            name: model.name,
            description: model.desc,
            url: getCanonicalUrl(modelPath),
            codeRepository: model.link,
            programmingLanguage: model.accessType === 'api' ? 'HTTP / Python' : 'Python',
            keywords: model.tags.join(', '),
            provider: {
              '@type': 'Organization',
              name: model.platform,
            },
          },
          buildBreadcrumbSchema(breadcrumbs),
        ],
      },
    });
  }, [model, needsCanonicalRedirect]);

  if (!model) {
    return <Navigate to="/models" replace />;
  }

  if (needsCanonicalRedirect) {
    return <Navigate to={getModelPath(model)} replace />;
  }

  const config = getCategoryConfig(model.category);
  const Icon = config.icon;
  const relatedModels = aiModels
    .filter((entry) => entry.category === model.category && entry.id !== model.id)
    .slice(0, 3);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(model.code || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-900 font-sans">
      <SiteHeader />

      <main className="max-w-5xl mx-auto px-6 py-8 md:px-12">
        <Breadcrumbs
          items={[
            { name: 'Home', to: '/' },
            { name: model.category, to: getCategoryPath(model.category) },
            { name: model.name },
          ]}
        />

        <article className="bg-white border border-stone-200 rounded-[32px] overflow-hidden shadow-sm">
          <div className={`${config.color} ${config.text} p-6 md:p-8`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <Icon className="w-4 h-4" />
              {model.category}
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none">{model.name}</h1>
            <p className="mt-4 text-lg font-medium opacity-90">{model.params}</p>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-3">Overview</h2>
              <p className="text-lg text-stone-700 leading-relaxed">{model.desc}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {model.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-stone-100 text-stone-700 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="grid md:grid-cols-2 gap-4">
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
                <div className="text-xs uppercase tracking-wider text-stone-500 mb-2">Platform</div>
                <div className="text-xl font-bold">{model.platform}</div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
                <div className="text-xs uppercase tracking-wider text-stone-500 mb-2">Access</div>
                <div className="text-xl font-bold">
                  {model.accessType === 'api'
                    ? 'API / Hosted'
                    : model.accessType === 'cli'
                    ? 'CLI'
                    : 'Python / Transformers'}
                </div>
              </div>
            </section>

            <section className="bg-stone-900 rounded-3xl overflow-hidden">
              <div className="flex items-center justify-between bg-stone-800 px-5 py-3">
                <div className="flex items-center gap-2 text-white text-sm font-semibold">
                  <Code2 className="w-4 h-4 text-stone-400" />
                  Example usage
                </div>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="bg-stone-700 hover:bg-stone-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition"
                >
                  {copied ? 'Copied!' : 'Copy code'}
                </button>
              </div>
              <pre className="p-5 text-sm leading-6 text-green-400 whitespace-pre-wrap overflow-x-auto">
                {model.code}
              </pre>
            </section>

            <div className="flex flex-wrap gap-3">
              <a
                href={model.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 text-white px-5 py-3 font-semibold hover:bg-stone-700 transition"
              >
                <LinkIcon className="w-4 h-4" />
                Official model page
              </a>
              <Link
                to={getCategoryPath(model.category)}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 font-semibold text-stone-800 hover:border-stone-400 transition"
              >
                Back to {model.category}
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 font-semibold text-stone-800 hover:border-stone-400 transition"
              >
                Deployment FAQs
              </Link>
            </div>
          </div>
        </article>

        {relatedModels.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold mb-4">More {model.category} Models</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedModels.map((item) => (
                <Link
                  key={item.id}
                  to={getModelPath(item)}
                  className="bg-white border border-stone-200 rounded-2xl p-5 hover:border-stone-400 transition"
                >
                  <div className="text-xs font-mono text-stone-400 mb-1">
                    {String(item.id).padStart(2, '0')}
                  </div>
                  <div className="text-lg font-bold text-stone-900 mb-1">{item.name}</div>
                  <div className="text-sm text-stone-500">{item.params}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL || '/underrated-ai-atlas/'}>
      <AppShell />
    </BrowserRouter>
  );
}
