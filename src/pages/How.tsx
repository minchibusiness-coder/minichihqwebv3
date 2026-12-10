import { Link } from 'react-router-dom';
import {
  ArrowRight, Building2, Coffee, Hotel, Shirt, Waves, UtensilsCrossed,
  Globe2, Sparkles,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

/* Flag drawings in a 36x24 space — emoji flags don't render on all systems */
function FlagShape({ code }: { code: 'EU' | 'US' | 'LK' }) {
  if (code === 'EU') {
    return (
      <>
        <rect width="36" height="24" fill="#003399" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={18 + Math.sin(a) * 6.5} cy={12 - Math.cos(a) * 6.5} r="1.2" fill="#FFCC00" />;
        })}
      </>
    );
  }
  if (code === 'US') {
    return (
      <>
        <rect width="36" height="24" fill="#B22234" />
        {[2, 6, 10, 14, 18, 22].map((y) => (
          <rect key={y} y={y} width="36" height="2" fill="white" />
        ))}
        <rect width="15" height="12" fill="#3C3B6E" />
      </>
    );
  }
  return (
    <>
      <rect width="36" height="24" fill="#FFB700" />
      <rect x="2" y="2" width="8" height="20" fill="#00534E" />
      <rect x="10" y="2" width="6" height="20" fill="#EB7400" />
      <rect x="18" y="2" width="16" height="20" fill="#8D153A" />
      <circle cx="26" cy="12" r="4.5" fill="#FFB700" />
    </>
  );
}

/* Journey data — three joint-venture owners, one shared portfolio in Sri Lanka */
const owners = [
  { code: 'EU' as const, place: 'Europe', role: 'Peter' },
  { code: 'US' as const, place: 'USA', role: 'Hannah' },
  { code: 'LK' as const, place: 'Sri Lanka', role: 'Saman — on the ground' },
];

const portfolio = [
  { icon: Coffee, label: '3 Cafes' },
  { icon: UtensilsCrossed, label: '2 Restaurants' },
  { icon: Hotel, label: '1 Hostel' },
  { icon: Building2, label: '2 Hotels' },
  { icon: Waves, label: '1 Surf camp' },
  { icon: Shirt, label: '3 Boutique shops' },
];

const journeySteps = [
  {
    num: '01',
    label: 'Connect',
    title: 'The three owners meet Minchi.',
    body: 'Three partners — in Europe, the USA and Sri Lanka — share one portfolio of twelve businesses. On day one, the Minchi team sits with each of them and maps every business: what it sells, who runs it, what information it already produces.',
  },
  {
    num: '02',
    label: 'Collect',
    title: 'Everything, everywhere, flows in.',
    body: 'Each cafe till, restaurant bill, hostel booking, hotel invoice, surf lesson and boutique sale runs through Minchi Apps. A coffee sold in Weligama and a room booked in Galle appear in the same live system within seconds.',
  },
  {
    num: '03',
    label: 'Organise',
    title: 'The Minchi team takes it from here.',
    body: 'Behind the scenes, Minchi Business gathers every document, extracts the details, verifies and processes them. The owners never chase receipts — their information is organised for them, continuously.',
  },
  {
    num: '04',
    label: 'Report',
    title: 'One clear picture for all three.',
    body: 'Structured records and reports show the whole portfolio at a glance: which cafe is trending, which hotel season peaks when, what the boutiques sell best. The same truth reaches Europe, the USA and Sri Lanka simultaneously.',
  },
  {
    num: '05',
    label: 'Advise',
    title: 'Professionals step in — seamlessly.',
    body: 'Accountants, auditors and tax consultants connect through Minchi Pro, working from the same organised records. Year-end, filings and advice stop being a scramble and become a routine.',
  },
  {
    num: '06',
    label: 'Decide',
    title: 'They ask. Minchi AI answers.',
    body: '"Which cafe grew fastest this quarter?" "How did the surf camp do in monsoon season?" The owners ask in plain language and get grounded answers — then decide their next investment with confidence.',
  },
];

