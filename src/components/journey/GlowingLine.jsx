import { motion } from 'framer-motion';

export default function GlowingLine({ heightPx = 40, isCompleted = false, isActive = false }) {
  const radius = (160 - 10) / 2;
  return (
    <div className="relative flex justify-center" style={{ height: heightPx }}>
      <div className="w-px bg-slate-700/60 h-full" />
      {(isCompleted || isActive) && (
        <motion.div
          className="absolute top-0 w-px h-full"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            transformOrigin: 'top',
            background: isCompleted
              ? '#10b981'
              : 'linear-gradient(180deg, #10b981, transparent)',
            boxShadow: '0 0 8px rgba(16,185,129,0.4)',
          }}
        />
      )}
    </div>
  );
}
