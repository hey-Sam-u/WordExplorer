// =============================
// Mind Tricks JS
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generateBtn");
  const mindtrickResult = document.getElementById("mindtrickResult");

  // Array of mind tricks/brain teasers
  const mindTricks = [
    "What comes once in a minute, twice in a moment, but never in a thousand years?",
    "If you have me, you want to share me. If you share me, you haven’t got me. What am I?",
    "I’m tall when I’m young, and I’m short when I’m old. What am I?",
    "The more you take, the more you leave behind. What am I?",
    "I speak without a mouth and hear without ears. I have nobody, but I come alive with the wind. What am I?",
    "What has keys but can't open locks?",
    "What gets wetter the more it dries?",
    "The person who makes it, sells it. The person who buys it never uses it. What is it?",
    "I have cities but no houses, forests but no trees, and water but no fish. What am I?",
    "What has hands but can’t clap?",
  ];

  // Function to generate random mind trick
  function getRandomMindTrick() {
    const randomIndex = Math.floor(Math.random() * mindTricks.length);
    return mindTricks[randomIndex];
  }

  // Event listener for generate button
  generateBtn.addEventListener("click", () => {
    const trick = getRandomMindTrick();
    mindtrickResult.textContent = trick;
    mindtrickResult.style.color = "#ff4d4d";
  });
});
