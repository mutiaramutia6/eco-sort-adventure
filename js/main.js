(function () {
  const gameScreen = document.querySelector("#game-screen");
  const resultScreen = document.querySelector("#result-screen");

  function showGame() {
    resultScreen.classList.remove("active");
    gameScreen.classList.add("active");
  }

  function showResult() {
    gameScreen.classList.remove("active");
    resultScreen.classList.add("active");
  }

  const game = new EcoSortGame({
    scoreLabel: document.querySelector("#score-label"),
    moodCharacter: document.querySelector("#mood-character"),
    trashItems: document.querySelectorAll(".trash-item"),
    bins: document.querySelectorAll(".bin"),
    onFinish: showResult
  });

  document.querySelector("#retry-button").addEventListener("click", () => {
    showGame();
    game.start();
  });

  game.start();
})();
