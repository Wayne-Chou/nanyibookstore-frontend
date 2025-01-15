// document.addEventListener("DOMContentLoaded", () => {
//   // 選擇圖片
//   const imageContainers = document.querySelectorAll(".content .img");
//   // 紅色腳按鈕
//   const redFeetButton = document.getElementById("red-feet-button");
//   // 非紅色腳按鈕
//   const nonRedFeetButton = document.getElementById("non-red-feet-button");
//   // 紅色腳區塊
//   const redFeetZone = document.querySelector(".to-filter-red-feet");
//   // 非紅色腳區塊
//   const nonRedFeetZone = document.querySelector(".to-filter-non-red-feet");
//   // 繼續分類區塊
//   const continueBox = document.querySelectorAll(".continue-box");
//   // 原本鳥類區塊
//   const classBox = document.querySelector(".class-box");
//   // 遮罩
//   const modalOverlay = document.querySelector(".modal-overlay");
//   const closeModal = document.getElementById("close-modal");

//   const continueBoxKey = "page2_continueBoxState";
//   const pageKey = "page2_classifiedImages";
//   const buttonsStateKey = "page2_buttonsState";
//   let activeContainer = null;

//   // 記錄分類狀態
//   let redFeetClassified = false;
//   let nonRedFeetClassified = false;

//   // 恢復先前分類狀態
//   restoreState();

//   imageContainers.forEach((container) => {
//     container.addEventListener("click", () => {
//       // 如果已經選了卡片並且不是同一張就不執行任何事
//       if (activeContainer && activeContainer !== container) return;

//       // 如果圖片裡面已經有active就移除,activeContainer並設定為空可以重新選卡
//       // 否則就新增active,並且activeContainer代表已經有圖片代表不能再有圖片被選
//       if (container.classList.contains("active")) {
//         container.classList.remove("active");
//         activeContainer = null;
//       } else {
//         container.classList.add("active");
//         activeContainer = container;
//       }
//     });
//   });

//   // 紅色腳按鈕
//   redFeetButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (redFeetButton.classList.contains("disabled")) return;

//     handleClassification("red-feet", redFeetZone, "red-feet");
//   });

//   // 非紅色腳按鈕
//   nonRedFeetButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (nonRedFeetButton.classList.contains("disabled")) return;

//     handleClassification("non-red-feet", nonRedFeetZone, "non-red-feet");
//   });

//   closeModal.addEventListener("click", () => {
//     modalOverlay.classList.add("hidden");
//   });

//   // 分類
//   function handleClassification(expectedType, targetZone, type) {
//     // 如果沒有選卡片且還有圖片未分類，就顯示提示
//     if (!activeContainer && !areAllImagesClassified()) {
//       alert("請先選擇一張圖片！");
//       return;
//     }

//     const activeImage = activeContainer.querySelector("img");
//     // 使用 data-feet-color 屬性來進行比對
//     if (activeImage.dataset.feetColor === expectedType) {
//       targetZone.appendChild(activeContainer);
//       activeContainer.classList.remove("active");
//       activeContainer.classList.add("disabled"); // 將已分類圖片禁用
//       activeContainer = null;

//       // 記錄已分類
//       if (type === "red-feet") {
//         redFeetClassified = true;
//       } else if (type === "non-red-feet") {
//         nonRedFeetClassified = true;
//       }

//       // 更新分類狀態
//       updateState();
//       checkAndHideContent();
//       // 檢查是否所有圖片都已分類
//       if (areAllImagesClassified()) {
//         disableButtons();
//         continueBox.forEach((box) => {
//           box.classList.add("active");
//         });
//         sessionStorage.setItem(continueBoxKey, "active");
//       }
//     } else {
//       modalOverlay.classList.remove("hidden");
//     }
//   }

