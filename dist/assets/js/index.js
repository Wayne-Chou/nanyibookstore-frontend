// document.addEventListener("DOMContentLoaded", () => {
//   // 設定唯一的 key
//   const pageKey = "page1_classifiedImages";
//   const buttonsStateKey = "page1_buttonsState";
//   const continueBoxKey = "page1_continueBoxState";

//   // 選擇圖片
//   const imageContainers = document.querySelectorAll(".content .img");
//   // 黑色按鈕
//   const blackButton = document.getElementById("black-button");
//   // 非黑色按鈕
//   const nonBlackButton = document.getElementById("non-black-button");
//   // 黑色區塊
//   const blackZone = document.querySelector(".to-filter-black");
//   // 非黑色區塊
//   const nonBlackZone = document.querySelector(".to-filter-non-black");
//   // 繼續分類區塊
//   const continueBox = document.querySelectorAll(".continue-box");

//   // 遮罩
//   const modalOverlay = document.querySelector(".modal-overlay");
//   const closeModal = document.getElementById("close-modal");
//   const resetButtons = document.querySelectorAll(".clear-session");
//   const page3Key = "page3_classifiedImages";
//   const classifiedImages = "classifiedImages";

//   // 黑色繼續按鈕
//   const FilterBlack = document.querySelector(".filter-black");
//   // 非黑色繼續按鈕
//   const toFilterNonBlack = document.querySelector(".filter-non-black");

//   const btnSection = document.querySelector(".btn-section");
//   const modalOverlay2 = document.querySelector(".modal-overlay2");
//   const closeModal2 = document.getElementById("close-modal2");
//   let activeContainer = null;
//   // 清除 sessionStorage
//   resetButtons.forEach((button) => {
//     button.addEventListener("click", () => {
//       // 清除 sessionStorage
//       sessionStorage.clear();

//       // 刷新頁面以回到初始狀態
//       location.reload();
//     });
//   });

//   // 記錄分類狀態
//   let blackClassified = false;
//   let nonBlackClassified = false;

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

//   // 黑色按鈕
//   blackButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (blackButton.classList.contains("disabled")) return;

//     handleClassification("black", blackZone, "black");
//   });

//   // 非黑色按鈕
//   nonBlackButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (nonBlackButton.classList.contains("disabled")) return;

//     handleClassification("non-black", nonBlackZone, "non-black");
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
//     // 使用 data-type 屬性來進行比對
//     if (activeImage.dataset.type === expectedType) {
//       targetZone.appendChild(activeContainer);
//       activeContainer.classList.remove("active");
//       activeContainer.classList.add("disabled"); // 將已分類圖片禁用
//       activeContainer = null;

//       // 記錄已分類
//       if (type === "black") {
//         blackClassified = true;
//       } else if (type === "non-black") {
//         nonBlackClassified = true;
//       }

//       // 更新分類狀態
//       updateState();

//       // 檢查是否所有圖片都已分類
//       if (areAllImagesClassified()) {
//         disableButtons();
//         continueBox.forEach((box) => {
//           box.classList.add("active");
//         });
//         // 保存繼續分類區塊的狀態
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
//   const content = document.querySelector(".content");
//   const remainingImages = document.querySelectorAll(
//     ".content .img:not(.active)"
//   );
//   if (remainingImages.length === 0) {
//     content.style.display = "none";
//   }

//   // 禁用按鈕
//   function disableButtons() {
//     blackButton.classList.add("disabled");
//     nonBlackButton.classList.add("disabled");
//     imageContainers.forEach((container) => {
//       container.classList.add("disabled");
//     });
//     // 保存按鈕的 disabled 狀態
//     const buttonsState = {
//       blackButtonDisabled: blackButton.classList.contains("disabled"),
//       nonBlackButtonDisabled: nonBlackButton.classList.contains("disabled"),
//     };
//     sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
//   }

//   // 保存分類狀態到 sessionStorage
//   function updateState() {
//     const classifiedImages = {
//       blackClassified,
//       nonBlackClassified,
//     };
//     sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
//   }

//   // 恢復分類狀態
//   function restoreState() {
//     const savedState = sessionStorage.getItem(pageKey);
//     if (savedState) {
//       const { blackClassified, nonBlackClassified } = JSON.parse(savedState);

//       // 恢復分類狀態
//       if (blackClassified) {
//         blackZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("black", blackZone);
//       }
//       if (nonBlackClassified) {
//         nonBlackZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("non-black", nonBlackZone);
//       }
//     }

