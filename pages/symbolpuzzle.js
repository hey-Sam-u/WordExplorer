// =============================
// Mini Symbol Puzzle JS
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const iconContainer = document.getElementById("iconContainer");
  const checkBtn = document.getElementById("checkBtn");
  const feedback = document.getElementById("feedback");

  // Define the correct sequence of icons (FontAwesome classes)
  const correctSequence = [
    "fa-star",
    "fa-heart",
    "fa-moon",
    "fa-sun",
    "fa-smile",
  ];

  // Clone and shuffle icons
  let shuffledIcons = [...correctSequence].sort(() => Math.random() - 0.5);

  // Generate icon elements
  function renderIcons() {
    iconContainer.innerHTML = "";
    shuffledIcons.forEach((iconClass, index) => {
      const iconEl = document.createElement("i");
      iconEl.className = `fas ${iconClass} icon`;
      iconEl.setAttribute("draggable", true);
      iconEl.setAttribute("data-index", index);
      iconContainer.appendChild(iconEl);
    });
    addDragAndDropListeners();
  }

  // =============================
  // Drag & Drop Handlers
  // =============================
  let dragStartIndex;

  function addDragAndDropListeners() {
    const icons = document.querySelectorAll(".icon");

    icons.forEach((icon) => {
      icon.addEventListener("dragstart", dragStart);
      icon.addEventListener("dragover", dragOver);
      icon.addEventListener("drop", dragDrop);
      icon.addEventListener("dragenter", dragEnter);
      icon.addEventListener("dragleave", dragLeave);

      // For mobile: tap to swap
      icon.addEventListener("click", handleTapSwap);
    });
  }

  function dragStart(e) {
    dragStartIndex = +this.getAttribute("data-index");
  }

  function dragOver(e) {
    e.preventDefault();
    this.classList.add("drag-over");
  }

  function dragEnter(e) {
    e.preventDefault();
    this.classList.add("drag-over");
  }

  function dragLeave() {
    this.classList.remove("drag-over");
  }

  function dragDrop() {
    const dragEndIndex = +this.getAttribute("data-index");
    swapIcons(dragStartIndex, dragEndIndex);
    this.classList.remove("drag-over");
    renderIcons();
  }

  function swapIcons(fromIndex, toIndex) {
    const temp = shuffledIcons[fromIndex];
    shuffledIcons[fromIndex] = shuffledIcons[toIndex];
    shuffledIcons[toIndex] = temp;
  }

  // Mobile tap swap feature
  let firstTap = null;
  function handleTapSwap(e) {
    const index = +this.getAttribute("data-index");
    if (firstTap === null) {
      firstTap = index;
      this.classList.add("drag-over");
    } else {
      swapIcons(firstTap, index);
      firstTap = null;
      renderIcons();
    }
  }

  // =============================
  // Check Button Handler
  // =============================
  checkBtn.addEventListener("click", () => {
    const isCorrect = shuffledIcons.every(
      (icon, idx) => icon === correctSequence[idx]
    );
    feedback.classList.remove("correct", "wrong");
    if (isCorrect) {
      feedback.textContent = "✅ Correct! Well done!";
      feedback.classList.add("correct");
    } else {
      feedback.textContent = "❌ Incorrect! Try again.";
      feedback.classList.add("wrong");
    }
  });

  // Initial render
  renderIcons();
});
