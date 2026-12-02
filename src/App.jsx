import React, { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Menu, X, Wifi, Tv, Car, BadgePercent, ChevronDown } from 'lucide-react';
import {
  WHATSAPP_NUMBER, DISPLAY_PHONE, SUITES, STAY_PRESETS, PROPERTIES, WHY
} from './data.js';
import { formatDateISO, formatHumanDate, addDaysISO } from './dates.js';
import StayModal from './components/StayModal.jsx';
import PolicyModal from './components/PolicyModal.jsx';
import Footer from './components/Footer.jsx';
import { Reveal, CountUp, useScroll } from './motion.jsx';

const NAV = [
  { href: '#properties', label: 'Properties' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#why', label: 'Why Rabi’s' },
  { href: '#stays', label: 'Stay packages' },
  { href: '#contact', label: 'Contact' }
];
const WHY_ICONS = { wifi: Wifi, stream: Tv, park: Car, direct: BadgePercent };
const HERO_IMG = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80';

function Img({ src, fallback, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(e) => {
        if (fallback && e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
      }}
    />
  );
}

const HERO_WORDS = 'Where Business Travel Meets a Quiet, Comfortable Stay'.split(' ');
const eyebrow = 'text-xs font-semibold uppercase tracking-[0.2em] text-bronze';

export default function App() {
  const todayStr = useMemo(() => formatDateISO(new Date()), []);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [roomFilter, setRoomFilter] = useState('all');
  const [stayOpen, setStayOpen] = useState(false);
  const [policyType, setPolicyType] = useState(null);
  const [step, setStep] = useState(1);
  const [preset, setPreset] = useState('business');
  const [suiteKey, setSuiteKey] = useState('garden');
  const [guests, setGuests] = useState('2 Guests');
  const [checkin, setCheckin] = useState(todayStr);
  const [nights, setNights] = useState(1);
  const [preferences, setPreferences] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [specialNote, setSpecialNote] = useState('');
  const [validationError, setValidationError] = useState('');
  const [copyFeedback, setCopyFeedback] = useState('');
  const { y: scrollY, p: progress } = useScroll();
  const scrolled = scrollY > 24;

  const activeSuite = SUITES[suiteKey] || SUITES.garden;
  const checkoutISO = useMemo(() => addDaysISO(checkin, nights), [checkin, nights]);
  const totalDirect = activeSuite.directRate * nights;
  const totalSavings = (activeSuite.otaRate - activeSuite.directRate) * nights;

  const unlockedPerks = useMemo(() => {
    const list = [{ id: 1, title: '10% Direct Rate Advantage' }];
    if (nights >= 2) list.push({ id: 2, title: 'Early Check-In / Late Check-Out Priority' });
    if (nights >= 4) list.push({ id: 3, title: 'VIP Work & Stream Welcome Pack' });
    return list;
  }, [nights]);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setStayOpen(false); setPolicyType(null); setMenuOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = stayOpen || policyType ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [stayOpen, policyType]);

  const openPlanner = (atStep = 1) => { setStep(atStep); setValidationError(''); setCopyFeedback(''); setStayOpen(true); };

  const applyPreset = (key) => {
    const found = STAY_PRESETS.find((p) => p.key === key);
    if (!found) return;
    setPreset(found.key); setNights(found.nights); setGuests(found.guests);
  };
  const launchPreset = (key) => { applyPreset(key); openPlanner(1); };
  const selectSuite = (key) => { if (SUITES[key]) { setSuiteKey(key); openPlanner(2); } };
  const adjustNights = (delta) => { setNights((n) => Math.min(14, Math.max(1, n + delta))); setPreset(''); };
  const togglePreference = (pref) =>
    setPreferences((prev) => (prev.includes(pref) ? prev.filter((i) => i !== pref) : [...prev, pref]));

  const summaryText = () => {
    const perks = unlockedPerks.map((p) => p.title).join(', ');
    return [
      'Hello Muhammed & Farhaan (Rabi’s Guest House),',
      'Here is my stay enquiry for a direct reservation:',
      '',
      `• Guest Name: ${guestName.trim()}`,
      `• Property: ${activeSuite.property} (${activeSuite.address})`,
      `• Room: ${activeSuite.name}`,
      `• Check-In: ${formatHumanDate(checkin)} (14:00 to 22:00)`,
      `• Check-Out: ${formatHumanDate(checkoutISO)} (05:00 to 10:00)`,
      `• Duration & Occupancy: ${nights} ${nights === 1 ? 'Night' : 'Nights'} | ${guests}`,
      `• Direct Stay Estimate: R${totalDirect.toLocaleString('en-ZA')} (R${totalSavings.toLocaleString('en-ZA')} less than booking platforms)`,
      `• Direct Perks: ${perks}`,
      preferences.length ? `• Arrival Preferences: ${preferences.join(', ')}` : null,
      specialNote.trim() ? `• Guest Note: ${specialNote.trim()}` : null
    ].filter(Boolean).join('\n');
  };

  const nameOk = () => guestName.trim().length >= 2;

  const sendWhatsApp = () => {
    setValidationError(''); setCopyFeedback('');
    if (!nameOk()) { setValidationError('Please enter your full name so the hosts can respond to your enquiry.'); return; }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText())}`, '_blank', 'noopener,noreferrer');
  };

  const copyDetails = () => {
    setValidationError(''); setCopyFeedback('');
    if (!nameOk()) { setValidationError('Please enter your full name before copying your details.'); return; }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(summaryText())
        .then(() => setCopyFeedback('Details copied to clipboard.'))
        .catch(() => setValidationError('Copy failed. Please use Send on WhatsApp instead.'));
    } else {
      setValidationError('Copy is not supported in this browser. Please use Send on WhatsApp instead.');
    }
  };

  const filteredSuites = useMemo(() => {
    const all = Object.values(SUITES);
    return roomFilter === 'all' ? all : all.filter((r) => r.category === roomFilter);
  }, [roomFilter]);

  const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const propRoomCount = (id) => Object.values(SUITES).filter((r) => r.category === id).length;

  const planner = {
    step, setStep, onClose: () => setStayOpen(false), todayStr, preset, applyPreset, checkin, setCheckin,
    guests, setGuests, nights, adjustNights, checkoutISO, suiteKey, setSuiteKey, activeSuite,
    totalDirect, totalSavings, unlockedPerks, preferences, togglePreference, guestName, setGuestName,
    specialNote, setSpecialNote, validationError, copyFeedback, sendWhatsApp, copyDetails
  };

  return (
    <div id="top" className={loaded ? 'ready' : ''}>
      <div className={`splash fixed inset-0 z-[70] flex items-center justify-center bg-forest ${loaded ? 'splash-hide' : ''}`} aria-hidden={loaded}>
        <p className="font-serif text-3xl text-cream">Loading Rabi’s…</p>
      </div>

      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[45] h-0.5 origin-left bg-bronze" style={{ transform: `scaleX(${progress})` }} />
      <header className={`header-drop fixed inset-x-0 top-0 z-40 border-b bg-cream/95 backdrop-blur transition-shadow duration-300 ${scrolled ? 'border-sand shadow-md' : 'border-sand/70'}`}>
        <div className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[height] duration-300 ${scrolled ? 'h-14' : 'h-16 sm:h-[72px]'}`}>
          <a href="#top" className="font-serif text-xl font-semibold leading-none text-forest">
            Rabi’s <span className="hidden text-sm font-medium text-muted sm:inline">Guest House & Studio Apartments</span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium text-ink lg:flex">
            {NAV.map((n) => <a key={n.href} href={n.href} className="link-line pb-0.5 hover:text-bronze-dark">{n.label}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => openPlanner(1)} className="btn-sheen hidden bg-forest px-5 py-2.5 text-sm font-semibold text-cream hover:bg-forest-soft sm:block">Book Now</button>
            <button type="button" className="p-1 lg:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-sand bg-cream px-5 pb-5 lg:hidden">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="block border-b border-sand/60 py-3 text-sm font-medium">{n.label}</a>
            ))}
            <button type="button" onClick={() => { setMenuOpen(false); openPlanner(1); }} className="mt-4 w-full bg-forest py-3 text-sm font-semibold text-cream">Book Now</button>
          </nav>
        )}
      </header>

      <main>
        <section className="relative flex min-h-screen items-center bg-forest pt-16 text-cream">
          <div className="absolute inset-0 overflow-hidden" style={{ transform: `translateY(${Math.min(scrollY, 900) * 0.25}px)` }}>
            <img src={HERO_IMG} alt="Guest room at Rabi’s Guest House, Mahikeng" className="kenburns h-[115%] w-full object-cover opacity-45" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-forest/30" />
          <div className="relative mx-auto w-full max-w-6xl px-5 py-20">
            <p className={`${eyebrow} hero-in`} style={{ "--d": "300ms" }}>Mahikeng · North West Province</p>
            <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.6rem,9vw,4.75rem)] font-semibold leading-[1.05]">
              {HERO_WORDS.map((w, i) => (
                <span key={i} className="word mr-[0.25em]"><span style={{ "--d": `${450 + i * 90}ms` }}>{w}</span></span>
              ))}
            </h1>
            <p className="hero-in mt-6 max-w-xl text-base leading-relaxed text-sand sm:text-lg" style={{ "--d": "1100ms" }}>
              Two properties in Libertas and Golf View. Work-ready rooms, secure parking and a better rate when you book direct.
            </p>
            <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={{ "--d": "1250ms" }}>
              <a href="#rooms" className="btn-sheen bg-bronze text-center px-7 py-3.5 text-sm font-semibold text-white hover:bg-bronze-dark">View Rooms</a>
              <button type="button" onClick={() => openPlanner(1)} className="btn-sheen border border-cream/70 px-7 py-3.5 text-sm font-semibold hover:bg-cream hover:text-forest">Plan Your Stay</button>
            </div>

            <form
              className="hero-in mt-10 grid max-w-3xl items-end gap-4 bg-cream p-5 text-ink shadow-2xl sm:mt-12 sm:grid-cols-[1fr_1fr_auto]" style={{ "--d": "1450ms" }}
              onSubmit={(e) => { e.preventDefault(); openPlanner(2); }}
            >
              <p className="text-sm text-muted sm:col-span-3">
                <span className="font-semibold text-forest">Plan your dates.</span> Availability is confirmed by the hosts on WhatsApp.
              </p>
              <div>
                <label htmlFor="hero-in" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">Check-in</label>
                <input id="hero-in" type="date" min={todayStr} value={checkin} onChange={(e) => setCheckin(e.target.value || todayStr)} className="w-full border border-sand bg-white px-3 py-2.5 text-sm" />
              </div>
              <div>
                <label htmlFor="hero-out" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">Check-out</label>
                <input
                  id="hero-out"
                  type="date"
                  min={addDaysISO(checkin, 1)}
                  value={checkoutISO}
                  onChange={(e) => {
                    const diff = Math.round((new Date(`${e.target.value}T00:00:00`) - new Date(`${checkin}T00:00:00`)) / 86400000);
                    if (diff >= 1) { setNights(Math.min(14, diff)); setPreset(''); }
                  }}
                  className="w-full border border-sand bg-white px-3 py-2.5 text-sm"
                />
              </div>
              <button type="submit" className="btn-sheen bg-forest px-7 py-3 text-sm font-semibold text-cream hover:bg-forest-soft">Search</button>
            </form>
          </div>
          <a href="#properties" aria-label="Scroll to properties" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-xs uppercase tracking-widest text-sand/70 sm:flex">
            Scroll <ChevronDown size={16} className="bob" />
          </a>
        </section>

        <section aria-label="At a glance" className="border-b border-sand bg-white">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-5 py-8 text-center md:grid-cols-4">
            {[[2, '', 'Properties'], [3, '', 'Room types'], [10, '%', 'Direct booking saving'], [null, '', 'Check-in from 14:00']].map(([n, suf, l], i) => (
              <Reveal key={l} anim="drop" delay={i * 120}>
                <dd className="font-serif text-4xl font-semibold text-forest">{n === null ? '14:00' : <CountUp end={n} suffix={suf} />}</dd>
                <dt className="mt-1 text-xs uppercase tracking-widest text-muted">{l}</dt>
              </Reveal>
            ))}
          </dl>
        </section>

        <section id="properties" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal anim="drop">
            <p className={eyebrow}>Our Properties</p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,6vw,3rem)] font-semibold text-forest">Two Properties, One Standard</h2>
            <p className="mt-4 max-w-2xl text-muted">Each property has its own address and character. Choose the one that suits your stay and confirm your arrival address when you book.</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROPERTIES.map((p, i) => (
              <Reveal key={p.id} anim={i % 2 ? "right" : "left"} delay={i * 150}>
              <a
                href="#rooms"
                onClick={() => setRoomFilter(p.id)}
                className="lift group relative block overflow-hidden bg-forest text-cream"
              >
                <Img src={p.image} fallback="https://placehold.co/1000x700/E2DDD2/18221E?text=Rabi%27s" alt={`${p.name} exterior, ${p.suburb}`} className="h-72 w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110 sm:h-80 motion-reduce:transition-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent" />
                <span className="absolute left-4 top-4 bg-bronze px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  {propRoomCount(p.id)} room {propRoomCount(p.id) === 1 ? 'type' : 'types'}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-serif text-3xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-widest text-sand/80">{p.address}</p>
                  <p className="mt-3 max-w-md text-sm text-sand">{p.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-bronze">View Rooms <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" /></span>
                </div>
              </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="rooms" className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal anim="drop">
              <p className={eyebrow}>Stay & Rooms</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,6vw,3rem)] font-semibold text-forest">Find Your Room</h2>
            </Reveal>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter rooms by property">
              {[['all', 'All rooms'], ...PROPERTIES.map((p) => [p.id, p.suburb])].map(([key, name]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={roomFilter === key}
                  onClick={() => setRoomFilter(key)}
                  className={`border px-4 py-2 text-sm font-medium ${roomFilter === key ? 'border-forest bg-forest text-cream' : 'border-sand hover:border-bronze'}`}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredSuites.map((r, i) => (
                <Reveal as="article" key={`${roomFilter}-${r.id}`} anim="rise" delay={i * 130} className="lift group flex flex-col border border-sand bg-cream">
                  <div className="overflow-hidden">
                    <Img src={r.image} fallback={r.fallback} alt={`${r.name} at ${r.property}`} className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">{r.badge}</p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">{r.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{r.cardDesc}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {r.tags.map((t) => <li key={t} className="border border-sand bg-white px-2.5 py-1 text-xs text-muted">{t}</li>)}
                    </ul>
                    <div className="mt-auto pt-6">
                      <p className="text-sm text-muted">
                        <span className="font-serif text-3xl font-semibold text-forest">R{r.directRate.toLocaleString('en-ZA')}</span> per night direct
                        <span className="ml-2 text-xs line-through">R{r.otaRate.toLocaleString('en-ZA')}</span>
                      </p>
                      <button type="button" onClick={() => selectSuite(r.id)} className={`btn-sheen mt-4 w-full px-5 py-3 text-sm font-semibold ${r.accentBtn}`}>Reserve This Room</button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal anim="left">
              <p className={eyebrow}>Why Rabi’s</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,6vw,3rem)] font-semibold text-forest">Built for people who travel to work.</h2>
              <p className="mt-4 text-muted">Reliable rooms, quick replies from the hosts and a rate that rewards booking direct.</p>
            </Reveal>
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {WHY.map((w, i) => {
                const Icon = WHY_ICONS[w.key];
                return (
                  <Reveal as="li" key={w.key} anim="drop" delay={i * 130} className="group border-t border-sand pt-5">
                    <Icon size={22} className="text-bronze transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" aria-hidden="true" />
                    <h3 className="mt-3 text-lg font-semibold text-forest">{w.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{w.text}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="stays" className="bg-forest py-20 text-cream">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal anim="drop">
              <p className={eyebrow}>Stay Packages</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,6vw,3rem)] font-semibold">Start from a stay that fits</h2>
            </Reveal>
            <div className="mt-10 grid gap-px bg-white/15 md:grid-cols-3">
              {STAY_PRESETS.map((p, i) => (
                <Reveal key={p.key} anim="scale" delay={i * 130} className="bg-forest">
                <button type="button" onClick={() => launchPreset(p.key)} className="group block h-full w-full p-7 text-left transition-colors hover:bg-forest-soft">
                  <span className="block font-serif text-2xl font-semibold">{p.title}</span>
                  <span className="mt-2 block text-sm text-sand/80">{p.subtitle} · {p.guests}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-bronze">Plan this stay <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" /></span>
                </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 py-20 text-center">
          <Reveal anim="drop">
            <h2 className="font-serif text-[clamp(2rem,6vw,3rem)] font-semibold text-forest">Prefer WhatsApp? So do we.</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">Message the hosts directly for quotes, availability and booking help. You can also call {DISPLAY_PHONE}.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:flex sm:flex-wrap sm:justify-center">
            {PROPERTIES.map((p, i) => (
              <Reveal key={p.id} anim="rise" delay={i * 150}>
              <a
                href={waLink(`Hi Rabi’s, I’d like to enquire about ${p.name} (${p.suburb}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="lift block min-w-60 border border-forest px-6 py-4 text-left hover:bg-forest hover:text-cream"
              >
                <span className="block text-xs uppercase tracking-widest text-bronze">Chat: {p.suburb}</span>
                <span className="mt-1 block text-sm font-semibold">{p.address.split(',')[0]}</span>
              </a>
              </Reveal>
            ))}
          </div>
          <a href={`tel:+${WHATSAPP_NUMBER}`} className="mt-6 inline-block text-sm font-semibold text-bronze-dark underline underline-offset-4">Call {DISPLAY_PHONE}</a>
        </section>
      </main>

      <Footer onPolicy={setPolicyType} />
      <div className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-px bg-forest pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(0,0,0,.4)] transition-transform duration-500 sm:hidden ${scrollY > 500 && !stayOpen ? 'translate-y-0' : 'translate-y-full'}`}>
        <button type="button" onClick={() => openPlanner(1)} className="py-4 text-sm font-semibold text-cream">Book Now</button>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="bg-bronze py-4 text-center text-sm font-semibold text-white">WhatsApp</a>
      </div>
      {stayOpen && <StayModal s={planner} />}
      <PolicyModal type={policyType} onClose={() => setPolicyType(null)} />
    </div>
  );
}
