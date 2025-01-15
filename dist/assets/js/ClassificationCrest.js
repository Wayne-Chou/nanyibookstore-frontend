// document.addEventListener("DOMContentLoaded", () => {
//   // 選擇圖片
//   const imageContainers = document.querySelectorAll(".content .img");
//   // 冠羽豎起按鈕
//   const erectCrestButton = document.getElementById("erect-crest-button");
//   // 冠羽服貼按鈕
//   const flatCrestButton = document.getElementById("flat-crest-button");
//   // 冠羽豎起區塊
//   const erectCrestZone = document.querySelector(".to-filter-erect");
//   // 冠羽服貼區塊
//   const flatCrestZone = document.querySelector(".to-filter-flat");
//   // 繼續分類區塊
//   const continueBox = document.querySelectorAll(".continue-box");
//   const buttonGroup = document.querySelector(".button-group");
//   const pageKey = "page5_classifiedImages";
//   const buttonsStateKey = "page5_buttonsState";
//   const continueBoxKey = "page5_continueBoxState";
//   const classBox = document.querySelector(".class-box");
//   // 遮罩
//   const modalOverlay = document.querySelector(".modal-overlay");
//   const closeModal = document.getElementById("close-modal");
//   let activeContainer = null;

//   // 記錄分類狀態
//   let erectCrestClassified = false;
//   let flatCrestClassified = false;

//   // 恢復先前分類狀態
//   restoreState();

//   // 為每個圖片容器添加點擊事件
//   imageContainers.forEach((container) => {
//     container.addEventListener("click", () => {
//       if (activeContainer && activeContainer !== container) return;

//       if (container.classList.contains("active")) {
//         container.classList.remove("active");
//         activeContainer = null;
//       } else {
//         container.classList.add("active");
//         activeContainer = container;
//       }
//     });
//   });

//   // 冠羽豎起按鈕
//   erectCrestButton.addEventListener("click", () => {
//     if (erectCrestButton.classList.contains("disabled")) return;

//     handleClassification("erect", erectCrestZone, "erect");
//   });

//   // 冠羽服貼按鈕
//   flatCrestButton.addEventListener("click", () => {
//     if (flatCrestButton.classList.contains("disabled")) return;

//     handleClassification("flat", flatCrestZone, "flat");
//   });

//   // 關閉遮罩
//   closeModal.addEventListener("click", () => {
//     modalOverlay.classList.add("hidden");
//   });

//   // 分類處理函式
//   function handleClassification(expectedType, targetZone, type) {
//     if (!activeContainer && !areAllImagesClassified()) {
//       alert("請先選擇一張圖片！");
//       return;
//     }

//     const activeImage = activeContainer.querySelector("img");
//     if (activeImage.dataset.crest === expectedType) {
//       targetZone.appendChild(activeContainer);
//       activeContainer.classList.remove("active");
//       activeContainer.classList.add("disabled");
//       activeContainer = null;

//       if (type === "erect") {
//         erectCrestClassified = true;
//       } else if (type === "flat") {
//         flatCrestClassified = true;
//       }

//       updateState();
//       checkAndHideContent();

//       // 每次分類後立即檢查條件
//       checkAndShowButtonGroup();

//       if (areAllImagesClassified()) {
//         disableButtons();
//         continueBox.forEach((box) => {
//           box.classList.add("active");
//         });
//         sessionStorage.setItem(continueBoxKey, "active");
//         checkAndShowButtonGroup(); // 確保立即檢查條件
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
//     return remainingImages.length === 0;
//   }

//   // 如果所有圖片都已分類，隱藏分類區域
//   function checkAndHideContent() {
//     const remainingImages = document.querySelectorAll(
//       ".content .img:not(.active):not(.disabled)"
//     );
//     if (remainingImages.length === 0) {
//       classBox.style.display = "none";
//     }
//   }

//   // 停用所有按鈕和圖片
//   function disableButtons() {
//     erectCrestButton.classList.add("disabled");
//     flatCrestButton.classList.add("disabled");
//     imageContainers.forEach((container) => {
//       container.classList.add("disabled");
//     });

//     const buttonsState = {
//       erectCrestButtonDisabled: erectCrestButton.classList.contains("disabled"),
//       flatCrestButtonDisabled: flatCrestButton.classList.contains("disabled"),
//     };
//     sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
//   }

