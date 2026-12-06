import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe2, Cpu, Handshake, Compass, ShieldCheck, Crown, Briefcase, LineChart } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { AboutIllustration } from '../components/Illustrations';

const values = [
  {
    title: 'Technology-enabled',
    body: 'Proprietary technology sits at the core of everything we do — from gathering information to delivering organised records and reports.',
  },
  {
    title: 'People-powered',
    body: 'A dedicated operational team works alongside the technology, handling the processes that require human judgement and care.',
  },
  {
    title: 'Business-focused',
    body: 'We exist to help businesses stay informed and in control, so owners can spend more time running their business and less time managing information.',
  },
];

const teamGroups = [
  {
    icon: Cpu,
    name: 'Create Team',
    desc: 'Engineers and product builders who design and maintain the Minchi platform — the systems that collect, process and organise business information.',
  },
  {
    icon: BriefcaseIcon,
    name: 'OperateTteam',
    desc: 'Information professionals who work directly with businesses: gathering records, verifying data and preparing the reports Minchi is known for.',
  },
  {
    icon: Handshake,
    name: 'Accelerate Team',
    desc: 'Growth professionals who connect Minchi with businesses, build meaningful partnerships and turn market opportunities into customers.',
  },
];

function BriefcaseIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <rect width="20" height="14" x="2" y="7" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

const managementTeam = [
  {
    name: 'Founder & CEO',
    role: 'Chief Executive Officer',
    icon: 'crown',
    bio: 'Sets the vision and overall direction of Minchi — bringing technology and professional services together to refresh how businesses manage information.',
  },
  {
    name: 'COO',
    role: 'Chief Operating Officer',
    icon: 'compass',
    bio: 'Leads day-to-day operations and the information processing team, ensuring every business receives consistent, high-quality service.',
  },
  {
    name: 'CIO',
    role: 'Chief Information Officer',
    icon: 'cpu',
    bio: 'Oversees the technology platform and AI capabilities — the systems that collect, process and organise business information at scale.',
  },
];

const roadmap = [
  {
    year: '2023',
    status: 'Foundation',
    title: 'Minchi Business is born',
    body: 'We started with the core service — a dedicated team gathering, processing and reporting business information, so owners could finally work from records they trust.',
    done: true,
  },
  {
    year: '2024',
    status: 'Expansion',
    title: 'Minchi Apps joins the platform',
    body: 'We built the apps layer — POS, sales, stock, bills and staff — so teams could run daily operations at the source, with every action feeding organised records.',
    done: true,
  },
  {
    year: '2025',
    status: 'Growth',
    title: 'Minchi Pro opens the network',
    body: 'We opened the ecosystem to independent professionals — accountants, auditors, tax consultants, lawyers and advisors — working directly on organised business information.',
    done: true,
  },
  {
    year: '2026',
    status: 'Next up',
    title: 'Minchi AI comes alive',
    body: 'Intelligent analysis on top of organised data — plain-language answers, reports and insight for every decision, delivered through the same trusted platform.',
    done: false,
  },
  {
    year: '2027',
    status: 'Planned',
    title: 'One connected experience',
    body: 'Business, Apps, Pro and AI working as a single seamless flow — deeper automation, richer reporting and a smoother experience across the whole ecosystem.',
    done: false,
  },
  {
    year: '2028',
    status: 'Planned',
    title: 'Scaling beyond borders',
    body: 'Bringing the Minchi way of managing information to more industries and new markets — organised, verified and shared across professional networks.',
    done: false,
  },
];

