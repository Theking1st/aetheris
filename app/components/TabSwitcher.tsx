'use client';

import { ReactNode } from 'react';

type TabOption = {
  id: string;
  label: string;
  icon: ReactNode;
};

interface TabSwitcherProps {
  options: TabOption[];
  activeTab: string;
  onChange: (tabId: 'web' | 'smarthouse') => void;
}

export default function TabSwitcher({ options, activeTab, onChange }: TabSwitcherProps) {
  return (
    <div className="flex justify-center mb-12">
      <div
        role="tablist"
        aria-label="Choix de division"
        className="inline-flex p-1 rounded-2xl"
        style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
      >
        {options.map((option) => (
          <button
            key={option.id}
            role="tab"
            id={`tab-${option.id}`}
            aria-selected={activeTab === option.id}
            aria-controls={`tabpanel-${option.id}`}
            tabIndex={activeTab === option.id ? 0 : -1}
            onClick={() => onChange(option.id as 'web' | 'smarthouse')}
            className="px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2"
            style={{
              background: activeTab === option.id ? "var(--surface)" : "transparent",
              color: activeTab === option.id ? "var(--text)" : "var(--text-muted)",
              boxShadow: activeTab === option.id ? "var(--shadow-sm)" : "none",
            }}
          >
            <span aria-hidden="true">{option.icon}</span>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
