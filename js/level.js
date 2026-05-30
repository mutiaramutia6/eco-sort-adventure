(function () {
  const levels = [
    { level: 1, time: 45, target: 6 },
    { level: 2, time: 40, target: 8 },
    { level: 3, time: 35, target: 10 }
  ];

  function getLevelConfig(levelNumber) {
    return levels[Math.min(levelNumber - 1, levels.length - 1)];
  }

  function getMaxLevel() {
    return levels.length;
  }

  window.EcoLevels = {
    getLevelConfig,
    getMaxLevel
  };
})();
