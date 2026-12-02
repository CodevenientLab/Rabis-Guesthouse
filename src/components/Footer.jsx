import React from 'react';
import { PROPERTIES, WHATSAPP_NUMBER, DISPLAY_PHONE } from '../data.js';

export default function Footer({ onPolicy }) {
  const link = 'text-sand/80 hover:text-white';
  return (
    <footer className="bg-forest pb-16 text-sand sm:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl font-semibold text-white">Rabi’s Guest House</p>
          <p className="mt-3 text-sm leading-relaxed text-sand/80">
            Boutique accommodation in Libertas and Golf View, Mahikeng. Two properties, three room types, booked direct.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-bronze">Quick links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className={link} href="#top">Home</a></li>
            <li><a className={link} href="#properties">Properties</a></li>
            <li><a className={link} href="#rooms">Rooms</a></li>
            <li><a className={link} href="#stays">Stay packages</a></li>
            <li><a className={link} href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-bronze">Properties</h3>
          <ul className="mt-4 space-y-3 text-sm text-sand/80">
            {PROPERTIES.map((p) => (
              <li key={p.id}>{p.name}<br /><span className="text-sand/60">{p.address}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-bronze">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className={link} href={`tel:+${WHATSAPP_NUMBER}`}>{DISPLAY_PHONE}</a></li>
            <li>
              <a className={link} href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-sand/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Rabi’s Guest House & Studio Apartments. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <button type="button" className="hover:text-white" onClick={() => onPolicy('privacy')}>Privacy Notice</button>
            <button type="button" className="hover:text-white" onClick={() => onPolicy('terms')}>Booking Terms</button>
            <button type="button" className="hover:text-white" onClick={() => onPolicy('cancellation')}>Cancellation Policy</button>
          </div>
          <p>
            Designed & engineered by{' '}
            <a href="https://codevenient.co.za/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors hover:text-white">
              Codevenient Consulting
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
