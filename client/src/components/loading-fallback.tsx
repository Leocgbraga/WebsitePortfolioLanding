import { motion } from "framer-motion";

export default function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ds-white">
      <div className="text-center">
        <motion.div
          className="w-16 h-16 border-4 border-ds-lavender border-t-ds-azure rounded-full mx-auto mb-4"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <h2 className="text-xl font-semibold text-ds-night mb-2">Loading Daedastream</h2>
        <p className="text-ds-night/60">Please wait while we prepare your experience...</p>
      </div>
    </div>
  );
}