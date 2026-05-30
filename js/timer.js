(function () {
  class GameTimer {
    constructor(label, onFinished) {
      this.label = label;
      this.onFinished = onFinished;
      this.remaining = 0;
      this.interval = null;
    }

    start(seconds) {
      this.stop();
      this.remaining = seconds;
      this.render();
      this.interval = window.setInterval(() => {
        this.remaining -= 1;
        this.render();
        if (this.remaining <= 0) {
          this.stop();
          this.onFinished();
        }
      }, 1000);
    }

    stop() {
      if (this.interval) {
        window.clearInterval(this.interval);
        this.interval = null;
      }
    }

    render() {
      this.label.textContent = String(Math.max(0, this.remaining));
    }
  }

  window.GameTimer = GameTimer;
})();
