// Balloon colors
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

// Create balloons
function createBalloons() {
  const container = document.getElementById('balloons-container');
  
  balloonColors.forEach((color, index) => {
      const balloon = document.createElement('div');
      balloon.className = 'balloon';
      
      const duration = 8 + Math.random() * 4;
      const delay = index * 1.5;
      const left = (index * 12) + 5;
      const floatX = Math.random() * 100 - 50;
      
      balloon.style.left = `${left}%`;
      balloon.style.bottom = '-100px';
      balloon.style.animationDuration = `${duration}s`;
      balloon.style.animationDelay = `${delay}s`;
      balloon.style.setProperty('--float-x', `${floatX}px`);
      
      balloon.innerHTML = `
          <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
              <defs>
                  <filter id="glow-${index}" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                  </filter>
              </defs>
              <ellipse cx="30" cy="35" rx="25" ry="30" fill="${color}" opacity="0.9" filter="url(#glow-${index})"/>
              <ellipse cx="22" cy="28" rx="8" ry="10" fill="white" opacity="0.3"/>
              <path d="M 30 65 Q 32 70, 30 75" stroke="${color}" stroke-width="1.5" fill="none" opacity="0.6"/>
          </svg>
      `;
      
      // Pop balloon on click
      balloon.addEventListener('click', function() {
          this.classList.add('popping');
          setTimeout(() => {
              this.remove();
          }, 300);
      });
      
      container.appendChild(balloon);
  });
  
  // Continuously create new balloons
  setInterval(() => {
      const randomIndex = Math.floor(Math.random() * balloonColors.length);
      const color = balloonColors[randomIndex];
      
      const balloon = document.createElement('div');
      balloon.className = 'balloon';
      
      const duration = 8 + Math.random() * 4;
      const left = Math.random() * 100;
      const floatX = Math.random() * 100 - 50;
      
      balloon.style.left = `${left}%`;
      balloon.style.bottom = '-100px';
      balloon.style.animationDuration = `${duration}s`;
      balloon.style.setProperty('--float-x', `${floatX}px`);
      
      balloon.innerHTML = `
          <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
              <defs>
                  <filter id="glow-new" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                  </filter>
              </defs>
              <ellipse cx="30" cy="35" rx="25" ry="30" fill="${color}" opacity="0.9" filter="url(#glow-new)"/>
              <ellipse cx="22" cy="28" rx="8" ry="10" fill="white" opacity="0.3"/>
              <path d="M 30 65 Q 32 70, 30 75" stroke="${color}" stroke-width="1.5" fill="none" opacity="0.6"/>
          </svg>
      `;
      
      balloon.addEventListener('click', function() {
          this.classList.add('popping');
          setTimeout(() => {
              this.remove();
          }, 300);
      });
      
      container.appendChild(balloon);
      
      // Remove balloon after animation
      setTimeout(() => {
          balloon.remove();
      }, duration * 1000);
  }, 3000);
}

// Confetti effect
function triggerConfetti() {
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
}

// Play birthday music
function playBirthdayMusic() {
  const audio = document.getElementById('birthday-song');
  if (audio) {
      audio.play().catch((e) => console.log('Audio play failed:', e));
  }
}

// Card interaction
let ribbonUntied = false;

function handleCardClick() {
  if (!ribbonUntied) {
      ribbonUntied = true;
      
      // Untie ribbon
      const ribbonContainer = document.getElementById('ribbon-container');
      const ribbonBow = document.getElementById('ribbon-bow');
      
      ribbonContainer.classList.add('untying');
      ribbonBow.classList.add('spinning');
      
      // Open card after ribbon animation
      setTimeout(() => {
          const closedCard = document.getElementById('closed-card');
          const openCard = document.getElementById('open-card');
          
          closedCard.classList.add('fade-out');
          
          setTimeout(() => {
              closedCard.classList.add('hidden');
              openCard.classList.remove('hidden');
              openCard.classList.add('fade-in');
              
              // Trigger effects
              triggerConfetti();
              playBirthdayMusic();
          }, 500);
      }, 800);
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  createBalloons();
  
  const closedCard = document.getElementById('closed-card');
  closedCard.addEventListener('click', handleCardClick);
});
