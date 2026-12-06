import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Loader2, Mail, MessageCircle, Users, Zap } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SocialLinks, { whatsappLink, WHATSAPP_DISPLAY } from '../components/SocialLinks';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const interestOptions = [
  'Business Management',
  'Apps',
  'AI',
  'Professional Services',
  'Investment / New Business Setup',
  'Multi-location Businesses',
  'Not sure',
] as const;

const CONTACT_EMAIL = 'minchihq@gmail.com';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [interest, setInterest] = useState<string>('Business Management');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get('name'),
      business: data.get('business'),
      email: data.get('email'),
      phone: data.get('phone'),
      interest: data.get('interest'),
      message: data.get('message'),
      _subject: 'New contact form message — minchihq.com',
      _template: 'table',
      _captcha: 'false',
    };
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      form.reset();
      setInterest('Business Management');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Seo
        title="Contact — Minchi"
        description="Talk to the Minchi team about business management, apps, AI, professional services, investment and multi-location operations."
      />
      <PageHero
        eyebrow="Contact"
        title={<>Let's talk.</>}
        subtitle="Tell us about your business and which Minchi solution you're interested in. Our team will get back to you."
      />

      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] items-start">
            {/* Form */}
            <Reveal delay={1}>
              <div className="rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-bold text-navy-800">Message sent.</h2>
                    <p className="mt-3 text-navy-500 max-w-sm">
                      Thank you for reaching out. Our team will be in touch shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:gap-3 transition-all duration-300"
                    >
                      Send another message
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Name" name="name" required placeholder="Jane Doe" />
                      <Field label="Business name" name="business" placeholder="Acme Ltd." />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Email" name="email" type="email" required placeholder="jane@acme.com" />
                      <Field label="WhatsApp" name="phone" type="tel" placeholder="+356 9999 0000" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-3">
                        Interested in
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {interestOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setInterest(opt)}
                            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                              interest === opt
                                ? 'bg-navy-800 text-white'
                                : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                        <input type="hidden" name="interest" value={interest} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell us about your business and what you need..."
                        className="w-full rounded-xl border border-navy-100 bg-navy-50/40 px-4 py-3 text-navy-800 placeholder:text-navy-300 outline-none transition-all duration-300 focus:border-navy-300 focus:bg-white focus:ring-2 focus:ring-navy-100"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)] disabled:opacity-70"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Let's Talk
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>

                    {status === 'error' && (
                      <p className="text-sm text-red-500">Something went wrong. Please try again.</p>
                    )}
                  </form>
                )}
              </div>
            </Reveal>

            {/* WhatsApp side panel */}
            <Reveal delay={2}>
              <div className="lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-3xl bg-navy-800 p-8 border border-navy-100">
                  <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand-orange/20 blur-2xl" />
                  <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-brand-yellow/10 blur-2xl" />

                  <div className="relative">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-orange" />
                      </span>
                      Usually replies within minutes
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-white leading-snug">
                      Prefer to talk first?
                      <br />
                      Chat with us on WhatsApp.
                    </h3>

                    <div className="mt-5 max-w-xs rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]">
                      <p className="text-sm text-navy-800 leading-relaxed">
                        Hi Minchi! I'd like to learn more about your solutions.
                      </p>
                      <p className="mt-1 text-right text-[10px] text-navy-400">now <span className="inline-block align-middle text-brand-orange">&#10003;&#10003;</span></p>
                    </div>

                    <a
                      href={whatsappLink("Hi Minchi! I'd like to learn more about your solutions.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-6 flex items-center justify-between gap-4 rounded-2xl gradient-brand px-5 py-4 text-white transition-all duration-300 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)] hover:brightness-105"
                    >
                      <span className="flex items-center gap-3">
                        <MessageCircle className="h-6 w-6" />
                        <span>
                          <span className="block font-display text-sm font-bold leading-tight">{WHATSAPP_DISPLAY}</span>
                          <span className="block text-xs text-white/85">Tap to open WhatsApp</span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <p className="mt-4 flex items-center gap-1.5 text-xs text-white/70">
                      <Zap className="h-3.5 w-3.5 text-brand-yellow" />
                      No forms, no waiting — straight to a real person.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl bg-navy-800 p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.18em] text-navy-300">Headquarters</p>
                  <p className="mt-2 font-display text-lg font-semibold">Minchi HQ</p>
                  <p className="mt-1 text-sm text-navy-200">Business. Refreshed.</p>
                </div>
              </div>
            </Reveal>

            {/* More ways to reach us */}
            <section className="relative pb-24 lg:pb-32">
              <div className="mx-auto max-w-7xl">
                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      icon: MessageCircle,
                      title: 'WhatsApp us',
                      body: 'The fastest way to reach a real person. Ask about any Minchi solution, pricing or a live walkthrough.',
                      action: 'Open WhatsApp',
                      href: whatsappLink("Hi Minchi! I'd like to learn more about your solutions."),
                      external: true,
                    },
                    {
                      icon: 'mail' as const,
                      title: 'Email us',
                      body: 'Send us the details at your own pace — we read everything and reply within one business day.',
                      action: CONTACT_EMAIL,
                      href: `mailto:${CONTACT_EMAIL}`,
                      external: false,
                    },
                    {
                      icon: 'users' as const,
                      title: 'Partner with us',
                      body: 'Accountants, auditors, consultants and advisors — join the Minchi Pro professional network.',
                      action: 'Explore Minchi Pro',
                      href: '/pro',
                      external: false,
                      internal: true,
                    },
                  ].map((c, i) => (
                    <Reveal key={c.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                      <a
                        href={c.href}
                        {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]"
                      >
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                          {c.icon === 'mail' ? (
                            <Mail className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                          ) : c.icon === 'users' ? (
                            <Users className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                          ) : (
                            <c.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                          )}
                        </span>
                        <h3 className="mt-5 font-display text-lg font-semibold text-navy-800">{c.title}</h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">{c.body}</p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 group-hover:gap-3">
                          {c.action}
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    </Reveal>
                  ))}
                </div>

                <Reveal>
                  <div className="mt-12 rounded-3xl border border-navy-100 bg-navy-50/40 px-8 py-10 sm:px-10">
                    <div className="grid gap-8 sm:grid-cols-3">
                      {[
                        { label: 'Response time', value: 'Within one business day', note: 'Often much faster on WhatsApp' },
                        { label: 'Hours', value: 'Mon – Sat, 9:00 – 18:00', note: 'Sri Lanka time (GMT+5:30)' },
                        { label: 'Best for', value: 'Owners, operators & professionals', note: 'Hotels, restaurants, shops and groups' },
                      ].map((d) => (
                        <div key={d.label}>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">{d.label}</p>
                          <p className="mt-2 font-display text-lg font-semibold text-navy-800">{d.value}</p>
                          <p className="mt-1 text-sm text-navy-500">{d.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <div className="mt-12 flex flex-col items-center gap-5 text-center">
                  <Reveal>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-400">Follow Minchi</p>
                  </Reveal>
                  <Reveal delay={1}>
                    <SocialLinks size="lg" className="justify-center [&_a]:border-navy-100 [&_a]:text-navy-600 [&_a:hover]:text-navy-800" />
                  </Reveal>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
        {label}{required && <span className="gradient-brand-text"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-navy-100 bg-navy-50/40 px-4 py-3 text-navy-800 placeholder:text-navy-300 outline-none transition-all duration-300 focus:border-navy-300 focus:bg-white focus:ring-2 focus:ring-navy-100"
      />
    </div>
  );
}
