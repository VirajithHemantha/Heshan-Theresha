import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Sparkles, User, Link as LinkIcon, ArrowLeft, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { WEDDING } from '../config/wedding';
import {
  GUEST_PREFIXES,
  type GuestPrefix,
  buildDisplayName,
  buildGreeting,
  buildInviteUrl,
} from '../utils/guest';

type Generated = { displayName: string; url: string };

function buildMessage({ displayName, url }: Generated): string {
  return `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${url}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groom.name} & ${WEDDING.bride.name}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers that block the async clipboard API
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  }
}

const fieldCls =
  'w-full bg-white px-6 py-4 rounded-full border border-stone-200/80 focus:ring-2 focus:ring-brand-lavender/30 focus:border-brand-plum/40 outline-none transition-all font-serif text-lg shadow-inner text-stone-800';
const labelCls =
  'block text-xs uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 flex items-center gap-2 ml-1';

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<GuestPrefix>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<Generated | null>(null);
  const [copiedWhat, setCopiedWhat] = useState<'link' | 'message' | null>(null);

  const livePreviewName = buildDisplayName(prefix, guestName);
  const isStale = generated !== null && generated.displayName !== livePreviewName;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = buildDisplayName(prefix, guestName);
    if (!displayName) {
      toast.error('Please enter a guest name');
      return;
    }
    setGenerated({ displayName, url: buildInviteUrl(window.location.origin, displayName) });
    setCopiedWhat(null);
    toast.success('Invitation link generated!');
  };

  const handleCopy = async (what: 'link' | 'message') => {
    if (!generated) return;
    const ok = await copyText(what === 'link' ? generated.url : buildMessage(generated));
    if (ok) {
      setCopiedWhat(what);
      toast.success(what === 'link' ? 'Link copied!' : 'Message copied!');
      setTimeout(() => setCopiedWhat((c) => (c === what ? null : c)), 2500);
    } else {
      toast.error('Could not copy. Please select the text and copy it manually.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-blush py-12 px-4 sm:px-6 lg:px-8 font-sans text-stone-800 relative overflow-hidden selection:bg-brand-plum/20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex justify-between items-center gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 border border-brand-lavender/40 text-stone-600 hover:text-brand-plum hover:bg-white transition-all shadow-sm font-medium text-sm group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Invitation
          </a>
          <span className="px-4 py-1.5 rounded-full bg-brand-rose border border-brand-lavender/30 text-brand-plum text-xs font-bold uppercase tracking-widest shadow-sm">
            Admin
          </span>
        </div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <Sparkles className="w-5 h-5 text-brand-plum" />
            <span className="text-brand-plum uppercase tracking-[0.5em] text-xs font-bold">Invitation Link Generator</span>
            <Sparkles className="w-5 h-5 text-brand-plum" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-display text-stone-800 tracking-tight mb-3">
            {WEDDING.groom.name} <span className="italic font-light text-brand-plum">&amp;</span> {WEDDING.bride.name}
          </h1>
          <p className="text-stone-500 font-serif italic text-lg max-w-xl mx-auto">
            Create a personalized invitation link and WhatsApp message for each guest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(176,137,104,0.15)] relative overflow-hidden self-start"
          >
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-rose via-brand-plum to-brand-rose" />

            <form onSubmit={handleGenerate} className="space-y-6">
              <div>
                <label htmlFor="prefix" className={labelCls}>
                  <User className="w-4 h-4 text-brand-plum" /> Select Prefix
                </label>
                <select
                  id="prefix"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value as GuestPrefix)}
                  className={`${fieldCls} cursor-pointer`}
                >
                  {GUEST_PREFIXES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="guestName" className={labelCls}>
                  <User className="w-4 h-4 text-brand-plum" /> Guest Name
                </label>
                <input
                  id="guestName"
                  type="text"
                  required
                  autoComplete="off"
                  placeholder="e.g. Sanjaya"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className={`${fieldCls} italic placeholder:text-stone-400`}
                />
                <p className="mt-3 ml-1 text-sm text-stone-500 font-serif">
                  Shown as:{' '}
                  <span className="font-semibold text-brand-plum">{livePreviewName || '—'}</span>
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-stone-800 text-brand-rose py-5 rounded-full tracking-[0.3em] font-bold text-xs uppercase hover:bg-stone-900 transition-all shadow-[0_10px_20px_rgba(0,0,0,0.15)] active:scale-[0.98] flex items-center justify-center gap-3"
              >
                <LinkIcon className="w-4 h-4 text-brand-plum" />
                Generate Link
              </button>
            </form>
          </motion.div>

          {/* Result */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(176,137,104,0.15)] space-y-6 min-w-0"
          >
            <div>
              <h3 className="font-serif text-2xl text-stone-800 mb-3 flex items-center gap-2">
                <LinkIcon className="w-5 h-5 text-brand-plum" /> Generated Link
              </h3>
              {generated ? (
                <a
                  href={generated.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 bg-stone-50 rounded-2xl border border-stone-200/80 font-mono text-sm text-brand-plum break-all hover:bg-white transition-colors"
                >
                  {generated.url}
                </a>
              ) : (
                <div className="p-4 border-2 border-dashed border-stone-200 rounded-2xl text-stone-400 font-serif italic">
                  Fill in the form and click Generate Link.
                </div>
              )}
              {isStale && (
                <p className="mt-2 ml-1 text-xs text-amber-700">
                  The form has changed. Click Generate Link again to update.
                </p>
              )}
            </div>

            {generated && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-plum mb-3 flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Message Preview
                </p>
                <div className="text-sm text-stone-700 font-serif whitespace-pre-wrap break-words leading-relaxed bg-stone-50 p-5 rounded-2xl border border-stone-200/80 max-h-80 overflow-y-auto">
                  {buildMessage(generated)}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={!generated}
                onClick={() => handleCopy('link')}
                className="flex-1 bg-brand-plum text-white py-3.5 px-6 rounded-full tracking-[0.2em] font-bold text-[11px] uppercase hover:bg-brand-plum/90 transition-all shadow-md flex items-center justify-center gap-2 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                {copiedWhat === 'link' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedWhat === 'link' ? 'Link copied!' : 'Copy Link Only'}
              </button>
              <button
                type="button"
                disabled={!generated}
                onClick={() => handleCopy('message')}
                className="flex-1 bg-brand-rose text-brand-plum py-3.5 px-6 rounded-full tracking-[0.2em] font-bold text-[11px] uppercase hover:bg-brand-rose/90 transition-all shadow-sm border border-brand-lavender/30 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                {copiedWhat === 'message' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedWhat === 'message' ? 'Message copied!' : 'Copy Full Message'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
