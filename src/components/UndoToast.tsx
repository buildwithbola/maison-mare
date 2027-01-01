"use client";

import { AnimatePresence, motion } from "motion/react";
import { RotateCcw, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function UndoToast() {
  const { undoItem, undoRemove, dismissUndo } = useStore();

  return (
    <AnimatePresence>
      {undoItem ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 border border-[var(--border-strong)] bg-[var(--ink)] px-4 py-2 text-sm text-[var(--bg)] shadow-xl"
        >
          <span>Removed {undoItem.name}</span>
          <button
            type="button"
            onClick={undoRemove}
            className="inline-flex min-h-[40px] items-center gap-1.5 bg-[var(--bg)]/15 px-3 font-semibold text-[var(--bg)] hover:bg-[var(--bg)]/25"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Undo
          </button>
          <button
            type="button"
            onClick={dismissUndo}
            aria-label="Dismiss notification"
            className="inline-flex h-11 w-11 items-center justify-center opacity-80 hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
