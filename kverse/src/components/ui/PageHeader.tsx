import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="container-kv pt-12 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="text-4xl md:text-6xl font-display font-semibold mt-3">
            {title}
          </h1>
          {description && (
            <p className="text-white/50 mt-4 max-w-xl">{description}</p>
          )}
        </div>
        {action}
      </motion.div>
    </div>
  );
}
