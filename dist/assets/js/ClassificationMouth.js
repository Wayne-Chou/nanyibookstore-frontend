document.addEventListener("DOMContentLoaded", () => {
  // 選擇圖片
  const imageContainers = document.querySelectorAll(".content .img");
  // 嘴紅色按鈕
  const redLipsButton = document.getElementById("red-lips-button");
  // 嘴非紅色按鈕
  const nonRedLipsButton = document.getElementById("non-red-lips-button");
  // 嘴紅色區塊
  const redLipsZone = document.querySelector(".to-filter-red-lips");
  // 嘴非紅色鳥類區塊
  const nonRedLipsZone = document.querySelector(".to-filter-non-red-lips");
  // 繼續分類區塊
  const continueBox = document.querySelectorAll(".continue-box");

  const buttonGroup = document.querySelector(".button-group");

  const pageKey = "page3_classifiedImages";
  const buttonsStateKey = "page3_buttonsState";
  const continueBoxKey = "page3_continueBoxState";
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
  let redLipsClassified = false;
  let nonRedLipsClassified = false;

  // 恢復先前分類狀態
  restoreState();

  imageContainers.forEach((container) => {
    container.addEventListener("click", () => {
      // 如果已經選了卡片並且不是同一張就不執行任何事
      if (activeContainer && activeContainer !== container) return;

      // 如果圖片裡面已經有active就移除,activeContainer並設定為空可以重新選卡
      // 否則就新增active,並且activeContainer代表已經有圖片代表不能再有圖片被選
      if (container.classList.contains("active")) {
        container.classList.remove("active");
        activeContainer = null;
      } else {
        container.classList.add("active");
        activeContainer = container;
      }
    });
  });

  // 嘴紅色按鈕
  redLipsButton.addEventListener("click", () => {
    // 如果按鈕被禁用，直接返回
    if (redLipsButton.classList.contains("disabled")) return;

    handleClassification("red-lips", redLipsZone, "red-lips");
  });

  // 嘴非紅色按鈕
  nonRedLipsButton.addEventListener("click", () => {
    // 如果按鈕被禁用，直接返回
    if (nonRedLipsButton.classList.contains("disabled")) return;

    handleClassification("non-red-lips", nonRedLipsZone, "non-red-lips");
  });

  closeModal.addEventListener("click", () => {
    modalOverlay.classList.add("hidden");
  });

  // 分類
  function handleClassification(expectedType, targetZone, type) {
    // 如果沒有選卡片且還有圖片未分類，就顯示提示
    if (!activeContainer && !areAllImagesClassified()) {
      alert("請先選擇一張圖片！");
      return;
    }

    const activeImage = activeContainer.querySelector("img");
    // 使用 data-lip-color 屬性來進行比對
    if (activeImage.dataset.lipColor === expectedType) {
      targetZone.appendChild(activeContainer);
      activeContainer.classList.remove("active");
      activeContainer.classList.add("disabled"); // 將已分類圖片禁用
      activeContainer = null;

      // 記錄已分類
      if (type === "red-lips") {
        redLipsClassified = true;
      } else if (type === "non-red-lips") {
        nonRedLipsClassified = true;
      }

      // 更新分類狀態
      updateState();
      checkAndHideContent();
      // 檢查是否所有圖片都已分類
      if (areAllImagesClassified()) {
        disableButtons();
        continueBox.forEach((box) => {
          box.classList.add("active");
        });
        sessionStorage.setItem(continueBoxKey, "active");

        // 當所有圖片分類完成後，顯示按鈕
        buttonGroup.classList.remove("hidden"); // 顯示按鈕組
        sessionStorage.setItem(pageKey, "completed"); // 保存分類完成狀態
      }
    } else {
      modalOverlay.classList.remove("hidden");
    }
  }

  // 檢查是否所有圖片都已分類
  function areAllImagesClassified() {
    const remainingImages = document.querySelectorAll(
      ".content .img:not(.active)"
    );
    return remainingImages.length === 0; //代表圖片被分類完了
  }

  // 隱藏分類區塊
  function checkAndHideContent() {
    const remainingImages = document.querySelectorAll(
      ".content .img:not(.active):not(.disabled)"
    );
    if (remainingImages.length === 0) {
      classBox.style.display = "none";
    }
  }

  // 禁用按鈕
  function disableButtons() {
    redLipsButton.classList.add("disabled");
    nonRedLipsButton.classList.add("disabled");
    imageContainers.forEach((container) => {
      container.classList.add("disabled");
    });
    // 保存按鈕的 disabled 狀態
    const buttonsState = {
      redLipsButtonDisabled: redLipsButton.classList.contains("disabled"),
      nonRedLipsButtonDisabled: nonRedLipsButton.classList.contains("disabled"),
    };
    sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
  }

  // 保存分類狀態到 sessionStorage
  function updateState() {
    const classifiedImages = {
      redLipsClassified,
      nonRedLipsClassified,
    };
    sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
  }

  // 恢復分類狀態
  function restoreState() {
    const savedState = sessionStorage.getItem(pageKey);
    if (savedState) {
      const { redLipsClassified, nonRedLipsClassified } =
        JSON.parse(savedState);

      // 恢復分類狀態
      if (redLipsClassified) {
        redLipsZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("red-lips", redLipsZone);
      }
      if (nonRedLipsClassified) {
        nonRedLipsZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("non-red-lips", nonRedLipsZone);
      }
    }

    // 恢復按鈕的 disabled 狀態
    const savedButtonsState = sessionStorage.getItem("buttonsState");
    if (savedButtonsState) {
      const { redLipsButtonDisabled, nonRedLipsButtonDisabled } =
        JSON.parse(savedButtonsState);

      if (redLipsButtonDisabled) {
        redLipsButton.classList.add("disabled");
      }
      if (nonRedLipsButtonDisabled) {
        nonRedLipsButton.classList.add("disabled");
      }
    }

    // 如果分類完成，顯示按鈕組
    if (sessionStorage.getItem(pageKey) === "completed") {
      buttonGroup.classList.remove("hidden");
    }
  }

  // 恢復繼續分類區塊的 active 狀態
  const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
  if (savedContinueBoxState === "active") {
    continueBox.forEach((box) => {
      box.classList.add("active");
    });
  }

  // 恢復已分類圖片的位置並禁用
  function moveClassifiedImages(type, targetZone) {
    const images = document.querySelectorAll(".content .img");
    images.forEach((image) => {
      const imgType = image.querySelector("img").dataset.lipColor;
      if (imgType === type) {
        targetZone.appendChild(image);
        image.classList.add("classified");
        image.classList.add("disabled");
      }
    });
  }

  checkAndHideContent();
  // if (sessionStorage.getItem(pageKey)) {
  //   buttonGroup.classList.remove("hidden");
  // }
});
