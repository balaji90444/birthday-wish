import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CardFront } from "./CardFront";
import { CardContent } from "./CardContent";
import { triggerConfetti, playBirthdayMusic } from "@/utils/cardEffects";

export const BirthdayCard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [ribbonUntied, setRibbonUntied] = useState(false);

  const handleCardClick = () => {
    if (!ribbonUntied) {
      setRibbonUntied(true);
      setTimeout(() => {
        setIsOpen(true);
        triggerConfetti();
        playBirthdayMusic();
      }, 800);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen perspective-1000">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <CardFront 
            ribbonUntied={ribbonUntied} 
            onCardClick={handleCardClick} 
          />
        ) : (
          <CardContent />
        )}
      </AnimatePresence>
    </div>
  );
};
