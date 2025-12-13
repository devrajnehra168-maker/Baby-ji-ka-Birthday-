const screens = document.querySelectorAll(".screen");
const btns = document.querySelectorAll(".btn");
const giftBox = document.getElementById("giftBox");
const popBalloons = document.querySelectorAll(".pop-balloon");
const candleHolder = document.getElementById("candleHolder");
const flame = document.getElementById("flame");
const fireContainer = document.getElementById("fireContainer");
const celebrateBtn = document.getElementById("celebrateBtn");
const finalMessage = document.getElementById("finalMessage");

let giftOpened = false;
let candleAdded = false;
let fireTriggered = false;

// Page navigation
btns.forEach(btn => {
  const next = btn.getAttribute("data-next");
  if (!next) return;
  btn.addEventListener("click", () => showScreen(next));
});

function showScreen(id) {
  screens.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// GIFT BOX OPEN
if (giftBox) {
  giftBox.addEventListener("click", () => {
    if (!giftOpened) {
      giftBox.classList.add("open");
      giftOpened = true;
      setTimeout(() => {
        document.querySelector(".gift-text").classList.remove("hidden");
      }, 400);
    }
  });
}

// BALLOON POP WITH TEXT
popBalloons.forEach(balloon => {
  balloon.addEventListener("click", () => {
    if (!balloon.classList.contains("popped")) {
      balloon.classList.add("popped");
      
      // Show "I Love You" text flying up
      const loveText = balloon.querySelector(".love-text");
      loveText.style.opacity = "1";
      
      let remainingBalloons = document.querySelectorAll(".pop-balloon:not(.popped)").length;
      if (remainingBalloons === 0) {
        setTimeout(() => {
          document.querySelector(".pop-text").classList.remove("hidden");
        }, 300);
      }
    }
  });
}
);

// CANDLE CLICK - Add flame
if (candleHolder) {
  candleHolder.addEventListener("click", () => {
    if (!candleAdded) {
      flame.classList.add("active");
      candleAdded = true;
      document.querySelector(".cake-text").textContent = "Tap the flame to make magic 🔥";
    }
  });
}

// FLAME CLICK - Fire effect
if (flame) {
  flame.addEventListener("click", () => {
    if (candleAdded && !fireTriggered) {
      fireTriggered = true;
      
      // Show fire effect
      fireContainer.classList.remove("hidden");
      
      // Hide fire after animation
      setTimeout(() => {
        fireContainer.classList.add("hidden");
        
        // Show final message and celebrate button
        finalMessage.classList.remove("hidden");
        celebrateBtn.classList.remove("hidden");
        
        document.querySelector(".cake-text").classList.add("hidden");
      }, 800);
    }
  });
}

// CONFETTI CELEBRATION
if (celebrateBtn) {
  celebrateBtn.addEventListener("click", () => {
    launchConfetti();
  });
}

function launchConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const total = 300;

  for (let i = 0; i < total; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8,
      h: 14,
      vy: 2 + Math.random() * 3,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`
    });
  }

  let frame = 0;
  const maxFrames = 500;

  function update() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.vy;
      if (p.y > canvas.height) p.y = -20;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.w, p.h);
    });
    if (frame < maxFrames) requestAnimationFrame(update);
  }

  update();
      }