const collaboration = [
  {
    title: 'The owners decide',
    body: 'Three partners, three time zones, one shared view of all twelve businesses.',
  },
  {
    title: 'The teams operate',
    body: 'Staff in Sri Lanka run every cafe, hotel and shop on Minchi Apps — sales, stock, staff and bills.',
  },
  {
    title: 'Minchi organises',
    body: 'The Minchi Business team collects, processes and reports — the information layer behind it all.',
  },
  {
    title: 'Professionals advise',
    body: 'Trusted accountants and advisors leverage the same records through Minchi Pro.',
  },
  {
    title: 'AI answers',
    body: 'Minchi AI turns the organised data into instant, plain-language answers for every decision.',
  },
];

/* ---- Journey graphic: three flags converge on the Sri Lanka portfolio ---- */
function JourneyIllustration() {
  const G = 'minchi-grad';
  return (
    <svg viewBox="0 0 640 400" className="w-full" fill="none" role="img" aria-label="Three owners around the world connect to their businesses in Sri Lanka through Minchi">
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>

      {/* dotted globe grid */}
      <circle cx="320" cy="210" r="150" stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />
      <circle cx="320" cy="210" r="110" stroke="#15162A" strokeOpacity="0.04" strokeWidth="1" />
      <g style={{ transformOrigin: '320px 210px' }} className="animate-spin-slower">
        <path d="M 456 137 A 150 150 0 0 0 200 90" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      </g>

      {/* owner nodes */}
      {[
        { x: 70, y: 70, label: 'Europe' },
        { x: 540, y: 60, label: 'USA' },
        { x: 570, y: 330, label: 'Sri Lanka' },
      ].map((o, i) => (
        <g key={o.label} transform={`translate(${o.x}, ${o.y})`}>
          <g className="animate-float-slow" style={{ animationDelay: `${i * 1.1}s` }}>
            <circle r="34" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
            <circle r="26" fill={`url(#${G})`} opacity="0.1" />
            <g transform="translate(-10, -6.5)">
              <svg x="0" y="0" width="20" height="13" viewBox="0 0 36 24">
                <FlagShape code={o.label === 'Europe' ? 'EU' : o.label === 'USA' ? 'US' : 'LK'} />
              </svg>
            </g>
            <text textAnchor="middle" y="52" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', fontFamily: 'Inter' }}>{o.label.toUpperCase()}</text>
          </g>
        </g>
      ))}

      {/* converging pulses */}
      {[
        { d: 'M104 84 C 200 110, 240 160, 296 190' },
        { d: 'M510 78 C 440 105, 400 155, 346 190' },
        { d: 'M540 306 C 470 290, 410 245, 350 216' },
      ].map((p, i) => (
        <g key={i}>
          <path d={p.d} stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" fill="none" />
          <path d={p.d} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="10 150" className="animate-flow-comet" style={{ animationDelay: `${i * 1.3}s` }} fill="none" />
        </g>
      ))}

      {/* centre hub — Minchi */}
      <circle cx="320" cy="205" r="58" fill="#15162A" />
      <circle cx="320" cy="205" r="66" fill="none" stroke={`url(#${G})`} strokeWidth="1.5" opacity="0.5" />
      <image href="/Minchi_Logo.png" x="304" y="176" width="32" height="32" preserveAspectRatio="xMidYMid meet" />
      <text x="320" y="228" textAnchor="middle" fill="white" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', fontFamily: 'Plus Jakarta Sans' }}>MINCHI HQ</text>
      <text x="320" y="242" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '6.5px', fontWeight: 500, letterSpacing: '0.14em', fontFamily: 'Inter' }}>ONE PLATFORM</text>

      {/* portfolio strip */}
      <g transform="translate(96, 356)">
        <rect width="448" height="34" rx="17" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
        <text x="24" y="21" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>12 businesses · 3 cafes · 2 restaurants · 1 hostel · 2 hotels · 1 surf camp · 3 boutiques</text>
      </g>
    </svg>
  );
}