//   // 更新分類狀態至 sessionStorage
//   function updateState() {
//     const classifiedImages = {
//       erectCrestClassified,
//       flatCrestClassified,
//     };
//     sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
//   }

//   // 恢復分類狀態
//   function restoreState() {
//     const savedState = sessionStorage.getItem(pageKey);
//     if (savedState) {
//       const { erectCrestClassified, flatCrestClassified } =
//         JSON.parse(savedState);

//       if (erectCrestClassified) {
//         erectCrestZone.classList.add("classified");
//         moveClassifiedImages("erect", erectCrestZone);
//       }
//       if (flatCrestClassified) {
//         flatCrestZone.classList.add("classified");
//         moveClassifiedImages("flat", flatCrestZone);
//       }
//     }

//     const savedButtonsState = sessionStorage.getItem(buttonsStateKey);
//     if (savedButtonsState) {
//       const { erectCrestButtonDisabled, flatCrestButtonDisabled } =
//         JSON.parse(savedButtonsState);

//       if (erectCrestButtonDisabled) {
//         erectCrestButton.classList.add("disabled");
//       }
//       if (flatCrestButtonDisabled) {
//         flatCrestButton.classList.add("disabled");
//       }
//     }

//     const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
//     if (savedContinueBoxState === "active") {
//       continueBox.forEach((box) => {
//         box.classList.add("active");
//       });
//     }

//     // 添加檢查條件，確保符合條件後顯示按鈕組
//     checkAndShowButtonGroup();
//   }

//   // 檢查條件並顯示按鈕組
//   function checkAndShowButtonGroup() {
//     if (
//       sessionStorage.getItem(pageKey) &&
//       sessionStorage.getItem(continueBoxKey)
//     ) {
//       buttonGroup.classList.remove("hidden");
//     }
//   }

//   // 移動已分類的圖片到對應區域
//   function moveClassifiedImages(type, targetZone) {
//     const images = document.querySelectorAll(".content .img");
//     images.forEach((image) => {
//       const imgType = image.querySelector("img").dataset.crest;
//       if (imgType === type) {
//         targetZone.appendChild(image);
//         image.classList.add("classified");
//         image.classList.add("disabled");
//       }
//     });
//   }

//   // 初始化檢查內容
//   checkAndHideContent();
// });

