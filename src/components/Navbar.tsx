import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown, LayoutGrid, Building2, Sparkles, BadgeCheck, RadioTower } from 'lucide-react';
import Logo from './Logo';

const solutions = [
  { label: 'Minchi Apps', to: '/apps', icon: LayoutGrid, desc: 'You manage your business' },
  { label: 'Minchi Business', to: '/business', icon: Building2, desc: 'We manage your information' },
  { label: 'Minchi AI', to: '/ai', icon: Sparkles, desc: 'Ask your business. Get answers.' },
  { label: 'Minchi IoT', to: '/iot', icon: RadioTower, desc: 'Sensors, savings & smart service' },
  { label: 'Minchi Pro', to: '/pro', icon: BadgeCheck, desc: 'Professionals, connected' },
];

const links = [
  { label: 'How', to: '/how-it-works' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
];

function SolutionsMenu({ onNavigate, layout }: { onNavigate: () => void; layout: 'desktop' | 'mobile' }) {
  if (layout === 'desktop') {
    return (
      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
        <div className="w-80 rounded-3xl border border-navy-100 bg-white p-3 shadow-[0_24px_60px_-20px_rgba(21,22,42,0.25)]">
          {solutions.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              onClick={onNavigate}
              className="group/item flex items-start gap-3 rounded-2xl px-4 py-3 transition-colors duration-300 hover:bg-navy-50"
            >
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover/item:bg-navy-800">
                <s.icon className="h-4 w-4 text-navy-800 transition-colors duration-300 group-hover/item:text-white" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy-800">{s.label}</span>
                <span className="block text-xs text-navy-400">{s.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-1 pl-3">
      {solutions.map((s) => (
        <NavLink
          key={s.to}
          to={s.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-500 hover:bg-navy-50'
            }`
          }
        >
          {s.label}
        </NavLink>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSolutionsOpen(false);
    setMobileSolutionsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isSolutionsActive = ['/apps', '/business', '/ai', '/iot', '/pro'].some((p) =>
    location.pathname.startsWith(p)
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/85 backdrop-blur-xl border-b border-navy-100' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <Link to="/" className="transition-transform duration-300 hover:scale-[1.02]" aria-label="Minchi home">
            <Logo />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  <span
                    className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            <NavLink
              to="/serve"
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Serve
                  <span
                    className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={solutionsOpen}
                onClick={() => setSolutionsOpen((v) => !v)}
                className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-medium outline-none transition-colors duration-300 rounded-lg focus-visible:ring-2 focus-visible:ring-brand-orange ${
                  isSolutionsActive ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                }`}
              >
                Solutions
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${solutionsOpen ? 'rotate-180' : ''}`} />
                <span
                  className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                    isSolutionsActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ${
                  solutionsOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-1'
                }`}
              >
                <SolutionsMenu layout="desktop" onNavigate={() => setSolutionsOpen(false)} />
              </div>
            </div>

            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://business.minchihq.com/login"
              className="text-sm font-medium text-navy-500 transition-colors duration-300 hover:text-navy-800"
            >
              Log in
            </a>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-navy-800 hover:bg-navy-50 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 bg-white border-b border-navy-100 ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 py-6 space-y-1">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-600 hover:bg-navy-50'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/serve"
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-600 hover:bg-navy-50'
              }`
            }
          >
            Serve
          </NavLink>

          <button
            onClick={() => setMobileSolutionsOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-navy-600 hover:bg-navy-50 transition-colors"
            aria-expanded={mobileSolutionsOpen}
          >
            Solutions
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${mobileSolutionsOpen ? 'rotate-180' : ''}`} />
          </button>
          <div
            className={`overflow-hidden transition-[max-height,opacity] duration-400 ${
              mobileSolutionsOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <SolutionsMenu layout="mobile" onNavigate={() => setMobileSolutionsOpen(false)} />
          </div>

          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                  isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-600 hover:bg-navy-50'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href="https://business.minchihq.com/login"
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-navy-100 px-5 py-3.5 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50"
          >
            Log in
          </a>
          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 rounded-full gradient-brand px-5 py-3.5 text-sm font-semibold text-white"
          >
            Let's Talk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
