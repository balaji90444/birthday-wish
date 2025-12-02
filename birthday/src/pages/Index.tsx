import { Balloon } from "@/components/Balloon";
import { BirthdayCard } from "@/components/BirthdayCard";

const Index = () => {
  const balloonColors = [
    "#FFB6C1", // Pink
    "#87CEEB", // Sky Blue
    "#DDA0DD", // Plum
    "#FFE4B5", // Moccasin
    "#98FB98", // Pale Green
    "#FFB6C1", // Pink
    "#E6E6FA", // Lavender
    "#FFD700", // Gold
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-pink-soft via-white to-pink-soft">
      {/* Balloons Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {balloonColors.map((color, index) => (
          <div key={index} className="pointer-events-auto">
            <Balloon
              color={color}
              delay={index * 1.5}
              left={`${(index * 12) + 5}%`}
              duration={8 + Math.random() * 4}
            />
          </div>
        ))}
      </div>

      {/* Birthday Card */}
      <div className="relative z-10">
        <BirthdayCard />
      </div>

      {/* Hidden Audio Element */}
      <audio id="birthday-song" preload="auto">
        {/* User needs to add their song file here */}
        <source src="/birthday-song.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default Index;
