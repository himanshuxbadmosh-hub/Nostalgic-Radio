import React from 'react';
import { Track } from '../types';
import { X, Sparkles, Heart, Radio, Disc3 } from 'lucide-react';

interface NostalgiaStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTrack: Track;
}

export const NostalgiaStoryModal: React.FC<NostalgiaStoryModalProps> = ({
  isOpen,
  onClose,
  currentTrack,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div
        id="nostalgia-story-modal"
        className="w-full max-w-lg bg-stone-900/95 border border-white/20 rounded-3xl p-6 shadow-2xl text-stone-100 flex flex-col max-h-[88vh] overflow-y-auto"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">The Old Vibes Radio</h3>
              <p className="text-xs text-white/60">Bollywood Nostalgia • 1990s & 2000s Golden Era</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Song Trivia Spotlight */}
        <div className="my-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Now Playing on The Old Vibes</span>
          </div>
          <h4 className="text-base font-bold text-white">{currentTrack.title}</h4>
          <p className="text-xs text-white/70 mt-0.5">
            <strong className="text-amber-200">{currentTrack.film}</strong> • <em>({currentTrack.year})</em>
          </p>
          {currentTrack.trivia && (
            <p className="text-xs text-stone-300 mt-2.5 leading-relaxed bg-black/30 p-2.5 rounded-xl border border-white/5">
              💡 {currentTrack.trivia}
            </p>
          )}
        </div>

        {/* Nostalgia Note */}
        <div className="space-y-3 text-xs text-white/80 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex gap-3">
            <Heart className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-medium mb-0.5">Why this era hits differently</strong>
              Before algorithmic feeds and 15-second soundbites, melodies had room to breathe. Acoustic string intros, soul-piercing harmonies, and timeless symphonic arrangements accompanied every monsoon drive and late-night reflection.
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex gap-3">
            <Disc3 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-medium mb-0.5">The roadside Chai Tapri ambiance</strong>
              From cutting chai in small glass tumblers to the soothing broadcast of an old radio on a wooden stool, The Old Vibes is dedicated to that calm, grounded feeling of listening together.
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-5 pt-3 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs transition-colors shadow-lg"
          >
            Back to Music
          </button>
        </div>
      </div>
    </div>
  );
};
