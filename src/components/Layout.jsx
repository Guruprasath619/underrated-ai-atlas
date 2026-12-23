import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, ExternalLink, Search, X } from 'lucide-react';
import { filterableCategories, getCategoryPath, REPO_URL } from '../data/models';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Models', to: '/models', end: false },
  { label: 'Categories', to: '/category/research', matchPrefix: '/category' },
  { label: 'FAQ', to: '/faq', matchPrefix: '/faq' },
  { label: 'About', to: '/about', end: true },
  { label: 'Methodology', to: '/methodology', end: true },
];

export function SiteHeader({ showSearch = true, searchValue, onSearchChange }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');

  const isControlled = typeof onSearchChange === 'function';
  const currentQuery = isControlled ? (searchValue ?? '') : localSearch;

  const handleInputChange = (value) => {
    if (isControlled) {
      onSearchChange(value);
    } else {
      setLocalSearch(value);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = currentQuery.trim();
    setMenuOpen(false);
    if (!isControlled) {
      navigate(trimmed ? `/models?q=${encodeURIComponent(trimmed)}` : '/models');
    }
  };

  const isNavActive = (item, routerActive) => {
    if (item.matchPrefix) {
      return location.pathname.startsWith(item.matchPrefix) || location.pathname === '/models/faq' && item.matchPrefix === '/faq';
    }
    return routerActive;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#f4f4f0]/95 backdrop-blur-sm">
      <div className="max-w-[1400px] mx-auto px-6 py-4 md:px-12 md:py-5">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0 hover:opacity-90 transition">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Underrated AI Atlas logo"
              className="w-11 h-11 rounded-xl object-cover shrink-0 border border-stone-300 shadow-sm"
            />
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-stone-500">Interactive Directory</div>
              <div className="text-lg font-black tracking-tight text-stone-900 leading-tight">Underrated AI Atlas</div>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full text-sm font-medium transition ${
                    isNavActive(item, isActive)
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:bg-stone-200 hover:text-stone-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {showSearch && (
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center w-full max-w-[240px] xl:max-w-xs ml-auto lg:ml-0" role="search">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
                <input
                  type="search"
                  value={currentQuery}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="Search models..."
                  aria-label="Search models"
                  className="w-full bg-white border border-stone-200 rounded-full py-2 pl-9 pr-4 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-stone-900 transition"
                />
              </div>
            </form>
          )}

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-stone-300 bg-white p-2 text-stone-900 hover:bg-stone-100 transition"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <span className="space-y-1.5 block p-0.5">
                <span className="block h-0.5 w-5 bg-stone-900" />
                <span className="block h-0.5 w-5 bg-stone-900" />
                <span className="block h-0.5 w-5 bg-stone-900" />
              </span>
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="mt-4 lg:hidden border-t border-stone-200 pt-4 space-y-2">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isNavActive(item, isActive)
                        ? 'bg-stone-900 text-white'
                        : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {showSearch && (
              <form onSubmit={handleSearchSubmit} className="relative pt-2" role="search">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 mt-1 h-4 w-4 text-stone-400 pointer-events-none" />
                <input
                  type="search"
                  value={currentQuery}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="Search models..."
                  aria-label="Search models"
                  className="w-full bg-white border border-stone-200 rounded-full py-2.5 pl-9 pr-4 text-sm text-stone-900 outline-none focus:border-stone-900"
                />
              </form>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export function Breadcrumbs({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-stone-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />}
              {isLast || !item.to ? (
                <span className="text-stone-900 font-semibold" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link to={item.to} className="hover:text-stone-900 transition">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function SiteFooter({ extraBottomPadding = false }) {
  return (
    <footer className={`border-t border-stone-200 bg-white mt-16 ${extraBottomPadding ? 'pb-28' : ''}`}>
      <div className="max-w-[1400px] mx-auto px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 text-lg font-black tracking-tight text-stone-900 hover:opacity-90 transition">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="Underrated AI Atlas logo"
                className="w-8 h-8 rounded-lg object-cover border border-stone-300 shrink-0"
              />
              <span>Underrated AI Atlas</span>
            </Link>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">
              An open, curated directory of hidden-gem AI models with ready-to-run deployment snippets.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">Directory</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-stone-700 hover:text-stone-900 transition">Home</Link></li>
              <li><Link to="/models" className="text-stone-700 hover:text-stone-900 transition">All Models</Link></li>
              <li><Link to="/faq" className="text-stone-700 hover:text-stone-900 transition">Model FAQs</Link></li>
              <li><Link to="/about" className="text-stone-700 hover:text-stone-900 transition">About</Link></li>
              <li><Link to="/methodology" className="text-stone-700 hover:text-stone-900 transition">Methodology</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">Categories</h3>
            <ul className="space-y-2 text-sm">
              {filterableCategories.map((cat) => (
                <li key={cat.id}>
                  <Link to={getCategoryPath(cat)} className="text-stone-700 hover:text-stone-900 transition">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">Community</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-900 transition"
                >
                  GitHub Repository <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`${REPO_URL}/issues/new`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-900 transition"
                >
                  Suggest a Model <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <Link to="/about#feedback" className="text-stone-700 hover:text-stone-900 transition">
                  Send Feedback
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
          <p>Underrated AI Atlas © 2026 | Open-source under MIT License</p>
          <p>30 curated models across 6 categories</p>
        </div>
      </div>
    </footer>
  );
}