//     // 恢復按鈕的 disabled 狀態
//     const savedButtonsState = sessionStorage.getItem(buttonsStateKey);
//     if (savedButtonsState) {
//       const { blackButtonDisabled, nonBlackButtonDisabled } =
//         JSON.parse(savedButtonsState);

//       if (blackButtonDisabled) {
//         blackButton.classList.add("disabled");
//       }
//       if (nonBlackButtonDisabled) {
//         nonBlackButton.classList.add("disabled");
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
//       const imgType = image.querySelector("img").dataset.type;
//       if (imgType === type) {
//         targetZone.appendChild(image);
//         image.classList.add("classified");
//         image.classList.add("disabled");
//       }
//     });
//   }
//   if (sessionStorage.getItem(classifiedImages)) {
//     toFilterNonBlack.classList.add("disabled");
//   }
//   // 非黑色繼續按鈕
//   toFilterNonBlack.addEventListener("click", (event) => {
//     // 如果有disabled就打開彈窗
//     if (toFilterNonBlack.classList.contains("disabled")) {
//       // 阻止預設行為
//       event.preventDefault();
//       modalOverlay2.classList.remove("hidden");
//     }
//   });
//   // 添加檢查是否存在 page3_classifiedImages
//   if (sessionStorage.getItem(page3Key)) {
//     FilterBlack.classList.add("disabled");
//   }
//   // 黑色繼續按鈕
//   FilterBlack.addEventListener("click", (event) => {
//     // 如果有disabled就打開彈窗
//     if (FilterBlack.classList.contains("disabled")) {
//       // 阻止預設行為
//       event.preventDefault();
//       modalOverlay2.classList.remove("hidden");
//     }
//   });

//   closeModal2.addEventListener("click", () => {
//     modalOverlay2.classList.add("hidden");
//   });

//   if (
//     sessionStorage.getItem(classifiedImages) &&
//     sessionStorage.getItem(page3Key) &&
//     btnSection.classList.contains("hidden")
//   ) {
//     btnSection.classList.remove("hidden");
//   }
// });

