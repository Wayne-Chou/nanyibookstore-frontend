const modalOverlay = document.querySelector(".modal-overlay");
const closeModal = document.getElementById("close-modal");

const caption = document.querySelector(".caption");
caption.addEventListener("click", () => {
  modalOverlay.classList.remove("hidden");
});
closeModal.addEventListener("click", () => {
  modalOverlay.classList.add("hidden");
});
