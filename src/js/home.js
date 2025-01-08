document.addEventListener("DOMContentLoaded", () => {
  const modalOverlay = document.querySelector(".modal-overlay");
  const closeModal = document.getElementById("close-modal");
  const caption = document.querySelector(".caption");
  const resetButtons = document.querySelectorAll(".clear-session");

  if (caption) {
    caption.addEventListener("click", () => {
      if (modalOverlay) {
        modalOverlay.classList.remove("hidden");
      }
    });
  }

  if (closeModal) {
    closeModal.addEventListener("click", () => {
      if (modalOverlay) {
        modalOverlay.classList.add("hidden");
      }
    });
  }

  if (resetButtons.length > 0) {
    resetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        sessionStorage.clear();
        location.reload();
      });
    });
  }
});
