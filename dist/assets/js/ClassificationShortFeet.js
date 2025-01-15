// document.addEventListener("DOMContentLoaded", () => {
//   // 選擇圖片
//   const imageContainers = document.querySelectorAll(".content .img");
//   // 腳短按鈕
//   const shortFeetButton = document.getElementById("short-feet-button");
//   // 腳長按鈕
//   const longFeetButton = document.getElementById("non-short-feet-button");
//   // 腳短區塊
//   const shortFeetZone = document.querySelector(".to-filter-short-feet");
//   // 腳長區塊
//   const longFeetZone = document.querySelector(".to-filter-non-short-feet");
//   // 繼續分類區塊
//   const continueBox = document.querySelectorAll(".continue-box");

//   const pageKey = "page4_classifiedImages";
//   const buttonsStateKey = "page4_buttonsState";
//   const continueBoxKey = "page4_continueBoxState";
//   const page3Key = "page3_classifiedImages";
//   const classifiedImages = "page7_classifiedImages";

//   // 腳長繼續按鈕
//   const filterShortFeet = document.querySelector(".filter-short-feet");
//   // 腳短繼續按鈕
//   const filterNonShortFeet = document.querySelector(".filter-non-short-feet");

//   const btnSection = document.querySelector(".btn-section");
//   const modalOverlay2 = document.querySelector(".modal-overlay2");
//   const closeModal2 = document.getElementById("close-modal2");

//   const classBox = document.querySelector(".class-box");
//   // 遮罩
//   const modalOverlay = document.querySelector(".modal-overlay");
//   const closeModal = document.getElementById("close-modal");
//   let activeContainer = null;

//   // 記錄分類狀態
//   let shortFeetClassified = false;
//   let longFeetClassified = false;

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

//   // 腳短按鈕
//   shortFeetButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (shortFeetButton.classList.contains("disabled")) return;

//     handleClassification("short-foot", shortFeetZone, "short-foot");
//   });

//   // 腳長按鈕
//   longFeetButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (longFeetButton.classList.contains("disabled")) return;

//     handleClassification("long-foot", longFeetZone, "long-foot");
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
//     // 使用 data-foot-size 屬性來進行比對
//     if (activeImage.dataset.footSize === expectedType) {
//       targetZone.appendChild(activeContainer);
//       activeContainer.classList.remove("active");
//       activeContainer.classList.add("disabled"); // 將已分類圖片禁用
//       activeContainer = null;

//       // 記錄已分類
//       if (type === "short-foot") {
//         shortFeetClassified = true;
//       } else if (type === "long-foot") {
//         longFeetClassified = true;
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
//     shortFeetButton.classList.add("disabled");
//     longFeetButton.classList.add("disabled");
//     imageContainers.forEach((container) => {
//       container.classList.add("disabled");
//     });
//     // 保存按鈕的 disabled 狀態
//     const buttonsState = {
//       shortFeetButtonDisabled: shortFeetButton.classList.contains("disabled"),
//       longFeetButtonDisabled: longFeetButton.classList.contains("disabled"),
//     };
//     sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
//   }

//   // 保存分類狀態到 sessionStorage
//   function updateState() {
//     const classifiedImages = {
//       shortFeetClassified,
//       longFeetClassified,
//     };
//     sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
//   }

//   // 恢復分類狀態
//   function restoreState() {
//     const savedState = sessionStorage.getItem(pageKey);
//     if (savedState) {
//       const { shortFeetClassified, longFeetClassified } =
//         JSON.parse(savedState);

//       // 恢復分類狀態
//       if (shortFeetClassified) {
//         shortFeetZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("short-foot", shortFeetZone);
//       }
//       if (longFeetClassified) {
//         longFeetZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("long-foot", longFeetZone);
//       }
//     }

//     // 恢復按鈕的 disabled 狀態
//     const savedButtonsState = sessionStorage.getItem("buttonsState");
//     if (savedButtonsState) {
//       const { shortFeetButtonDisabled, longFeetButtonDisabled } =
//         JSON.parse(savedButtonsState);

