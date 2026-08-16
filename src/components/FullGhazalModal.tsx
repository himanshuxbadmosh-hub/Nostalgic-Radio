import React, { useState } from 'react';
import { FullGhazal } from '../data/jaunEliaShayari';
import { X, BookOpen, Volume2, Copy, Check, Sparkles, Feather } from 'lucide-react';

interface FullGhazalModalProps {
  ghazal: FullGhazal | null;
  isOpen: boolean;
  onClose: () => void;
  onPlayVoice: (ghazal: FullGhazal) => void;
  isVoicePlaying: boolean;
}

export const FullGhazalModal: React.FC<FullGhazalModalProps> = ({
  ghazal,
  isOpen,
  onClose,
  onPlayVoice,
  isVoicePlaying,
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen || !ghazal) return null;

  const handleCopyFull = () => {
    const fullText = `${ghazal.title}\nकिताब: ${ghazal.book} (${ghazal.year || ''})\n\n` +
      ghazal.couplets.map((c, i) => `${i + 1}.\n${c.lines.join('\n')}\n(${c.linesRoman.join(' / ')})`).join('\n\n') +
      `\n\n— जौन एलिया (Jaun Elia)\n[The Old Vibes Radio]`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="full-ghazal-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        id="full-ghazal-modal-content"
        className="retro-radio-chassis rounded-3xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden border border-amber-500/40 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Glow */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-600 via-amber-300 to-amber-600" />

        {/* Modal Header */}
        <div className="p-5 border-b border-amber-500/20 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-400/80 shrink-0 bg-stone-900">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Jaun_Elia_%28Urdu_Poet%29.jpg/240px-Jaun_Elia_%28Urdu_Poet%29.jpg"
                alt="Jaun Elia"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-125"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-amber-200 text-base sm:text-lg">
                  {ghazal.title}
                </h3>
              </div>
              <p className="text-xs text-amber-400/70 font-mono">
                {ghazal.book} • {ghazal.theme}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-stone-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body: Scrollable All Couplets */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6 font-serif custom-scrollbar">
          {ghazal.couplets.map((couplet, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/15 hover:border-amber-500/30 transition-all text-center space-y-2 relative group"
            >
              <span className="absolute top-2 left-3 text-[10px] font-mono text-amber-500/60">
                शेर #{idx + 1}
              </span>

              <div className="space-y-1 pt-1">
                {couplet.lines.map((line, lIdx) => (
                  <p key={lIdx} className="text-base sm:text-lg text-amber-100 font-medium tracking-wide">
                    {line}
                  </p>
                ))}
              </div>

              <p className="text-xs text-amber-300/60 font-sans italic pt-1 border-t border-white/5">
                "{couplet.linesRoman.join(' / ')}"
              </p>
            </div>
          ))}

          {ghazal.trivia && (
            <div className="p-3.5 rounded-xl bg-black/40 border border-amber-500/20 text-xs text-stone-300 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-amber-300 font-semibold">प्रसंग व विवरण: </span>
                {ghazal.trivia}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 border-t border-amber-500/20 bg-black/50 flex items-center justify-between">
          <button
            onClick={() => onPlayVoice(ghazal)}
            className={`px-4 py-2 rounded-full font-medium text-xs flex items-center gap-2 transition-all cursor-pointer ${
              isVoicePlaying
                ? 'bg-amber-500 text-stone-950 shadow-[0_0_15px_#f59e0b]'
                : 'bg-amber-500/20 text-amber-200 border border-amber-500/40 hover:bg-amber-500/30'
            }`}
          >
            <Volume2 className={`w-3.5 h-3.5 ${isVoicePlaying ? 'animate-bounce' : ''}`} />
            <span>{isVoicePlaying ? 'जौन एलिया की आवाज़ बज रही है' : 'जौन एलिया की आवाज़ में सुनें'}</span>
          </button>

          <button
            onClick={handleCopyFull}
            className="px-3.5 py-2 rounded-full font-sans text-xs bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">कॉपी हो गई!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-amber-300" />
                <span>पूरी ग़ज़ल कॉपी करें</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
