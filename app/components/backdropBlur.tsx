"use client";

import { AnimatePresence, motion } from "framer-motion";

type Props = {
  isOpen: boolean;
  onClose?: () => void;
};

export default function BackdropBlur({ isOpen, onClose }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          onClick={onClose}
          className="pointer-events-auto fixed inset-0 z-10 bg-black/35 backdrop-blur-md md:hidden"
        />
      )}
    </AnimatePresence>
  );
}
