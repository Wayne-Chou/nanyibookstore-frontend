document.addEventListener("DOMContentLoaded", () => {
  // 選擇圖片
  const imageContainers = document.querySelectorAll(".content .img");
  // 嘴型尖按鈕
  const sharpLipsButton = document.getElementById("sharp-lips-button");
  // 嘴型扁按鈕
  const flatLipsButton = document.getElementById("flat-lips-button");
  // 嘴型尖區塊
  const sharpLipsZone = document.querySelector(".to-filter-sharp-lips");
  // 嘴型扁區塊
  const flatLipsZone = document.querySelector(".to-filter-flat-lips");
  // 繼續分類區塊
  const continueBox = document.querySelectorAll(".continue-box");

  const buttonGroup = document.querySelector(".button-group");

  const pageKey = "page7_classifiedImages";
  const buttonsStateKey = "page7_buttonsState";
  const continueBoxKey = "page7_continueBoxState";
  const classBox = document.querySelector(".class-box");
  // 遮罩
  const modalOverlay = document.querySelector(".modal-overlay");
  const closeModal = document.getElementById("close-modal");
  let activeContainer = null;
  const resetButtons = document.querySelectorAll(".clear-session");

  if (resetButtons.length > 0) {
    resetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        sessionStorage.clear();
        location.reload();
      });
    });
  }
  // 記錄分類狀態
  let sharpLipsClassified = false;
  let flatLipsClassified = false;

  // 恢復先前分類狀態
  restoreState();

  imageContainers.forEach((container) => {
    container.addEventListener("click", () => {
      if (activeContainer && activeContainer !== container) return;

      if (container.classList.contains("active")) {
        container.classList.remove("active");
        activeContainer = null;
      } else {
        container.classList.add("active");
        activeContainer = container;
      }
    });
  });

  // 嘴型尖按鈕
  sharpLipsButton.addEventListener("click", () => {
    if (sharpLipsButton.classList.contains("disabled")) return;

    handleClassification("sharp", sharpLipsZone, "sharp-lips");
  });

  // 嘴型扁按鈕
  flatLipsButton.addEventListener("click", () => {
    if (flatLipsButton.classList.contains("disabled")) return;

    handleClassification("flat", flatLipsZone, "flat-lips");
  });

  closeModal.addEventListener("click", () => {
    modalOverlay.classList.add("hidden");
  });

  function handleClassification(expectedType, targetZone, type) {
    if (!activeContainer && !areAllImagesClassified()) {
      alert("請先選擇一張圖片！");
      return;
    }

    const activeImage = activeContainer.querySelector("img");
    if (activeImage.dataset.mouth === expectedType) {
      targetZone.appendChild(activeContainer);
      activeContainer.classList.remove("active");
      activeContainer.classList.add("disabled");
      activeContainer = null;

      if (type === "sharp-lips") {
        sharpLipsClassified = true;
      } else if (type === "flat-lips") {
        flatLipsClassified = true;
      }

      updateState();
      checkAndHideContent();
      if (areAllImagesClassified()) {
        disableButtons();
        continueBox.forEach((box) => {
          box.classList.add("active");
        });
        sessionStorage.setItem(continueBoxKey, "active");
        buttonGroup.classList.remove("hidden");
        sessionStorage.setItem(pageKey, "completed");
      }
    } else {
      modalOverlay.classList.remove("hidden");
    }
  }

  function areAllImagesClassified() {
    const remainingImages = document.querySelectorAll(
      ".content .img:not(.active)"
    );
    return remainingImages.length === 0;
  }

  function checkAndHideContent() {
    const remainingImages = document.querySelectorAll(
      ".content .img:not(.active):not(.disabled)"
    );
    if (remainingImages.length === 0) {
      classBox.style.display = "none";
    }
  }

  function disableButtons() {
    sharpLipsButton.classList.add("disabled");
    flatLipsButton.classList.add("disabled");
    imageContainers.forEach((container) => {
      container.classList.add("disabled");
    });
    const buttonsState = {
      sharpLipsButtonDisabled: sharpLipsButton.classList.contains("disabled"),
      flatLipsButtonDisabled: flatLipsButton.classList.contains("disabled"),
    };
    sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
  }

  function updateState() {
    const classifiedImages = {
      sharpLipsClassified,
      flatLipsClassified,
    };
    sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
  }

  function restoreState() {
    const savedState = sessionStorage.getItem(pageKey);
    if (savedState) {
      const { sharpLipsClassified, flatLipsClassified } =
        JSON.parse(savedState);

      if (sharpLipsClassified) {
        sharpLipsZone.classList.add("classified");
        moveClassifiedImages("sharp", sharpLipsZone);
      }
      if (flatLipsClassified) {
        flatLipsZone.classList.add("classified");
        moveClassifiedImages("flat", flatLipsZone);
      }
    }

    const savedButtonsState = sessionStorage.getItem(buttonsStateKey);
    if (savedButtonsState) {
      const { sharpLipsButtonDisabled, flatLipsButtonDisabled } =
        JSON.parse(savedButtonsState);

      if (sharpLipsButtonDisabled) {
        sharpLipsButton.classList.add("disabled");
      }
      if (flatLipsButtonDisabled) {
        flatLipsButton.classList.add("disabled");
      }
    }

    if (sessionStorage.getItem(pageKey) === "completed") {
      buttonGroup.classList.remove("hidden");
    }
  }

  const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
  if (savedContinueBoxState === "active") {
    continueBox.forEach((box) => {
      box.classList.add("active");
    });
  }

  function moveClassifiedImages(type, targetZone) {
    const images = document.querySelectorAll(".content .img");
    images.forEach((image) => {
      const imgType = image.querySelector("img").dataset.mouth;
      if (imgType === type) {
        targetZone.appendChild(image);
        image.classList.add("classified");
        image.classList.add("disabled");
      }
    });
  }

  checkAndHideContent();
});
