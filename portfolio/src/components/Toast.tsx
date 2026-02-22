"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiAlertCircle, FiX } from "react-icons/fi";

type ToastProps = {
  message: string;
  type: "success" | "error";
  visible: boolean;
  onClose: () => void;
};

export default function Toast({ message, type, visible, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -60, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: -60, x: "-50%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className={`fixed top-20 left-1/2 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-xl border backdrop-blur-md ${
            type === "success"
              ? "bg-green-50/95 dark:bg-green-900/80 border-green-200 dark:border-green-700 text-green-800 dark:text-green-100"
              : "bg-red-50/95 dark:bg-red-900/80 border-red-200 dark:border-red-700 text-red-800 dark:text-red-100"
          }`}
        >
          {type === "success" ? (
            <FiCheck size={18} className="text-green-600 dark:text-green-400 shrink-0" />
          ) : (
            <FiAlertCircle size={18} className="text-red-500 shrink-0" />
          )}
          <span className="text-sm font-medium">{message}</span>
          <button
            onClick={onClose}
            className="ml-1 opacity-50 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            <FiX size={15} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