//   // 檢查是否所有圖片都已分類
//   function areAllImagesClassified() {
//     const remainingImages = document.querySelectorAll(
//       ".content .img:not(.active)"
//     );
//     return remainingImages.length === 0; //代表圖片被分類完了
//   }
//   function checkAndHideContent() {
//     const remainingImages = document.querySelectorAll(
//       ".content .img:not(.active):not(.disabled)"
//     );
//     if (remainingImages.length === 0) {
//       classBox.style.display = "none";
//     }
//   }
//   // 禁用按鈕
//   function disableButtons() {
//     redFeetButton.classList.add("disabled");
//     nonRedFeetButton.classList.add("disabled");
//     imageContainers.forEach((container) => {
//       container.classList.add("disabled");
//     });
//     // 保存按鈕的 disabled 狀態
//     const buttonsState = {
//       redFeetButtonDisabled: redFeetButton.classList.contains("disabled"),
//       nonRedFeetButtonDisabled: nonRedFeetButton.classList.contains("disabled"),
//     };
//     sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
//   }

//   // 保存分類狀態到 sessionStorage
//   function updateState() {
//     const classifiedImages = {
//       redFeetClassified,
//       nonRedFeetClassified,
//     };
//     sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
//   }

//   // 恢復分類狀態
//   function restoreState() {
//     const savedState = sessionStorage.getItem(pageKey);
//     if (savedState) {
//       const { redFeetClassified, nonRedFeetClassified } =
//         JSON.parse(savedState);

//       // 恢復分類狀態
//       if (redFeetClassified) {
//         redFeetZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("red-feet", redFeetZone);
//       }
//       if (nonRedFeetClassified) {
//         nonRedFeetZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("non-red-feet", nonRedFeetZone);
//       }
//     }

//     // 恢復按鈕的 disabled 狀態
//     const savedButtonsState = sessionStorage.getItem("buttonsState");
//     if (savedButtonsState) {
//       const { redFeetButtonDisabled, nonRedFeetButtonDisabled } =
//         JSON.parse(savedButtonsState);

//       if (redFeetButtonDisabled) {
//         redFeetButton.classList.add("disabled");
//       }
//       if (nonRedFeetButtonDisabled) {
//         nonRedFeetButton.classList.add("disabled");
//       }
//     }
//     // 恢復繼續分類區塊的 active 狀態
//     const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
//     if (savedContinueBoxState === "active") {
//       continueBox.forEach((box) => {
//         box.classList.add("active");
//       });
//     }
//   }

//   // 恢復已分類圖片的位置並禁用
//   function moveClassifiedImages(type, targetZone) {
//     const images = document.querySelectorAll(".content .img");
//     images.forEach((image) => {
//       const imgType = image.querySelector("img").dataset.feetColor;
//       if (imgType === type) {
//         targetZone.appendChild(image);
//         image.classList.add("classified");
//         image.classList.add("disabled");
//       }
//     });
//   }
//   checkAndHideContent();
// });

