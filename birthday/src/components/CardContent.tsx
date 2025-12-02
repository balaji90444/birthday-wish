import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export const CardContent = () => {
  return (
    <motion.div
      key="open-card"
      className="w-full max-w-4xl px-4"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #FFF 0%, #FFE4E1 100%)",
        }}
        initial={{ rotateY: -90 }}
        animate={{ rotateY: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="relative p-8 md:p-12">
          <div className="absolute inset-0 border-4 border-pink-medium/20 rounded-3xl m-6" />
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            <div className="text-center mb-8">
              <h1
                className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-vibrant via-pink-medium to-gold bg-clip-text text-transparent"
                style={{
                  fontFamily: "'Great Vibes', cursive",
                }}
              >
                Happy Birthday, my dear friend! ♥️♥️
              </h1>
            </div>

            <div
              className="space-y-4 text-base md:text-lg leading-relaxed text-foreground/90 max-h-[60vh] overflow-y-auto px-4 py-2"
              style={{
                fontFamily: "'Crimson Text', serif",
              }}
            >
              <p>
                I honestly don't even know where to start, except to say that I'm really, truly grateful for you. You've always had this way of making everything feel lighter just by being yourself. Your warmth, your laughter, your calm.... it all brings a kind of peace I don't find everywhere. And I admire you so much, more than I've ever said out loud.
              </p>
              <p>
                We met in college without even knowing how big a part we'd become in each other's lives. Somehow, we just clicked. The iconic bro-sis duo the pair everyone knew, the bond everyone noticed. And I'm still grateful for every bit of that. Even those months we stopped talking..... I won't lie, those days felt heavy. I missed you a lot even if I never admitted it. It was such a silly fight, and looking back, I just feel thankful that we found our way back.
              </p>
              <p>
                You've always been my bestest friend. Maybe things aren't exactly the same as before, maybe life changed us a little..... but my love, respect, and attachment to you have only grown stronger with time. I may not say it often, but you matter to me more deeply than you probably realize.
              </p>
              <p>
                On your birthday, I just want you to receive everything your heart quietly wishes for: success, peace, happiness, love, clarity, all of it. You deserve the best in every possible way. I hope this year gives you moments that make you feel seen, valued, and genuinely happy.
              </p>
              <p>
                Thank you for every laugh, every memory, every small moment that became something big. And I'm sorry for anything I ever said or did that hurt you. It was never intentional, and you've always been too special to me for that.
              </p>
              <p className="text-center font-semibold text-xl text-pink-vibrant pt-4">
                Once again, Happy Birthday! Mohini 🎂💓
              </p>
              <p className="text-center italic">
                May your life shine bright, may your heart stay soft, and may our bond, whatever shape it takes, always stay strong and beautiful.
              </p>
            </div>
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            className="absolute top-8 right-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Heart className="w-8 h-8 text-pink-medium/40 fill-pink-medium/40" />
          </motion.div>
          <motion.div
            className="absolute bottom-8 left-8"
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          >
            <Heart className="w-6 h-6 text-gold/40 fill-gold/40" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};
