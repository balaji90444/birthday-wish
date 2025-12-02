import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface CardFrontProps {
  ribbonUntied: boolean;
  onCardClick: () => void;
}

export const CardFront = ({ ribbonUntied, onCardClick }: CardFrontProps) => {
  return (
    <motion.div
      key="closed-card"
      className="relative cursor-pointer"
      onClick={onCardClick}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Ribbon */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-20"
        animate={ribbonUntied ? { opacity: 0, scale: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="w-full h-2 bg-gradient-to-r from-gold-light via-gold to-gold-light shadow-lg" />
        <motion.div
          className="absolute w-20 h-20"
          animate={ribbonUntied ? { rotate: 360, scale: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <div className="absolute w-20 h-10 bg-gradient-to-br from-gold-light to-gold transform -rotate-45 origin-bottom-right rounded-sm shadow-md" />
            <div className="absolute w-20 h-10 bg-gradient-to-bl from-gold-light to-gold transform rotate-45 origin-bottom-left rounded-sm shadow-md" />
          </div>
        </motion.div>
      </motion.div>

      {/* Card Front */}
      <motion.div
        className="relative w-80 h-96 bg-white rounded-2xl shadow-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #FFF 0%, #FFE4E1 100%)",
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 border-4 border-pink-medium/30 rounded-2xl m-4" />
        
        <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart className="w-16 h-16 text-pink-vibrant fill-pink-vibrant mb-6" />
          </motion.div>
          
          <h1
            className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-vibrant via-pink-medium to-gold bg-clip-text text-transparent"
            style={{
              fontFamily: "'Great Vibes', cursive",
              textShadow: "0 2px 4px rgba(255, 182, 193, 0.3)",
            }}
          >
            Happy Birthday
          </h1>
          
          <h2
            className="text-4xl font-bold text-pink-vibrant mb-6"
            style={{
              fontFamily: "'Great Vibes', cursive",
              textShadow: "0 2px 4px rgba(255, 182, 193, 0.3)",
            }}
          >
            Mohini
          </h2>

          <motion.p
            className="text-sm text-muted-foreground mt-8 opacity-60"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Tap to open ✨
          </motion.p>
        </div>

        {/* Decorative corners */}
        <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-gold opacity-40 rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-gold opacity-40 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-gold opacity-40 rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-gold opacity-40 rounded-br-lg" />
      </motion.div>
    </motion.div>
  );
};
