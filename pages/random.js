// =============================
// Random Word JS
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generateBtn");
  const randomResult = document.getElementById("randomResult");

  // Arrays of words from each category
  const palindromeWords = ["Madam", "Racecar", "Level", "Civic", "Rotor"];

  const funnyWords = [
    { word: "Gobsmacked", meaning: "utterly astonished; astounded" },
    { word: "Bumfuzzled", meaning: "confused or perplexed" },
    { word: "Lollygag", meaning: "to spend time aimlessly; dawdle" },
  ];

  const mysteryWords = [
    { word: "Susurrus", meaning: "a whispering or rustling sound" },
    { word: "Ephemeral", meaning: "lasting for a very short time" },
    { word: "Vellichor", meaning: "the strange wistfulness of used bookshops" },
  ];

  const mindTricks = [
    "What comes once in a minute, twice in a moment, but never in a thousand years?",
    "I’m tall when I’m young, and I’m short when I’m old. What am I?",
    "The more you take, the more you leave behind. What am I?",
  ];

  // Combine all categories into one array of objects with type
  const allWords = [];

  palindromeWords.forEach((word) =>
    allWords.push({ type: "Palindrome", display: word })
  );
  funnyWords.forEach((f) =>
    allWords.push({ type: "Funny", display: `${f.word}: ${f.meaning}` })
  );
  mysteryWords.forEach((m) =>
    allWords.push({ type: "Mystery", display: `${m.word}: ${m.meaning}` })
  );
  mindTricks.forEach((t) => allWords.push({ type: "Mind Trick", display: t }));

  // Function to generate random word
  function getRandomWord() {
    const randomIndex = Math.floor(Math.random() * allWords.length);
    return allWords[randomIndex];
  }

  // Event listener for generate button
  generateBtn.addEventListener("click", () => {
    const { type, display } = getRandomWord();
    randomResult.innerHTML = `<strong>${type}</strong>: ${display}`;
    randomResult.style.color = "#185a9d";
  });
});
