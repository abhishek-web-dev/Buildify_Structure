"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export function DoorAnimation() {
  const [isOpen, setIsOpen] = useState(false);
  const [showAnimation, setShowAnimation] = useState(true);

  useEffect(() => {
    const openTimer = setTimeout(() => {
      setIsOpen(true);
    }, 900);

    const removeTimer = setTimeout(() => {
      setShowAnimation(false);
    }, 4300);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!showAnimation) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
      >
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: isOpen ? "-100%" : 0 }}
          transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1] }}
          className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-orange-600 to-orange-500 shadow-2xl dark:from-orange-700 dark:to-orange-600"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
          <div className="absolute right-8 top-1/2 h-32 w-16 -translate-y-1/2 rounded-l-lg bg-gradient-to-r from-orange-700 to-orange-600 shadow-inner dark:from-orange-800 dark:to-orange-700" />
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: isOpen ? 0.8 : 1, rotate: isOpen ? -20 : 0 }}
            transition={{ duration: 0.35, delay: isOpen ? 0.1 : 0 }}
            className="absolute right-12 top-1/2 h-12 w-4 -translate-y-1/2 rounded-full bg-yellow-600 shadow-lg dark:bg-yellow-700"
          />
        </motion.div>

        <motion.div
          initial={{ x: 0 }}
          animate={{ x: isOpen ? "100%" : 0 }}
          transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1] }}
          className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-orange-600 to-orange-500 shadow-2xl dark:from-orange-700 dark:to-orange-600"
        >
          <div className="absolute inset-0 bg-gradient-to-bl from-white/10 to-transparent" />
          <div className="absolute left-8 top-1/2 h-32 w-16 -translate-y-1/2 rounded-r-lg bg-gradient-to-l from-orange-700 to-orange-600 shadow-inner dark:from-orange-800 dark:to-orange-700" />
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: isOpen ? 0.8 : 1, rotate: isOpen ? 20 : 0 }}
            transition={{ duration: 0.35, delay: isOpen ? 0.1 : 0 }}
            className="absolute left-12 top-1/2 h-12 w-4 -translate-y-1/2 rounded-full bg-yellow-600 shadow-lg dark:bg-yellow-700"
          />
        </motion.div>

        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.15, opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: 0,
                  ease: "easeInOut",
                }}
                className="rounded-2xl bg-white p-8 shadow-2xl dark:bg-gray-900"
              >
                <div className="relative h-48 w-48 overflow-hidden rounded-full border-8 border-yellow-600 shadow-2xl md:h-64 md:w-64">
                  <Image
                    src="/logo.jpg"
                    alt="Structure Buildify Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center"
            >
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="relative h-64 w-64 overflow-hidden rounded-full border-8 border-yellow-600 bg-white shadow-2xl dark:bg-gray-900 md:h-80 md:w-80">
                  <Image
                    src="/logo.jpg"
                    alt="Structure Buildify Logo"
                    fill
                    className="object-contain p-4"
                    priority
                  />
                </div>
                <div className="absolute inset-0 animate-pulse rounded-full border-8 border-yellow-400/50 blur-xl" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: isOpen ? 0 : 1 }}
          transition={{ duration: 0.45, delay: isOpen ? 0.9 : 0 }}
          className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 origin-top bg-gradient-to-b from-orange-800 via-orange-700 to-orange-800 shadow-lg dark:from-orange-900 dark:via-orange-800 dark:to-orange-900"
        />
      </motion.div>
    </AnimatePresence>
  );
}
