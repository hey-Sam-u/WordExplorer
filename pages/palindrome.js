// =============================
// Palindrome Checker JS
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const wordInput = document.getElementById("wordInput");
  const checkBtn = document.getElementById("checkBtn");
  const resultDiv = document.getElementById("result");

  // Function to clean the word: remove non-alphanumeric characters and lowercase
  function cleanWord(str) {
    return str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  }

  // Function to check palindrome
  function isPalindrome(str) {
    const cleaned = cleanWord(str);
    const reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed && cleaned.length > 0;
  }

  // Event listener for Check button
  checkBtn.addEventListener("click", () => {
    const word = wordInput.value.trim();
    if (!word) {
      resultDiv.textContent = "Please enter a word or phrase.";
      resultDiv.style.color = "#ff4d4d";
      return;
    }

    if (isPalindrome(word)) {
      resultDiv.textContent = `"${word}" is a palindrome! 🎉`;
      resultDiv.style.color = "#2575fc";
    } else {
      resultDiv.textContent = `"${word}" is not a palindrome. ❌`;
      resultDiv.style.color = "#ff4d4d";
    }
  });

  // Optional: Check palindrome on Enter key
  wordInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      checkBtn.click();
    }
  });
});
