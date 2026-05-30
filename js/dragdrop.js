(function () {
  function setupTrashSorting(trashItems, bins, onSubmit) {
    let selectedTrash = null;

    function selectTrash(trash) {
      trashItems.forEach((item) => {
        item.classList.remove("selected");
        if (!item.classList.contains("sorted")) {
          item.style.transform = `rotate(${item.dataset.rotation || 0}deg)`;
        }
      });
      selectedTrash = trash;
      selectedTrash.classList.add("selected");
      selectedTrash.style.transform = `scale(1.16) rotate(${selectedTrash.dataset.rotation || -5}deg)`;
    }

    trashItems.forEach((trash) => {
      trash.addEventListener("click", () => {
        if (!trash.classList.contains("sorted")) {
          selectTrash(trash);
        }
      });

      trash.addEventListener("dragstart", (event) => {
        if (trash.classList.contains("sorted")) return;
        selectTrash(trash);
        event.dataTransfer.setData("text/plain", trash.dataset.trashId);
        event.dataTransfer.effectAllowed = "move";
      });
    });

    bins.forEach((bin) => {
      bin.addEventListener("dragover", (event) => {
        event.preventDefault();
        bin.classList.add("drag-over");
      });

      bin.addEventListener("dragleave", () => {
        bin.classList.remove("drag-over");
      });

      bin.addEventListener("drop", (event) => {
        event.preventDefault();
        bin.classList.remove("drag-over");
        if (selectedTrash) {
          onSubmit(selectedTrash, bin.dataset.bin);
        }
      });

      bin.addEventListener("click", () => {
        if (selectedTrash) {
          onSubmit(selectedTrash, bin.dataset.bin);
        }
      });
    });

    return {
      clearSelection() {
        selectedTrash = null;
        trashItems.forEach((item) => {
          item.classList.remove("selected");
          if (!item.classList.contains("sorted")) {
            item.style.transform = `rotate(${item.dataset.rotation || 0}deg)`;
          }
        });
      }
    };
  }

  window.setupTrashSorting = setupTrashSorting;
})();
