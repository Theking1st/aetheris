'use client';

import { useEffect } from 'react';
import { useState } from 'react';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    ['Services', '#services'],
    ['Tarifs', '#tarifs'],
    ['Équipe', '#equipe'],
    ['FAQ', '#faq'],
    ['Contact', '#contact'],
  ];

  // Ferme le menu avec la touche Échap (accessibilité clavier)
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Hamburger button */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
        style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
      >
        <span
          style={{
            width: 20,
            height: 2,
            background: 'var(--text)',
            borderRadius: 2,
            transition: 'all 0.3s var(--ease-spring)',
            transform: isOpen ? 'rotate(45deg) translate(4px, 4px)' : 'rotate(0deg)',
          }}
        />
        <span
          style={{
            width: 20,
            height: 2,
            background: 'var(--text)',
            borderRadius: 2,
            transition: 'all 0.3s var(--ease-spring)',
            opacity: isOpen ? 0 : 1,
          }}
        />
        <span
          style={{
            width: 20,
            height: 2,
            background: 'var(--text)',
            borderRadius: 2,
            transition: 'all 0.3s var(--ease-spring)',
            transform: isOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'rotate(0deg)',
          }}
        />
      </button>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          style={{ background: 'rgba(15, 15, 35, 0.5)' }}
          onClick={() => setIsOpen(false)}
        >
          <div
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            className="absolute right-0 top-0 h-full w-64 p-6"
            style={{
              background: 'var(--surface)',
              borderLeft: '1px solid var(--border)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-4 mt-16">
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="nav-link text-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4">
                <a
                  href="#contact"
                  className="btn btn-primary w-full"
                  onClick={() => setIsOpen(false)}
                  style={{ padding: '0.75rem 1.5rem' }}
                >
                  Démarrer →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
