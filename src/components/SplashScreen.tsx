import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "@/assets/logo.png";

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // 2.4 saniye sonra splash ekranını kaldır
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{
            background:
              "linear-gradient(145deg, oklch(0.20 0.04 150) 0%, oklch(0.26 0.055 148) 55%, oklch(0.22 0.045 152) 100%)",
          }}
        >
          {/* Arka plan doku */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 20%, oklch(0.48 0.09 150 / 0.18) 0%, transparent 50%), radial-gradient(circle at 75% 80%, oklch(0.68 0.12 70 / 0.12) 0%, transparent 50%)",
            }}
          />

          {/* İçerik */}
          <div className="relative flex flex-col items-center gap-6 select-none">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="relative"
            >
              {/* Logo glow halkası */}
              <div
                className="absolute inset-0 rounded-full blur-2xl scale-150"
                style={{ background: "oklch(0.48 0.09 150 / 0.35)" }}
              />
              <img
                src={logoImg}
                alt="YNS Group"
                className="relative w-24 h-24 object-contain drop-shadow-2xl"
                draggable={false}
              />
            </motion.div>

            {/* Marka adı */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
              className="text-center"
            >
              <div
                className="font-serif tracking-tight leading-none"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  color: "oklch(0.985 0.008 85)",
                }}
              >
                YNS Group
              </div>
              <div
                className="mt-1.5 text-[11px] uppercase tracking-[0.3em] font-medium"
                style={{ color: "oklch(0.78 0.13 75)" }}
              >
                Böcek İlaçlama
              </div>
            </motion.div>

            {/* İnce ayırıcı çizgi */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
              className="w-16 h-px"
              style={{ background: "oklch(0.78 0.13 75 / 0.6)" }}
            />

            {/* Loading bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.3 }}
              className="relative w-40 h-[3px] rounded-full overflow-hidden"
              style={{ background: "oklch(0.985 0.008 85 / 0.12)" }}
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{
                  duration: 1.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.7,
                }}
                className="absolute inset-y-0 left-0 w-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.68 0.12 70), oklch(0.78 0.13 75))",
                }}
              />
            </motion.div>

            {/* Slogan */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="text-xs tracking-[0.18em] uppercase"
              style={{ color: "oklch(0.985 0.008 85 / 0.45)" }}
            >
              İstanbul · 7/24 Hizmet
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
