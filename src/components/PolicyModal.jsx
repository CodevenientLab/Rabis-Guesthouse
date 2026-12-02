import React from 'react';
import { X } from 'lucide-react';
import { POLICIES } from '../data.js';

export default function PolicyModal({ type, onClose }) {
  const policy = POLICIES[type];
  if (!policy) return null;
  return (
    <div className="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-forest/70 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-title"
        className="modal-panel max-h-[85vh] w-full max-w-lg overflow-y-auto bg-cream p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="policy-title" className="font-serif text-3xl font-semibold text-forest">{policy.title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-muted hover:text-forest">
            <X size={22} />
          </button>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
          {policy.body.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </div>
  );
}