export default function How() {
  return (
    <>
      <Seo
        title="How Minchi Works | Business Management Ecosystem"
        description="See how the Minchi ecosystem — Business, Apps, Pro and AI — works together step by step to organise information, operations and professional advice for your businesses."
        path="/how-it-works"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'How Minchi Works | Business Management Ecosystem',
            '/how-it-works',
            'See how the Minchi ecosystem — Business, Apps, Pro and AI — works together, step by step.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'How It Works', path: '/how-it-works' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="How it works"
        title={<>One ecosystem. One journey. Twelve businesses.</>}
        subtitle="Follow the story of three joint-venture owners across the world and see how the whole Minchi ecosystem works for them — step by step."
        cta={{ label: 'Start Your Own Journey', to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <JourneyIllustration />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== The owners ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The characters</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Three owners. Three time zones. One portfolio.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {owners.map((o, i) => (
              <Reveal key={o.place} delay={(i + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <svg viewBox="0 0 36 24" className="h-8 w-12 rounded shadow-sm" aria-hidden>
                    <FlagShape code={o.code} />
                  </svg>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">{o.place}</h3>
                  <p className="mt-2 text-sm font-semibold gradient-brand-text">{o.role}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-12 rounded-3xl bg-navy-800 p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">Their shared portfolio in Sri Lanka</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {portfolio.map((p) => (
                  <div key={p.label} className="rounded-2xl bg-white/5 border border-white/10 px-4 py-5 text-center">
                    <p.icon className="mx-auto h-5 w-5 text-brand-yellow" />
                    <p className="mt-3 text-sm font-semibold text-white">{p.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== The journey, step by step ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The journey</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                How the ecosystem carries them.
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 space-y-10">
            {journeySteps.map((s, i) => (
              <Reveal key={s.num} delay={1}>
                <div className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className={`relative ${i % 2 === 1 ? 'lg:pl-16' : 'lg:pr-16'}`}>
                    <span className="pointer-events-none absolute -top-8 left-0 font-display text-[7rem] leading-none font-bold text-navy-800/5 select-none">
                      {s.num}
                    </span>
                    <span className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">
                      <Sparkles className="h-3.5 w-3.5" />
                      {s.label}
                    </span>
                    <h3 className="relative mt-3 font-display text-2xl lg:text-3xl font-bold tracking-tightest text-navy-800">
                      {s.title}
                    </h3>
                    <p className="relative mt-4 text-navy-500 leading-relaxed">
                      {s.body}
                    </p>
                  </div>
                  <div className="rounded-3xl border border-navy-100 bg-navy-50/40 p-6 lg:p-8">
                    <MiniScene index={i} />
                  </div>
                </div>
                {i < journeySteps.length - 1 && (
                  <div className="my-10 flex justify-center">
                    <span className="h-14 w-px bg-gradient-to-b from-brand-orange/40 to-navy-100" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Collaboration loop ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">Collaboration</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                Everyone works from the same truth.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-5">
            {collaboration.map((c, i) => (
              <Reveal key={c.title} delay={(i + 1) as 1 | 2 | 3 | 4 | 5}>
                <div className="h-full bg-navy-800 px-6 py-8">
                  <span className="font-display text-sm font-bold gradient-brand-text">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-14 flex flex-col items-center text-center">
              <div className="flex items-center gap-3 text-sm text-navy-200">
                <Globe2 className="h-4 w-4 text-brand-yellow" />
                Europe · USA · Sri Lanka — one ecosystem, working around the clock.
              </div>
              <Link
                to="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Put Minchi to work for your portfolio
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ---- Small animated scene per journey step ---- */
function MiniScene({ index }: { index: number }) {
  const G = 'how-grad';
  const scenes = [
    // 01 Connect — three dots meeting one hub
    <svg key="s0" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {[[30, 30], [30, 110], [330, 70]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill={`url(#${G})`} opacity="0.2" />
          <line x1={x} y1={y} x2="180" y2="70" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" />
          <line x1={x} y1={y} x2="180" y2="70" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 80" className="animate-flow-comet" style={{ animationDelay: `${i * 1.2}s` }} />
        </g>
      ))}
      <circle cx="180" cy="70" r="26" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="168" y="58" width="24" height="24" preserveAspectRatio="xMidYMid meet" />
    </svg>,
    // 02 Collect — till receipts streaming into a pipe
    <svg key="s1" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="24" y={20 + i * 22} width="64" height="14" rx="7" fill="#15162A" fillOpacity="0.06" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <path d="M110 70 L 250 70" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M110 70 L 250 70" stroke={`url(#${G})`} strokeWidth="2" strokeDasharray="10 60" className="animate-flow-comet" />
      <circle cx="280" cy="70" r="20" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="270" y="60" width="20" height="20" preserveAspectRatio="xMidYMid meet" />
    </svg>,
    // 03 Organise — messy dots becoming neat rows
    <svg key="s2" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {[[30, 30], [70, 90], [110, 50], [60, 118], [130, 100]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#15162A" fillOpacity="0.18" />
      ))}
      <path d="M160 70 C 200 70, 200 70, 240 70" stroke={`url(#${G})`} strokeWidth="2" strokeDasharray="8 60" className="animate-flow-comet" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="256" y={30 + i * 22} width={72 - i * 6} height="10" rx="5" fill={`url(#${G})`} opacity={0.75 - i * 0.15} />
      ))}
    </svg>,
    // 04 Report — dashboard with live bars
    <svg key="s3" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <rect x="60" y="16" width="240" height="108" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      {[40, 62, 50, 78, 66, 88].map((h, i) => (
        <rect key={i} x={92 + i * 30} y={104 - h * 0.8} width="14" height={h * 0.8} rx="4" fill={i === 5 ? `url(#${G})` : '#15162A'} fillOpacity={i === 5 ? 1 : 0.12}>
          <animate attributeName="height" values={`${h * 0.5};${h * 0.8};${h * 0.5}`} dur="3s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`${104 - h * 0.5};${104 - h * 0.8};${104 - h * 0.5}`} dur="3s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </svg>,
    // 05 Advise — professional reviewing records
    <svg key="s4" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="70" r="26" fill={`url(#${G})`} opacity="0.15" />
      <circle cx="90" cy="62" r="9" fill={`url(#${G})`} />
      <path d="M72 92 a18 18 0 0 1 36 0" fill={`url(#${G})`} opacity="0.6" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="160" y={34 + i * 26} width={140 - i * 20} height="12" rx="6" fill="#15162A" fillOpacity="0.08" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <path d="M130 70 L 150 70" stroke={`url(#${G})`} strokeWidth="2" strokeDasharray="6 40" className="animate-flow-comet" />
    </svg>,
    // 06 Decide — chat question and grounded answer
    <svg key="s5" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <rect x="40" y="28" width="150" height="30" rx="15" fill="#15162A" fillOpacity="0.06" />
      <text x="60" y="48" fill="#4A5079" style={{ fontSize: '11px', fontWeight: 600, fontFamily: 'Inter' }}>How did the surf camp do?</text>
      <rect x="170" y="76" width="180" height="30" rx="15" fill={`url(#${G})`} opacity="0.12" className="animate-pulse-soft" />
      <text x="190" y="96" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: 'Inter' }}>Up 14% — best season yet.</text>
      <path d="M115 60 C 180 66, 220 70, 250 74" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 60" className="animate-flow-comet" fill="none" />
    </svg>,
  ];
  return <>{scenes[index % scenes.length]}</>;
}