//       if (shortFeetButtonDisabled) {
//         shortFeetButton.classList.add("disabled");
//       }
//       if (longFeetButtonDisabled) {
//         longFeetButton.classList.add("disabled");
//       }
//     }
//   }
//   // 恢復繼續分類區塊的 active 狀態
//   const savedContinueBoxState = sessionStorage.getItem(continueBoxKey);
//   if (savedContinueBoxState === "active") {
//     continueBox.forEach((box) => {
//       box.classList.add("active");
//     });
//   }
//   // 恢復已分類圖片的位置並禁用
//   function moveClassifiedImages(type, targetZone) {
//     const images = document.querySelectorAll(".content .img");
//     images.forEach((image) => {
//       const imgType = image.querySelector("img").dataset.footSize;
//       if (imgType === type) {
//         targetZone.appendChild(image);
//         image.classList.add("classified");
//         image.classList.add("disabled");
//       }
//     });
//   }
//   checkAndHideContent();
//   // 非黑色繼續按鈕
//   filterShortFeet.addEventListener("click", (event) => {
//     // 如果有disabled就打開彈窗
//     if (filterShortFeet.classList.contains("disabled")) {
//       // 阻止預設行為
//       event.preventDefault();
//       modalOverlay2.classList.remove("hidden");
//     }
//   });
//   // 添加檢查是否存在 page3_classifiedImages
//   if (sessionStorage.getItem(page3Key)) {
//     filterShortFeet.classList.add("disabled");
//   }
//   // 黑色繼續按鈕
//   filterNonShortFeet.addEventListener("click", (event) => {
//     // 如果有disabled就打開彈窗
//     if (filterNonShortFeet.classList.contains("disabled")) {
//       // 阻止預設行為
//       event.preventDefault();
//       modalOverlay2.classList.remove("hidden");
//     }
//   });
//   if (sessionStorage.getItem(classifiedImages)) {
//     filterNonShortFeet.classList.add("disabled");
//   }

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
  // 選擇圖片
  const imageContainers = document.querySelectorAll(".content .img");
  // 腳短按鈕
  const shortFeetButton = document.getElementById("short-feet-button");
  // 腳長按鈕
  const longFeetButton = document.getElementById("non-short-feet-button");
  // 腳短區塊
  const shortFeetZone = document.querySelector(".to-filter-short-feet");
  // 腳長區塊
  const longFeetZone = document.querySelector(".to-filter-non-short-feet");
  // 繼續分類區塊
  const continueBox = document.querySelectorAll(".continue-box");

  const pageKey = "page4_classifiedImages";
  const buttonsStateKey = "page4_buttonsState";
  const continueBoxKey = "page4_continueBoxState";
  const page3Key = "page3_classifiedImages";
  const classifiedImages = "page7_classifiedImages";

  // 腳長繼續按鈕
  const filterShortFeet = document.querySelector(".filter-short-feet");
  // 腳短繼續按鈕
  const filterNonShortFeet = document.querySelector(".filter-non-short-feet");

  const btnSection = document.querySelector(".btn-section");
  const modalOverlay2 = document.querySelector(".modal-overlay2");
  const closeModal2 = document.getElementById("close-modal2");

  const classBox = document.querySelector(".class-box");
  // 遮罩
  const modalOverlay = document.querySelector(".modal-overlay");
  const closeModal = document.getElementById("close-modal");
  let activeContainer = null;

  // 記錄分類狀態
  let shortFeetClassified = false;
  let longFeetClassified = false;
  const resetButtons = document.querySelectorAll(".clear-session");

  if (resetButtons.length > 0) {
    resetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        sessionStorage.clear();
        location.reload();
      });
    });
  }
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

  // 腳短按鈕
  if (shortFeetButton) {
    shortFeetButton.addEventListener("click", () => {
      // 如果按鈕被禁用，直接返回
      if (shortFeetButton.classList.contains("disabled")) return;

      handleClassification("short-foot", shortFeetZone, "short-foot");
    });
  }

  // 腳長按鈕
  if (longFeetButton) {
    longFeetButton.addEventListener("click", () => {
      // 如果按鈕被禁用，直接返回
      if (longFeetButton.classList.contains("disabled")) return;

      handleClassification("long-foot", longFeetZone, "long-foot");
    });
  }

  if (closeModal) {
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
    // 使用 data-foot-size 屬性來進行比對
    if (activeImage.dataset.footSize === expectedType) {
      targetZone.appendChild(activeContainer);
      activeContainer.classList.remove("active");
      activeContainer.classList.add("disabled"); // 將已分類圖片禁用
      activeContainer = null;

      // 記錄已分類
      if (type === "short-foot") {
        shortFeetClassified = true;
      } else if (type === "long-foot") {
        longFeetClassified = true;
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
    if (remainingImages.length === 0) {
      classBox.style.display = "none";
    }
  }

  // 禁用按鈕
  function disableButtons() {
    if (shortFeetButton) {
      shortFeetButton.classList.add("disabled");
    }
    if (longFeetButton) {
      longFeetButton.classList.add("disabled");
    }
    imageContainers.forEach((container) => {
      container.classList.add("disabled");
    });
    // 保存按鈕的 disabled 狀態
    const buttonsState = {
      shortFeetButtonDisabled: shortFeetButton.classList.contains("disabled"),
      longFeetButtonDisabled: longFeetButton.classList.contains("disabled"),
    };
    sessionStorage.setItem(buttonsStateKey, JSON.stringify(buttonsState));
  }

  // 保存分類狀態到 sessionStorage
  function updateState() {
    const classifiedImages = {
      shortFeetClassified,
      longFeetClassified,
    };
    sessionStorage.setItem(pageKey, JSON.stringify(classifiedImages));
  }

  // 恢復分類狀態
  function restoreState() {
    const savedState = sessionStorage.getItem(pageKey);
    if (savedState) {
      const { shortFeetClassified, longFeetClassified } =
        JSON.parse(savedState);

      // 恢復分類狀態
      if (shortFeetClassified) {
        shortFeetZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("short-foot", shortFeetZone);
      }
      if (longFeetClassified) {
        longFeetZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("long-foot", longFeetZone);
      }
    }

    // 恢復按鈕的 disabled 狀態
    const savedButtonsState = sessionStorage.getItem("buttonsState");
    if (savedButtonsState) {
      const { shortFeetButtonDisabled, longFeetButtonDisabled } =
        JSON.parse(savedButtonsState);

      if (shortFeetButtonDisabled) {
        shortFeetButton.classList.add("disabled");
      }
      if (longFeetButtonDisabled) {
        longFeetButton.classList.add("disabled");
      }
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
      const imgType = image.querySelector("img").dataset.footSize;
      if (imgType === type) {
        targetZone.appendChild(image);
        image.classList.add("classified");
        image.classList.add("disabled");
      }
    });
  }
  checkAndHideContent();
  // 非黑色繼續按鈕
  if (filterShortFeet) {
    filterShortFeet.addEventListener("click", (event) => {
      // 如果有disabled就打開彈窗
      if (filterShortFeet.classList.contains("disabled")) {
        // 阻止預設行為
        event.preventDefault();
        modalOverlay2.classList.remove("hidden");
      }
    });
  }
  // 添加檢查是否存在 page3_classifiedImages
  if (sessionStorage.getItem(page3Key)) {
    if (filterShortFeet) {
      filterShortFeet.classList.add("disabled");
    }
  }
  // 黑色繼續按鈕
  if (filterNonShortFeet) {
    filterNonShortFeet.addEventListener("click", (event) => {
      // 如果有disabled就打開彈窗
      if (filterNonShortFeet.classList.contains("disabled")) {
        // 阻止預設行為
        event.preventDefault();
        modalOverlay2.classList.remove("hidden");
      }
    });
  }
  if (sessionStorage.getItem(classifiedImages)) {
    if (filterNonShortFeet) {
      filterNonShortFeet.classList.add("disabled");
    }
  }

  if (closeModal2) {
    closeModal2.addEventListener("click", () => {
      modalOverlay2.classList.add("hidden");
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
