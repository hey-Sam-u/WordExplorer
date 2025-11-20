// =============================
// Mystery Words JS
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generateBtn");
  const mysteryResult = document.getElementById("mysteryResult");

  // Array of mystery words with meanings
  const mysteryWords = [
    { word: "Susurrus", meaning: "a whispering or rustling sound" },
    { word: "Lugubrious", meaning: "looking or sounding sad and dismal" },
    {
      word: "Defenestration",
      meaning: "the act of throwing someone out of a window",
    },
    { word: "Ephemeral", meaning: "lasting for a very short time" },
    { word: "Obfuscate", meaning: "to make something obscure or unclear" },
    { word: "Peregrinate", meaning: "to travel or wander around" },
    { word: "Noctivagant", meaning: "wandering at night" },
    { word: "Vellichor", meaning: "the strange wistfulness of used bookshops" },
    {
      word: "Quixotic",
      meaning: "exceedingly idealistic; unrealistic and impractical",
    },
    { word: "Nadir", meaning: "the lowest point in the fortunes of a person" },
  ];

  // Function to generate random mystery word
  function getRandomMysteryWord() {
    const randomIndex = Math.floor(Math.random() * mysteryWords.length);
    return mysteryWords[randomIndex];
  }

  // Event listener for generate button
  generateBtn.addEventListener("click", () => {
    const { word, meaning } = getRandomMysteryWord();
    mysteryResult.innerHTML = `<strong>${word}</strong>: ${meaning}`;
    mysteryResult.style.color = "#6a11cb";
  });
});
