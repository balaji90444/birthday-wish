import confetti from "canvas-confetti";

export const triggerConfetti = () => {
  const duration = 3000;
  const end = Date.now() + duration;

  const colors = ["#FFB6C1", "#FFE4E1", "#FFC0CB", "#FFD700", "#FF69B4"];

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.8 },
      colors: colors,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.8 },
      colors: colors,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
};

export const playBirthdayMusic = () => {
  const audio = document.getElementById("birthday-song") as HTMLAudioElement;
  if (audio) {
    audio.play().catch((e) => console.log("Audio play failed:", e));
  }
};
