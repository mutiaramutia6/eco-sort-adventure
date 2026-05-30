(function () {
  class EcoSortGame {
    constructor(elements) {
      this.elements = elements;
      this.scoreBoard = new ScoreBoard(elements.scoreLabel);
      this.totalTrash = elements.trashItems.length;
      this.sortedCount = 0;
      this.isFinished = false;
      this.dragDrop = setupTrashSorting(elements.trashItems, elements.bins, (trash, binType) => {
        this.submit(trash, binType);
      });
      this.positionSlots = [
        { left: 8, top: 23 },
        { left: 26, top: 36 },
        { left: 48, top: 26 },
        { left: 70, top: 34 },
        { left: 12, top: 58 },
        { left: 34, top: 51 },
        { left: 58, top: 60 },
        { left: 78, top: 50 }
      ];
    }

    start() {
      this.sortedCount = 0;
      this.isFinished = false;
      this.scoreBoard.reset();
      this.elements.scoreLabel.textContent = `0/${this.totalTrash}`;
      this.elements.moodCharacter.src = "assets/images/characters/child_sad.png";
      this.elements.trashItems.forEach((trash) => {
        trash.classList.remove("sorted", "selected", "wrong");
        trash.disabled = false;
      });
      this.randomizeTrashPositions();
      this.dragDrop.clearSelection();
    }

    randomizeTrashPositions() {
      const slots = [...this.positionSlots].sort(() => Math.random() - 0.5);
      this.elements.trashItems.forEach((trash, index) => {
        const slot = slots[index % slots.length];
        const rotation = Math.round(Math.random() * 56 - 28);
        const offsetX = Math.round(Math.random() * 8 - 4);
        const offsetY = Math.round(Math.random() * 8 - 4);
        trash.style.left = `${Math.min(82, Math.max(6, slot.left + offsetX))}%`;
        trash.style.top = `${Math.min(68, Math.max(20, slot.top + offsetY))}%`;
        trash.style.transform = `rotate(${rotation}deg)`;
        trash.dataset.rotation = String(rotation);
      });
    }

    submit(trash, binType) {
      if (this.isFinished || trash.classList.contains("sorted")) return;

      const isCorrect = trash.dataset.type === binType;
      if (!isCorrect) {
        trash.classList.add("wrong");
        window.EcoAudio.play("wrong");
        window.setTimeout(() => trash.classList.remove("wrong"), 420);
        return;
      }

      trash.classList.add("sorted");
      trash.classList.remove("selected");
      trash.style.transform = "scale(0.2) translateY(30px)";
      trash.disabled = true;
      this.sortedCount += 1;
      this.scoreBoard.addCorrect(1);
      this.elements.scoreLabel.textContent = `${this.sortedCount}/${this.totalTrash}`;
      window.EcoAudio.play("correct");
      this.dragDrop.clearSelection();

      if (this.sortedCount >= this.totalTrash) {
        this.finish();
      }
    }

    finish() {
      this.isFinished = true;
      this.elements.moodCharacter.src = "assets/images/characters/child_happy.png";
      window.EcoAudio.play("win");
      window.setTimeout(() => this.elements.onFinish(), 650);
    }
  }

  window.EcoSortGame = EcoSortGame;
})();