document.addEventListener("DOMContentLoaded", () => {
  // 確認需要的元素是否存在
  const imageContainers = document.querySelectorAll(".content .img");
  const erectCrestButton = document.getElementById("erect-crest-button");
  const flatCrestButton = document.getElementById("flat-crest-button");
  const erectCrestZone = document.querySelector(".to-filter-erect");
  const flatCrestZone = document.querySelector(".to-filter-flat");
  const continueBox = document.querySelectorAll(".continue-box");
  const buttonGroup = document.querySelector(".button-group");
  const classBox = document.querySelector(".class-box");
  const modalOverlay = document.querySelector(".modal-overlay");
  const closeModal = document.getElementById("close-modal");
  const resetButtons = document.querySelectorAll(".clear-session");

  if (resetButtons.length > 0) {
    resetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        sessionStorage.clear();
        location.reload();
      });
    });
  }
  // 如果關鍵元素不存在則跳出
  if (
    !erectCrestButton ||
    !flatCrestButton ||
    !erectCrestZone ||
    !flatCrestZone ||
    !buttonGroup ||
    !modalOverlay ||
    !closeModal
  ) {
    return;
  }

  // 分類資料儲存的 Key
  const pageKey = "page5_classifiedImages";
  const buttonsStateKey = "page5_buttonsState";
  const continueBoxKey = "page5_continueBoxState";

  let activeContainer = null;
  let erectCrestClassified = false;
  let flatCrestClassified = false;

  // 恢復先前分類狀態
  restoreState();

  // 為每個圖片容器添加點擊事件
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

  // 冠羽豎起按鈕事件
  erectCrestButton.addEventListener("click", () => {
    if (erectCrestButton.classList.contains("disabled")) return;
    handleClassification("erect", erectCrestZone, "erect");
  });

  // 冠羽服貼按鈕事件
  flatCrestButton.addEventListener("click", () => {
    if (flatCrestButton.classList.contains("disabled")) return;
    handleClassification("flat", flatCrestZone, "flat");
  });

  // 關閉遮罩按鈕事件
  closeModal.addEventListener("click", () => {
    modalOverlay.classList.add("hidden");
  });

  // 分類處理函式
  function handleClassification(expectedType, targetZone, type) {
    if (!activeContainer && !areAllImagesClassified()) {
      alert("請先選擇一張圖片！");
      return;
    }

    const activeImage = activeContainer.querySelector("img");
    if (activeImage.dataset.crest === expectedType) {
      targetZone.appendChild(activeContainer);
      activeContainer.classList.remove("active");
      activeContainer.classList.add("disabled");
      activeContainer = null;

      if (type === "erect") {
        erectCrestClassified = true;
      } else if (type === "flat") {
        flatCrestClassified = true;
      }

      updateState();
      checkAndHideContent();

      // 每次分類後立即檢查條件
      checkAndShowButtonGroup();

      if (areAllImagesClassified()) {
        disableButtons();
        continueBox.forEach((box) => {
          box.classList.add("active");
        });
        sessionStorage.setItem(continueBoxKey, "active");
        checkAndShowButtonGroup(); // 確保立即檢查條件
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
    return remainingImages.length === 0;
  }

  // 如果所有圖片都已分類，隱藏分類區域
  function checkAndHideContent() {
    if (!classBox) return;
    const remainingImages = document.querySelectorAll(
      ".content .img:not(.active):not(.disabled)"
    );
    if (remainingImages.length === 0) {
      classBox.style.display = "none";
    }
  }

  // 停用所有按鈕和圖片
  function disableButtons() {
    erectCrestButton.classList.add("disabled");
    flatCrestButton.classList.add("disabled");
    imageContainers.forEach((container) => {
      container.classList.add("disabled");
    });

    const buttonsState = {
      erectCrestButtonDisabled: erectCrestButton.classList.contains("disabled"),
      flatCrestButtonDisabled: flatCrestButton.classList.contains("disabled"),
    };
    sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
  }

  // 更新分類狀態至 sessionStorage
  function updateState() {
    const classifiedImages = {
      erectCrestClassified,
      flatCrestClassified,
    };
    sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
  }

  // 恢復分類狀態
  function restoreState() {
    const savedState = sessionStorage.getItem(pageKey);
    if (savedState) {
      const { erectCrestClassified, flatCrestClassified } =
        JSON.parse(savedState);

      if (erectCrestClassified) {
        erectCrestZone.classList.add("classified");
        moveClassifiedImages("erect", erectCrestZone);
      }
      if (flatCrestClassified) {
        flatCrestZone.classList.add("classified");
        moveClassifiedImages("flat", flatCrestZone);
      }
    }

    const savedButtonsState = sessionStorage.getItem(buttonsStateKey);
    if (savedButtonsState) {
      const { erectCrestButtonDisabled, flatCrestButtonDisabled } =
        JSON.parse(savedButtonsState);

      if (erectCrestButtonDisabled) {
        erectCrestButton.classList.add("disabled");
      }
      if (flatCrestButtonDisabled) {
        flatCrestButton.classList.add("disabled");
      }
    }

    const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
    if (savedContinueBoxState === "active") {
      continueBox.forEach((box) => {
        box.classList.add("active");
      });
    }

    // 添加檢查條件，確保符合條件後顯示按鈕組
    checkAndShowButtonGroup();
  }

  // 檢查條件並顯示按鈕組
  function checkAndShowButtonGroup() {
    if (!buttonGroup) return;
    if (
      sessionStorage.getItem(pageKey) &&
      sessionStorage.getItem(continueBoxKey)
    ) {
      buttonGroup.classList.remove("hidden");
    }
  }

  // 移動已分類的圖片到對應區域
  function moveClassifiedImages(type, targetZone) {
    const images = document.querySelectorAll(".content .img");
    images.forEach((image) => {
      const imgType = image.querySelector("img").dataset.crest;
      if (imgType === type) {
        targetZone.appendChild(image);
        image.classList.add("classified");
        image.classList.add("disabled");
      }
    });
  }

  // 初始化檢查內容
  checkAndHideContent();
});
