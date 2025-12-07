'use client';

interface EffectSelectorProps {
  selectedEffect: string;
  onEffectChange: (effect: string) => void;
}

const effects = [
  { id: 'zoom', name: 'Zoom In', icon: '🔍', description: 'Smooth zoom effect' },
  { id: 'pan-right', name: 'Pan Right', icon: '➡️', description: 'Pan from left to right' },
  { id: 'pan-left', name: 'Pan Left', icon: '⬅️', description: 'Pan from right to left' },
  { id: 'fade', name: 'Fade In', icon: '✨', description: 'Fade in effect' },
  { id: 'rotate', name: 'Rotate', icon: '🔄', description: 'Full rotation' },
  { id: 'slide-up', name: 'Slide Up', icon: '⬆️', description: 'Slide from bottom' },
  { id: 'ken-burns', name: 'Ken Burns', icon: '🎬', description: 'Zoom + pan combo' },
];

export default function EffectSelector({ selectedEffect, onEffectChange }: EffectSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {effects.map((effect) => (
        <button
          key={effect.id}
          onClick={() => onEffectChange(effect.id)}
          className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
            selectedEffect === effect.id
              ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/30'
              : 'border-gray-600 bg-gray-700/50 hover:border-purple-400 hover:bg-gray-700'
          }`}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl">{effect.icon}</span>
            <div>
              <div className="font-semibold text-white">{effect.name}</div>
              <div className="text-xs text-gray-400 mt-1">{effect.description}</div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