document.addEventListener("DOMContentLoaded", () => {
  // 設定唯一的 key
  const pageKey = "page1_classifiedImages";
  const buttonsStateKey = "page1_buttonsState";
  const continueBoxKey = "page1_continueBoxState";

  // 選擇圖片
  const imageContainers = document.querySelectorAll(".content .img");
  // 黑色按鈕
  const blackButton = document.getElementById("black-button");
  // 非黑色按鈕
  const nonBlackButton = document.getElementById("non-black-button");
  // 黑色區塊
  const blackZone = document.querySelector(".to-filter-black");
  // 非黑色區塊
  const nonBlackZone = document.querySelector(".to-filter-non-black");
  // 繼續分類區塊
  const continueBox = document.querySelectorAll(".continue-box");

  // 遮罩
  const modalOverlay = document.querySelector(".modal-overlay");
  const closeModal = document.getElementById("close-modal");
  const resetButtons = document.querySelectorAll(".clear-session");
  const page3Key = "page3_classifiedImages";
  const classifiedImages = "classifiedImages";

  // 黑色繼續按鈕
  const FilterBlack = document.querySelector(".filter-black");
  // 非黑色繼續按鈕
  const toFilterNonBlack = document.querySelector(".filter-non-black");

  const btnSection = document.querySelector(".btn-section");
  const modalOverlay2 = document.querySelector(".modal-overlay2");
  const closeModal2 = document.getElementById("close-modal2");
  let activeContainer = null;

  // 清除 sessionStorage
  if (resetButtons.length > 0) {
    resetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        sessionStorage.clear();
        location.reload();
      });
    });
  }

  // 記錄分類狀態
  let blackClassified = false;
  let nonBlackClassified = false;

  // 恢復先前分類狀態
  restoreState();

  if (imageContainers.length > 0) {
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
  }

  if (blackButton) {
    blackButton.addEventListener("click", () => {
      if (blackButton.classList.contains("disabled")) return;
      handleClassification("black", blackZone, "black");
    });
  }

  if (nonBlackButton) {
    nonBlackButton.addEventListener("click", () => {
      if (nonBlackButton.classList.contains("disabled")) return;
      handleClassification("non-black", nonBlackZone, "non-black");
    });
  }

  if (closeModal) {
    closeModal.addEventListener("click", () => {
      if (modalOverlay) modalOverlay.classList.add("hidden");
    });
  }

  function handleClassification(expectedType, targetZone, type) {
    if (!activeContainer && !areAllImagesClassified()) {
      alert("請先選擇一張圖片！");
      return;
    }

    const activeImage = activeContainer.querySelector("img");
    if (activeImage && activeImage.dataset.type === expectedType) {
      if (targetZone) {
        targetZone.appendChild(activeContainer);
      }
      activeContainer.classList.remove("active");
      activeContainer.classList.add("disabled");
      activeContainer = null;

      if (type === "black") {
        blackClassified = true;
      } else if (type === "non-black") {
        nonBlackClassified = true;
      }

      updateState();

      if (areAllImagesClassified()) {
        disableButtons();
        continueBox.forEach((box) => {
          box.classList.add("active");
        });
        sessionStorage.setItem(continueBoxKey, "active");
      }
    } else {
      if (modalOverlay) modalOverlay.classList.remove("hidden");
    }
  }

  function areAllImagesClassified() {
    const remainingImages = document.querySelectorAll(
      ".content .img:not(.active)"
    );
    return remainingImages.length === 0;
  }

  const content = document.querySelector(".content");
  const remainingImages = document.querySelectorAll(
    ".content .img:not(.active)"
  );
  if (content && remainingImages.length === 0) {
    content.style.display = "none";
  }

  function disableButtons() {
    if (blackButton) blackButton.classList.add("disabled");
    if (nonBlackButton) nonBlackButton.classList.add("disabled");
    imageContainers.forEach((container) => {
      container.classList.add("disabled");
    });
    const buttonsState = {
      blackButtonDisabled:
        blackButton && blackButton.classList.contains("disabled"),
      nonBlackButtonDisabled:
        nonBlackButton && nonBlackButton.classList.contains("disabled"),
    };
    sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
  }

  function updateState() {
    const classifiedImages = {
      blackClassified,
      nonBlackClassified,
    };
    sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
  }

  function restoreState() {
    const savedState = sessionStorage.getItem(pageKey);
    if (savedState) {
      const { blackClassified, nonBlackClassified } = JSON.parse(savedState);

      if (blackClassified && blackZone) {
        blackZone.classList.add("classified");
        moveClassifiedImages("black", blackZone);
      }
      if (nonBlackClassified && nonBlackZone) {
        nonBlackZone.classList.add("classified");
        moveClassifiedImages("non-black", nonBlackZone);
      }
    }

    const savedButtonsState = sessionStorage.getItem(buttonsStateKey);
    if (savedButtonsState) {
      const { blackButtonDisabled, nonBlackButtonDisabled } =
        JSON.parse(savedButtonsState);

      if (blackButtonDisabled && blackButton) {
        blackButton.classList.add("disabled");
      }
      if (nonBlackButtonDisabled && nonBlackButton) {
        nonBlackButton.classList.add("disabled");
      }
    }

    const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
    if (savedContinueBoxState === "active") {
      continueBox.forEach((box) => {
        box.classList.add("active");
      });
    }
  }

  function moveClassifiedImages(type, targetZone) {
    const images = document.querySelectorAll(".content .img");
    images.forEach((image) => {
      const imgType = image.querySelector("img").dataset.type;
      if (imgType === type && targetZone) {
        targetZone.appendChild(image);
        image.classList.add("classified");
        image.classList.add("disabled");
      }
    });
  }

  if (sessionStorage.getItem(classifiedImages) && toFilterNonBlack) {
    toFilterNonBlack.classList.add("disabled");
  }

  if (toFilterNonBlack) {
    toFilterNonBlack.addEventListener("click", (event) => {
      if (toFilterNonBlack.classList.contains("disabled")) {
        event.preventDefault();
        if (modalOverlay2) modalOverlay2.classList.remove("hidden");
      }
    });
  }

  if (sessionStorage.getItem(page3Key) && FilterBlack) {
    FilterBlack.classList.add("disabled");
  }

  if (FilterBlack) {
    FilterBlack.addEventListener("click", (event) => {
      if (FilterBlack.classList.contains("disabled")) {
        event.preventDefault();
        if (modalOverlay2) modalOverlay2.classList.remove("hidden");
      }
    });
  }

  if (closeModal2) {
    closeModal2.addEventListener("click", () => {
      if (modalOverlay2) modalOverlay2.classList.add("hidden");
    });
  }

  if (
    sessionStorage.getItem(classifiedImages) &&
    sessionStorage.getItem(page3Key) &&
    btnSection &&
    btnSection.classList.contains("hidden")
  ) {
    btnSection.classList.remove("hidden");
  }
});
