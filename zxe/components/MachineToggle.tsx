'use client';

import { Machine } from '@/types';

interface MachineToggleProps {
  machine: Machine;
  onChange: (machine: Machine) => void;
  warning?: string | null;
}

export function MachineToggle({ machine, onChange, warning }: MachineToggleProps) {
  return (
    <div className="border border-gray-600 rounded p-2">
      <div className="text-xs text-gray-400 mb-1">Spectrum</div>
      <div className="flex gap-1">
        {(['48', '128'] as const).map((value) => (
          <button
            key={value}
            onClick={() => onChange(value)}
            aria-pressed={machine === value}
            className={`flex-1 px-2 py-1 rounded text-xs ${
              machine === value ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {value}K
          </button>
        ))}
      </div>
      {warning && (
        <p role="alert" className="mt-2 text-xs text-yellow-400">
          {warning}
        </p>
      )}
    </div>
  );
}
