import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, X } from "lucide-react";

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FilePreviewList({ files, onRemove }) {
  if (!files.length) return null;

  return (
    <ul className="mt-4 space-y-2">
      <AnimatePresence initial={false}>
        {files.map((file) => (
          <motion.li
            key={`${file.name}-${file.size}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-between rounded-xl border border-border bg-white/[0.02] px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FileText size={16} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-heading">
                  {file.name}
                </p>
                <p className="text-xs text-muted">{formatSize(file.size)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemove(file.name, file.size)}
              aria-label={`Remove ${file.name}`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger"
            >
              <X size={15} />
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
