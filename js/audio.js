(function () {
  class AudioManager {
    constructor() {
      this.enabled = true;
      this.context = null;
      this.bgmTimer = null;
    }

    unlock() {
      if (!this.context) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.context = new AudioContext();
        }
      }
      if (this.context && this.context.state === "suspended") {
        this.context.resume();
      }
    }

    playBgm() {
      this.unlock();
      if (this.bgmTimer) return;
      this.bgmTimer = window.setInterval(() => {
        this.beep("bgm");
      }, 520);
    }

    stopBgm() {
      if (this.bgmTimer) {
        window.clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
    }

    play(type) {
      this.unlock();
      const audio = new Audio(`assets/sounds/${type}.mp3`);
      audio.volume = 0.45;
      audio.play().catch(() => this.beep(type));
    }

    beep(type) {
      if (!this.context) return;
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const tones = {
        bgm: [330, 0.07],
        correct: [660, 0.12],
        wrong: [180, 0.16],
        win: [740, 0.24],
        lose: [130, 0.28]
      };
      const [frequency, duration] = tones[type] || [440, 0.12];
      oscillator.frequency.value = frequency;
      oscillator.type = type === "wrong" || type === "lose" ? "sawtooth" : "sine";
      gain.gain.setValueAtTime(0.0001, this.context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.16, this.context.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(this.context.destination);
      oscillator.start();
      oscillator.stop(this.context.currentTime + duration);
    }
  }

  window.EcoAudio = new AudioManager();
})();
