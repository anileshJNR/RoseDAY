const flowers = [];

document.addEventListener("click", function (event) {
  const chamomile = document.createElement("div");
  chamomile.classList.add("chamomile");
  chamomile.dataset.hasButterfly = "false";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const size = 40 + Math.random() * 20;
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("viewBox", "0 0 100 100");

  const center = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "circle"
  );
  center.setAttribute("cx", "50");
  center.setAttribute("cy", "50");
  center.setAttribute("r", "15");
  center.setAttribute("fill", "#8b0f1a");

  const stem = document.createElementNS("http://www.w3.org/2000/svg", "rect");
stem.setAttribute("x", "48");      // center horizontally
stem.setAttribute("y", "50");      // starting point for flower
stem.setAttribute("width", "4");   // thin stem
stem.setAttribute("height", "40"); // stem length
stem.setAttribute("fill", "#0b6623"); // green
svg.appendChild(stem);
  
  for (let j = 0; j < 2; j++) {
  const leaf = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  leaf.setAttribute("cx", 50 + (j === 0 ? -10 : 10));
  leaf.setAttribute("cy", 65 + j * 5);
  leaf.setAttribute("rx", 6);
  leaf.setAttribute("ry", 3);
  leaf.setAttribute("fill", "#0b6623");
  leaf.setAttribute("transform", `rotate(${j === 0 ? -30 : 30} 50 50)`);
  svg.appendChild(leaf);
}
  
for (let i = 0; i < 8; i++) { // outer layer
  const petal = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "ellipse"
  );
  petal.setAttribute("cx", "50");
  petal.setAttribute("cy", "45");
  petal.setAttribute("rx", "6");
  petal.setAttribute("ry", "14");
  petal.setAttribute("fill", "#ff0000");

  // rotate petals slightly to right, overlapping
  const angle = -30 + i * 10 + (Math.random() - 0.5) * 6;
  petal.setAttribute("transform", `rotate(${angle} 50 50) translate(0 -10)`);

  svg.appendChild(petal);
}

// INNER PETALS (overlapping the center)
for (let i = 0; i < 4; i++) { // smaller inner petals
  const petal = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "ellipse"
  );
  petal.setAttribute("cx", "50");
  petal.setAttribute("cy", "45");
  petal.setAttribute("rx", "4");  // smaller width
  petal.setAttribute("ry", "10"); // smaller height
  petal.setAttribute("fill", "#ff1a1a"); // slightly brighter red

  // rotate tightly around center
  const angle = -20 + i * 8 + (Math.random() - 0.5) * 4;
  petal.setAttribute("transform", `rotate(${angle} 50 50) translate(0 -5)`);

  svg.appendChild(petal);
}
  
  for (let i = 0; i < 3; i++) { // just 3 small petals
  const petal = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "ellipse"
  );
  petal.setAttribute("cx", "50");
  petal.setAttribute("cy", "45");
  petal.setAttribute("rx", "5");  // slightly wider
  petal.setAttribute("ry", "12"); // slightly taller
  petal.setAttribute("fill", "#ff0000"); // bright red

  // rotate to cover center, slightly random
  const angle = -10 + i * 10 + (Math.random() - 0.5) * 5;
  petal.setAttribute("transform", `rotate(${angle} 50 50) translate(0 -4)`);

  svg.appendChild(petal);
}

  svg.appendChild(center);
  svg.style.filter = "drop-shadow(0 4px 6px rgba(140,0,0,0.35))";

  chamomile.appendChild(svg);

  chamomile.style.left = `${event.clientX - 25}px`;
  chamomile.style.top = `${event.clientY - 25}px`;

  document.body.appendChild(chamomile);
  flowers.push(chamomile);

  if (Math.random() < 0.5 && flowers.length > 0) {
    createButterfly();
  }
});

function createButterfly() {
  const availableFlowers = flowers.filter(
    (flower) => flower.dataset.hasButterfly === "false"
  );
  if (availableFlowers.length === 0) return;

  const butterfly = document.createElement("div");
  butterfly.classList.add("butterfly");

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "50");
  svg.setAttribute("height", "50");
  svg.setAttribute("viewBox", "0 0 60 60");

  // Randomly choose butterfly color: pink (#ff69b4) or blue (#1e90ff)
  const wingColor = Math.random() < 0.5 ? "#ff69b4" : "#1e90ff";

  const wingPathLeft = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
  );
  wingPathLeft.setAttribute("d", "M30 30 Q10 10 10 30 Q10 50 30 30");
  wingPathLeft.setAttribute("fill", wingColor);
  wingPathLeft.setAttribute("class", "left-wing");

  const wingPathRight = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
  );
  wingPathRight.setAttribute("d", "M30 30 Q50 10 50 30 Q50 50 30 30");
  wingPathRight.setAttribute("fill", wingColor);
  wingPathRight.setAttribute("class", "right-wing");

  const body = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  body.setAttribute("x", "28");
  body.setAttribute("y", "20");
  body.setAttribute("width", "4");
  body.setAttribute("height", "20");
  body.setAttribute("fill", "#333");

  svg.appendChild(wingPathLeft);
  svg.appendChild(wingPathRight);
  svg.appendChild(body);
  butterfly.appendChild(svg);

  const side = Math.floor(Math.random() * 4);
  let startX, startY;

  switch (side) {
    case 0: // Left
      startX = 0;
      startY = Math.random() * window.innerHeight;
      break;
    case 1: // Right
      startX = window.innerWidth;
      startY = Math.random() * window.innerHeight;
      break;
    case 2: // Top
      startX = Math.random() * window.innerWidth;
      startY = 0;
      break;
    case 3: // Bottom
      startX = Math.random() * window.innerWidth;
      startY = window.innerHeight;
      break;
  }

  const targetFlower =
    availableFlowers[Math.floor(Math.random() * availableFlowers.length)];
  const targetX = parseFloat(targetFlower.style.left) + 25;
  const targetY = parseFloat(targetFlower.style.top) + 25;

  targetFlower.dataset.hasButterfly = "true";

  const dx = targetX - startX;
  const dy = targetY - startY;
  const angle = Math.atan2(dy, dx) * (180 / Math.PI) - 90;

  svg.style.transform = `rotate(${angle}deg)`;
  svg.style.transformOrigin = "center center";

  butterfly.style.left = `${startX - 25}px`;
  butterfly.style.top = `${startY - 25}px`;

  butterfly.classList.add("fly-in");

  document.body.appendChild(butterfly);

  butterfly.style.transition = "left 2s ease, top 2s ease";
  setTimeout(() => {
    butterfly.style.left = `${targetX - 25}px`;
    butterfly.style.top = `${targetY - 25}px`;
  }, 0);

  setTimeout(() => {
    butterfly.style.transition = "none";
    wingPathLeft.style.animation = "none";
    wingPathRight.style.animation = "none";
  }, 2000);
}