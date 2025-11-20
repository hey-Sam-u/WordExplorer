// =============================
// Funny Words JS
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generateBtn");
  const funnyResult = document.getElementById("funnyResult");

  // Array of funny words with meanings
  const funnyWords = [
    {
      word: "Flibbertigibbet",
      meaning: "a frivolous, flighty, or excessively talkative person",
    },
    { word: "Gobsmacked", meaning: "utterly astonished; astounded" },
    { word: "Bumfuzzled", meaning: "confused or perplexed" },
    { word: "Kerfuffle", meaning: "a commotion or fuss" },
    { word: "Lollygag", meaning: "to spend time aimlessly; dawdle" },
    { word: "Snollygoster", meaning: "a shrewd, unprincipled person" },
    {
      word: "Widdershins",
      meaning: "in a direction contrary to the sun's course",
    },
    { word: "Collywobbles", meaning: "stomach pain or queasiness" },
    { word: "Hobbledehoy", meaning: "an awkward or clumsy young person" },
    { word: "Nincompoop", meaning: "a silly or foolish person" },
  ];

  // Function to generate random word
  function getRandomFunnyWord() {
    const randomIndex = Math.floor(Math.random() * funnyWords.length);
    return funnyWords[randomIndex];
  }

  // Event listener for generate button
  generateBtn.addEventListener("click", () => {
    const { word, meaning } = getRandomFunnyWord();
    funnyResult.innerHTML = `<strong>${word}</strong>: ${meaning}`;
    funnyResult.style.color = "#ff4d4d";
  });
});
