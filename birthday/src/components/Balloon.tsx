import { useState } from "react";
import { motion } from "framer-motion";

interface BalloonProps {
  color: string;
  delay: number;
  left: string;
  duration: number;
}

export const Balloon = ({ color, delay, left, duration }: BalloonProps) => {
  const [isPopped, setIsPopped] = useState(false);

  const handlePop = () => {
    setIsPopped(true);
  };

  if (isPopped) return null;

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        left,
        bottom: "-100px",
        "--duration": `${duration}s`,
        "--float-x": `${Math.random() * 100 - 50}px`,
      } as any}
      initial={{ y: 0, opacity: 0.8 }}
      animate={{
        y: "-100vh",
        x: Math.random() * 100 - 50,
        opacity: 0,
      }}
      transition={{
        duration,
        delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: Math.random() * 3,
      }}
      onClick={handlePop}
    >
      <div className="relative">
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0 }}
          transition={{ duration: 0.2 }}
        >
          <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
            {/* Balloon */}
            <ellipse
              cx="30"
              cy="35"
              rx="25"
              ry="30"
              fill={color}
              opacity="0.9"
              filter="url(#glow)"
            />
            <ellipse
              cx="22"
              cy="28"
              rx="8"
              ry="10"
              fill="white"
              opacity="0.3"
            />
            {/* String */}
            <path
              d="M 30 65 Q 32 70, 30 75"
              stroke={color}
              strokeWidth="1.5"
              fill="none"
              opacity="0.6"
            />
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
};
