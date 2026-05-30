(function () {
  class ScoreBoard {
    constructor(label) {
      this.label = label;
      this.score = 0;
      this.correct = 0;
      this.wrong = 0;
    }

    reset() {
      this.score = 0;
      this.correct = 0;
      this.wrong = 0;
      this.render();
    }

    addCorrect(level) {
      this.correct += 1;
      this.score += 10 + level * 2;
      this.render();
    }

    addWrong() {
      this.wrong += 1;
      this.score = Math.max(0, this.score - 4);
      this.render();
    }

    render() {
      this.label.textContent = String(this.score);
    }
  }

  window.ScoreBoard = ScoreBoard;
})();