const professionalGroups = [
  { name: 'Accountants', body: 'Work from organised financial records and clear operational information.' },
  { name: 'Auditors', body: 'Find audit-ready documentation and reliable trails without chasing records.' },
  { name: 'Tax consultants', body: 'Use structured business information for filings, reviews and planning.' },
  { name: 'HR consultants', body: 'Support people operations with organised staff and attendance information.' },
  { name: 'Lawyers', body: 'Access business documents and records prepared for professional work.' },
  { name: 'Business advisors', body: 'Turn dependable operational reports into confident advice.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About — Minchi"
        description="Minchi combines technology and professional services to help businesses manage information and operations more effectively."
      />
      <PageHero
        eyebrow="About Minchi"
        title={<>Technology and professional services, working together.</>}
        subtitle="Minchi combines technology and professional services to help businesses manage information and operations more effectively."
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <AboutIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* Mission */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-3">
            {values.map((item, i) => (
              <Reveal key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="border-t border-navy-200 pt-6">
                  <span className="font-display text-sm font-bold gradient-brand-text">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-navy-800">{item.title}</h3>
                  <p className="mt-4 text-navy-500 leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MinchiHQ */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">MinchiHQ</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  The home of Minchi.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  MinchiHQ is where the company behind the Minchi products comes together — strategy, technology, operations and partnerships. It is the centre that keeps every Minchi product aligned around one goal: a better way to manage business.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 space-y-4">
                  {[
                    { icon: Building2, text: 'One company, One product, One Ecosystem' },
                    { icon: Compass, text: 'Product direction and partnerships guided from one place' },
                    { icon: ShieldCheck, text: 'Standards for quality, security and service across everything we deliver' },
                  ].map((f) => (
                    <div key={f.text} className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4">
                      <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                      <span className="text-sm text-navy-700">{f.text}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-5 w-5 text-brand-orange" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">The company</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">Built on one belief.</h3>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    Businesses shouldn't drown in unorganised information. With the right mix of technology and people, every business — and every professional who serves them — can work from records they trust.
                  </p>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    Minchi exists to make that the default: organised information, shared freely between the people who earn it and the professionals who put it to work.
                  </p>
                  <p className="mt-6 font-display text-2xl font-semibold tracking-tightest text-white">
                    Business. <span className="gradient-brand-text">Refreshed.</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Roadmap</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built step by step. Planned for years ahead.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                Minchi has grown one careful step at a time — and the next steps are already mapped out.
              </p>
            </Reveal>
          </div>

          <div className="relative mt-16">
            <div className="absolute top-0 bottom-0 left-4 w-px bg-navy-100 sm:left-1/2 sm:-translate-x-px" aria-hidden />
            <div className="space-y-10">
              {roadmap.map((m, i) => (
                <Reveal key={m.year} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div
                    className={`relative flex gap-6 sm:w-1/2 ${
                      i % 2 === 0
                        ? 'sm:pr-12 sm:text-right sm:flex-row-reverse'
                        : 'sm:ml-auto sm:pl-12'
                    } pl-12 sm:pl-0 ${i % 2 !== 0 ? 'sm:pl-12' : ''}`}
                  >
                    <span
                      className={`absolute left-4 top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center sm:top-2 ${
                        i % 2 === 0 ? 'sm:left-full' : 'sm:left-0'
                      }`}
                      aria-hidden
                    >
                      <span className={`h-3 w-3 rounded-full ${m.done ? 'gradient-brand' : 'border-2 border-navy-300 bg-white'}`} />
                    </span>
                    <div
                      className={`w-full rounded-3xl p-7 lg:p-8 transition-all duration-500 hover:-translate-y-1 ${
                        m.done
                          ? 'bg-white border border-navy-100 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]'
                          : 'bg-navy-50/60 border border-dashed border-navy-200'
                      }`}
                    >
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${m.done ? 'bg-navy-50 text-navy-700' : 'bg-white text-navy-400 border border-navy-100'}`}>
                        {m.year} · {m.status}
                      </span>
                      <h3 className="mt-4 font-display text-xl font-semibold text-navy-800">{m.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-navy-500">{m.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Management team */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Leadership</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                The management team.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                The leadership that sets the direction of Minchi — across strategy, technology, operations and partnerships.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {managementTeam.map((m, i) => (
              <Reveal key={m.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    {m.icon === 'crown' && <Crown className="h-8 w-8 text-brand-orange transition-colors duration-300" />}
                    {m.icon === 'compass' && <Compass className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                    {m.icon === 'cpu' && <Cpu className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                    {m.icon === 'handshake' && <Handshake className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy-800">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold gradient-brand-text">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team groups */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The team</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                The people behind Minchi.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                Minchi is delivered by three groups working as one — technology, operations and a support team.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {teamGroups.map((t, i) => (
              <Reveal key={t.name} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <t.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{t.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Professional network */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Professional network</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Every professional who helps a business move forward.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 max-w-2xl text-lg text-navy-500 leading-relaxed">
                Minchi gives professionals a clearer information layer for the businesses they serve — organised, scoped and ready for better work.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {professionalGroups.map((group, i) => (
              <Reveal key={group.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl border border-navy-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-orange/30 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 group-hover:bg-navy-800 transition-colors duration-300">
                      <LineChart className="h-4 w-4 text-brand-orange" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-navy-800">{group.name}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-navy-500">{group.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings summary */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800 max-w-2xl">
              Business. Apps. Pro. One ecosystem.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <Reveal delay={1}>
              <div className="rounded-3xl bg-white border border-navy-100 p-8 lg:p-10 h-full">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Business</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">We manage your information.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  A dedicated team handles gathering, extracting, processing and reporting your business information — connecting staff and management with their professional network.
                </p>
                <Link to="/business" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10 h-full relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Apps</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">You manage your operations.</h3>
                  <p className="mt-3 text-navy-200 leading-relaxed">
                    Complete business apps including POS, giving your team the supporting tools to run sales, stock, bills, staff and more — all connected.
                  </p>
                  <Link to="/apps" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="rounded-3xl bg-white border-2 border-brand-orange/20 p-8 lg:p-10 h-full">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Pro</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Leverage Minchi.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  Partner with us, serve your own clients on organised information, or collaborate in the professional network built around the businesses Minchi serves.
                </p>
                <Link to="/pro" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <p className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Business. <span className="gradient-brand-text">Refreshed.</span>
            </p>
          </Reveal>
          <Reveal delay={1}>
            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
