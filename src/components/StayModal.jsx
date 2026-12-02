import React from 'react';
import { X, Check, Copy, Phone } from 'lucide-react';
import { SUITES, STAY_PRESETS, PREFERENCE_OPTIONS } from '../data.js';
import { formatHumanDate } from '../dates.js';

const field = 'w-full border border-sand bg-white px-3 py-2.5 text-sm focus:border-bronze';
const label = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted';

export default function StayModal({ s }) {
  const { step, setStep, onClose } = s;
  const next = step < 3 ? () => setStep(step + 1) : null;

  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-forest/70 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="stay-title"
        className="modal-panel max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-cream p-5 pb-8 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-bronze">Step {step} of 3</p>
            <h2 id="stay-title" className="mt-1 font-serif text-3xl font-semibold text-forest">
              {step === 1 ? 'Plan your stay' : step === 2 ? 'Choose your room' : 'Review and send'}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-muted hover:text-forest">
            <X size={22} />
          </button>
        </div>

        {step === 1 && (
          <div key={step} className="step-in mt-6 space-y-5">
            <div className="grid gap-3 sm:grid-cols-3">
              {STAY_PRESETS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => s.applyPreset(p.key)}
                  className={`border p-3 text-left text-sm ${s.preset === p.key ? 'border-forest bg-forest text-cream' : 'border-sand bg-white hover:border-bronze'}`}
                >
                  <span className="block font-semibold">{p.title}</span>
                  <span className="mt-0.5 block text-xs opacity-80">{p.subtitle}</span>
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="sp-checkin">Check-in</label>
                <input id="sp-checkin" type="date" min={s.todayStr} value={s.checkin} onChange={(e) => s.setCheckin(e.target.value || s.todayStr)} className={field} />
              </div>
              <div>
                <label className={label} htmlFor="sp-guests">Guests</label>
                <select id="sp-guests" value={s.guests} onChange={(e) => s.setGuests(e.target.value)} className={field}>
                  {['1 Guest', '2 Guests', '3 Guests', '4 Guests'].map((g) => <option key={g}>{g}</option>)}
                </select>
              </div>
            </div>
            <div>
              <span className={label}>Nights</span>
              <div className="inline-flex items-center border border-sand bg-white">
                <button type="button" aria-label="Fewer nights" onClick={() => s.adjustNights(-1)} className="px-4 py-2 text-lg hover:bg-sand/50">-</button>
                <span className="min-w-24 px-3 text-center text-sm font-semibold">{s.nights} {s.nights === 1 ? 'night' : 'nights'}</span>
                <button type="button" aria-label="More nights" onClick={() => s.adjustNights(1)} className="px-4 py-2 text-lg hover:bg-sand/50">+</button>
              </div>
              <p className="mt-2 text-xs text-muted">Check-out: {formatHumanDate(s.checkoutISO)}</p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div key={step} className="step-in mt-6 space-y-3">
            {Object.values(SUITES).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => s.setSuiteKey(r.id)}
                aria-pressed={s.suiteKey === r.id}
                className={`flex w-full items-center justify-between gap-4 border p-4 text-left ${s.suiteKey === r.id ? 'border-forest bg-white ring-1 ring-forest' : 'border-sand bg-white hover:border-bronze'}`}
              >
                <span>
                  <span className="block font-semibold text-forest">{r.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{r.property}, {r.suburb}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-sm font-semibold text-forest">R{r.directRate.toLocaleString('en-ZA')}</span>
                  <span className="block text-xs text-muted">per night</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {step === 3 && (
          <div key={step} className="step-in mt-6 space-y-5">
            <dl className="grid gap-x-6 gap-y-2 border border-sand bg-white p-4 text-sm sm:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-wider text-muted">Room</dt><dd className="font-semibold">{s.activeSuite.name}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted">Property</dt><dd>{s.activeSuite.property}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted">Check-in</dt><dd>{formatHumanDate(s.checkin)}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted">Check-out</dt><dd>{formatHumanDate(s.checkoutISO)}</dd></div>
              <div className="sm:col-span-2 border-t border-sand pt-2">
                <dt className="text-xs uppercase tracking-wider text-muted">Direct estimate, {s.nights} {s.nights === 1 ? 'night' : 'nights'}, {s.guests}</dt>
                <dd className="font-serif text-2xl font-semibold text-forest">R{s.totalDirect.toLocaleString('en-ZA')} <span className="font-sans text-xs font-normal text-bronze-dark">saves R{s.totalSavings.toLocaleString('en-ZA')} against booking platforms</span></dd>
              </div>
            </dl>
            <ul className="space-y-1 text-sm text-muted">
              {s.unlockedPerks.map((p) => (
                <li key={p.id} className="flex items-center gap-2"><Check size={14} className="text-bronze" />{p.title}</li>
              ))}
            </ul>
            <fieldset>
              <legend className={label}>Arrival preferences</legend>
              <div className="flex flex-wrap gap-2">
                {PREFERENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={s.preferences.includes(opt)}
                    onClick={() => s.togglePreference(opt)}
                    className={`border px-3 py-1.5 text-xs ${s.preferences.includes(opt) ? 'border-forest bg-forest text-cream' : 'border-sand bg-white hover:border-bronze'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label className={label} htmlFor="sp-name">Full name</label>
              <input id="sp-name" type="text" autoComplete="name" value={s.guestName} onChange={(e) => s.setGuestName(e.target.value)} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="sp-note">Note for the hosts (optional)</label>
              <textarea id="sp-note" rows={3} value={s.specialNote} onChange={(e) => s.setSpecialNote(e.target.value)} className={field} />
            </div>
            <p className="text-xs text-muted">
              This sends an enquiry, not a confirmed booking. Your details are only placed in the WhatsApp message you send.
            </p>
            {s.validationError && <p role="alert" className="text-sm text-red-700">{s.validationError}</p>}
            {s.copyFeedback && <p role="status" className="text-sm text-bronze-dark">{s.copyFeedback}</p>}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 [&>div]:w-full [&>div>button]:flex-1 sm:[&>div]:w-auto">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="px-4 py-3 text-sm font-semibold text-muted hover:text-forest">Back</button>
          ) : <span />}
          {next ? (
            <button type="button" onClick={next} className="bg-forest px-7 py-3 text-sm font-semibold text-cream hover:bg-forest-soft">Continue</button>
          ) : (
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={s.copyDetails} className="inline-flex items-center gap-2 border border-forest px-5 py-3 text-sm font-semibold text-forest hover:bg-forest hover:text-cream">
                <Copy size={16} /> Copy details
              </button>
              <button type="button" onClick={s.sendWhatsApp} className="btn-sheen inline-flex items-center gap-2 bg-bronze px-6 py-3 text-sm font-semibold text-white hover:bg-bronze-dark">
                <Phone size={16} /> Send on WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