document.addEventListener("DOMContentLoaded", () => {
  // 選擇圖片
  const imageContainers = document.querySelectorAll(".content .img");
  // 紅色腳按鈕
  const redFeetButton = document.getElementById("red-feet-button");
  // 非紅色腳按鈕
  const nonRedFeetButton = document.getElementById("non-red-feet-button");
  // 紅色腳區塊
  const redFeetZone = document.querySelector(".to-filter-red-feet");
  // 非紅色腳區塊
  const nonRedFeetZone = document.querySelector(".to-filter-non-red-feet");
  // 繼續分類區塊
  const continueBox = document.querySelectorAll(".continue-box");
  // 原本鳥類區塊 (檢查是否存在)
  const classBox = document.querySelector(".class-box");
  // 遮罩
  const modalOverlay = document.querySelector(".modal-overlay");
  const closeModal = document.getElementById("close-modal");

  const continueBoxKey = "page2_continueBoxState";
  const pageKey = "page2_classifiedImages";
  const buttonsStateKey = "page2_buttonsState";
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
  let redFeetClassified = false;
  let nonRedFeetClassified = false;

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

  // 紅色腳按鈕
  if (redFeetButton) {
    // 添加判斷確認是否有該按鈕
    redFeetButton.addEventListener("click", () => {
      // 如果按鈕被禁用，直接返回
      if (redFeetButton.classList.contains("disabled")) return;

      handleClassification("red-feet", redFeetZone, "red-feet");
    });
  }

  // 非紅色腳按鈕
  if (nonRedFeetButton) {
    // 添加判斷確認是否有該按鈕
    nonRedFeetButton.addEventListener("click", () => {
      // 如果按鈕被禁用，直接返回
      if (nonRedFeetButton.classList.contains("disabled")) return;

      handleClassification("non-red-feet", nonRedFeetZone, "non-red-feet");
    });
  }

  // 檢查是否有關閉按鈕並綁定事件
  if (closeModal) {
    // 添加判斷確認是否有該按鈕
    closeModal.addEventListener("click", () => {
      modalOverlay.classList.add("hidden");
    });
  }

  // 分類
  function handleClassification(expectedType, targetZone, type) {
    // 如果沒有選卡片且還有圖片未分類，就顯示提示
    if (!activeContainer && !areAllImagesClassified()) {
      alert("請先選擇一張圖片！");
      return;
    }

    const activeImage = activeContainer.querySelector("img");
    // 使用 data-feet-color 屬性來進行比對
    if (activeImage.dataset.feetColor === expectedType) {
      targetZone.appendChild(activeContainer);
      activeContainer.classList.remove("active");
      activeContainer.classList.add("disabled"); // 將已分類圖片禁用
      activeContainer = null;

      // 記錄已分類
      if (type === "red-feet") {
        redFeetClassified = true;
      } else if (type === "non-red-feet") {
        nonRedFeetClassified = true;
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

  function checkAndHideContent() {
    const remainingImages = document.querySelectorAll(
      ".content .img:not(.active):not(.disabled)"
    );
    if (remainingImages.length === 0 && classBox) {
      // 確認classBox是否存在
      classBox.style.display = "none";
    }
  }

  // 禁用按鈕
  function disableButtons() {
    redFeetButton.classList.add("disabled");
    nonRedFeetButton.classList.add("disabled");
    imageContainers.forEach((container) => {
      container.classList.add("disabled");
    });
    // 保存按鈕的 disabled 狀態
    const buttonsState = {
      redFeetButtonDisabled: redFeetButton.classList.contains("disabled"),
      nonRedFeetButtonDisabled: nonRedFeetButton.classList.contains("disabled"),
    };
    sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
  }

  // 保存分類狀態到 sessionStorage
  function updateState() {
    const classifiedImages = {
      redFeetClassified,
      nonRedFeetClassified,
    };
    sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
  }

  // 恢復分類狀態
  function restoreState() {
    const savedState = sessionStorage.getItem(pageKey);
    if (savedState) {
      const { redFeetClassified, nonRedFeetClassified } =
        JSON.parse(savedState);

      // 恢復分類狀態
      if (redFeetClassified) {
        redFeetZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("red-feet", redFeetZone);
      }
      if (nonRedFeetClassified) {
        nonRedFeetZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("non-red-feet", nonRedFeetZone);
      }
    }

    // 恢復按鈕的 disabled 狀態
    const savedButtonsState = sessionStorage.getItem("buttonsState");
    if (savedButtonsState) {
      const { redFeetButtonDisabled, nonRedFeetButtonDisabled } =
        JSON.parse(savedButtonsState);

      if (redFeetButtonDisabled) {
        redFeetButton.classList.add("disabled");
      }
      if (nonRedFeetButtonDisabled) {
        nonRedFeetButton.classList.add("disabled");
      }
    }
    // 恢復繼續分類區塊的 active 狀態
    const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
    if (savedContinueBoxState === "active") {
      continueBox.forEach((box) => {
        box.classList.add("active");
      });
    }
  }

  // 恢復已分類圖片的位置並禁用
  function moveClassifiedImages(type, targetZone) {
    const images = document.querySelectorAll(".content .img");
    images.forEach((image) => {
      const imgType = image.querySelector("img").dataset.feetColor;
      if (imgType === type) {
        targetZone.appendChild(image);
        image.classList.add("classified");
        image.classList.add("disabled");
      }
    });
  }

  checkAndHideContent();
});
