// =============================
// Drag & Match Word Puzzle JS
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const leftColumn = document.getElementById("leftColumn");
  const rightColumn = document.getElementById("rightColumn");
  const feedback = document.getElementById("feedback");

  let level = 1;
  const maxLevel = 20;

  // Example word pairs per level
  const levels = [
    {
      pairs: [
        ["sun", "flower"],
        ["rain", "bow"],
        ["note", "book"],
        ["key", "board"],
        ["fire", "work"],
      ],
    },
    {
      pairs: [
        ["moon", "light"],
        ["star", "fish"],
        ["foot", "ball"],
        ["snow", "man"],
        ["door", "bell"],
      ],
    },
    // Add more levels up to 20 as needed
  ];

  let currentPairs = [];
  let leftWords = [];
  let rightWords = [];

  // Shuffle function
  function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
  }

  // Initialize level
  function initLevel(lvl) {
    feedback.textContent = "";
    leftColumn.innerHTML = "";
    rightColumn.innerHTML = "";

    currentPairs = levels[(lvl - 1) % levels.length].pairs;

    // Split left/right halves
    leftWords = currentPairs.map((pair) => pair[0]);
    rightWords = currentPairs.map((pair) => pair[1]);

    leftWords = shuffleArray(leftWords);
    rightWords = shuffleArray(rightWords);

    // Render left words
    leftWords.forEach((word) => {
      const div = document.createElement("div");
      div.className = "word-half";
      div.textContent = word;
      div.setAttribute("draggable", true);
      div.dataset.type = "left";
      leftColumn.appendChild(div);
    });

    // Render right words
    rightWords.forEach((word) => {
      const div = document.createElement("div");
      div.className = "word-half";
      div.textContent = word;
      div.setAttribute("draggable", true);
      div.dataset.type = "right";
      rightColumn.appendChild(div);
    });

    addDragDropListeners();
  }

  // =============================
  // Drag & Drop Handlers
  // =============================
  let draggedEl = null;

  function addDragDropListeners() {
    const wordHalves = document.querySelectorAll(".word-half");

    wordHalves.forEach((el) => {
      el.addEventListener("dragstart", dragStart);
      el.addEventListener("dragover", dragOver);
      el.addEventListener("drop", drop);
      el.addEventListener("dragenter", dragEnter);
      el.addEventListener("dragleave", dragLeave);

      // Mobile touch support
      el.addEventListener("touchstart", touchStart);
      el.addEventListener("touchmove", touchMove);
      el.addEventListener("touchend", touchEnd);
    });
  }

  function dragStart(e) {
    draggedEl = this;
  }

  function dragOver(e) {
    e.preventDefault();
  }

  function dragEnter(e) {
    e.preventDefault();
    this.classList.add("drag-over");
  }

  function dragLeave() {
    this.classList.remove("drag-over");
  }

  function drop() {
    this.classList.remove("drag-over");
    if (draggedEl && draggedEl.dataset.type !== this.dataset.type) {
      checkMatch(draggedEl, this);
    }
  }

  // =============================
  // Touch / Mobile Support
  // =============================
  let touchTarget = null;

  function touchStart(e) {
    touchTarget = this;
    this.classList.add("dragging");
  }

  function touchMove(e) {
    e.preventDefault();
  }

  function touchEnd(e) {
    this.classList.remove("dragging");
    const elem = document.elementFromPoint(
      e.changedTouches[0].clientX,
      e.changedTouches[0].clientY
    );
    if (
      elem &&
      elem.classList.contains("word-half") &&
      elem.dataset.type !== this.dataset.type
    ) {
      checkMatch(this, elem);
    }
  }

  // =============================
  // Check Match
  // =============================
  function checkMatch(leftEl, rightEl) {
    // Find correct pair
    const correct = currentPairs.some(
      (pair) =>
        pair[0] === leftEl.textContent && pair[1] === rightEl.textContent
    );

    if (correct) {
      leftEl.classList.add("correct");
      rightEl.classList.add("correct");
      feedback.textContent = "✅ Correct Match!";

      // Lock pair visually
      leftEl.setAttribute("draggable", false);
      rightEl.setAttribute("draggable", false);

      // Optional: Merge animation
      setTimeout(() => {
        leftEl.style.opacity = "0.7";
        rightEl.style.opacity = "0.7";
      }, 400);
    } else {
      leftEl.classList.add("wrong");
      rightEl.classList.add("wrong");
      feedback.textContent = "❌ Wrong! Try again.";

      setTimeout(() => {
        leftEl.classList.remove("wrong");
        rightEl.classList.remove("wrong");
        feedback.textContent = "";
      }, 800);
    }
  }

  // Initialize first level
  initLevel(level);
});
