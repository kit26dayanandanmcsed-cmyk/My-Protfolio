import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 950);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1350);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl p-2 shadow-[0_0_50px_-12px_rgba(34,211,238,0.45)]"
            >
              <img
                src="/images/dm-logo.png"
                alt="DM Logo"
                className="h-full w-full object-contain mix-blend-screen"
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.2, 0.9, 0.2] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="pointer-events-none absolute inset-0 rounded-2xl border border-cyan-400/40"
              />
            </motion.div>

            <div className="w-40 overflow-hidden rounded-full bg-white/5 h-[2px]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500"
            >
              Initializing workspace
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
