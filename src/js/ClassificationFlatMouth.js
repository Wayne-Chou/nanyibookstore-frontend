// document.addEventListener("DOMContentLoaded", () => {
//   // 選擇圖片
//   const imageContainers = document.querySelectorAll(".content .img");
//   // 平嘴按鈕
//   const flatMouthButton = document.getElementById("flat-mouth-button");
//   // 非平嘴按鈕
//   const nonFlatMouthButton = document.getElementById("non-flat-mouth-button");
//   // 平嘴分類區塊
//   const flatMouthZone = document.querySelector(".to-filter-flat-mouth");
//   // 非平嘴分類區塊
//   const nonFlatMouthZone = document.querySelector(".to-filter-non-flat-mouth");
//   // 繼續分類區塊
//   const continueBox = document.querySelectorAll(".continue-box");
//   const buttonGroup = document.querySelector(".button-group");
//   // 遮罩
//   const modalOverlay = document.querySelector(".modal-overlay");
//   const closeModal = document.getElementById("close-modal");
//   const classBox = document.querySelector(".class-box");

//   let activeContainer = null;

//   // 記錄分類狀態
//   let flatMouthClassified = false;
//   let nonFlatMouthClassified = false;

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

//   // 平嘴按鈕
//   flatMouthButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (flatMouthButton.classList.contains("disabled")) return;

//     handleClassification("flat-mouth", flatMouthZone, "flat-mouth");
//   });

//   // 非平嘴按鈕
//   nonFlatMouthButton.addEventListener("click", () => {
//     // 如果按鈕被禁用，直接返回
//     if (nonFlatMouthButton.classList.contains("disabled")) return;

//     handleClassification("non-flat-mouth", nonFlatMouthZone, "non-flat-mouth");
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
//     // 使用 data-mouth-shape 屬性來進行比對
//     if (activeImage.dataset.mouthShape === expectedType) {
//       targetZone.appendChild(activeContainer);
//       activeContainer.classList.remove("active");
//       activeContainer.classList.add("disabled"); // 將已分類圖片禁用
//       activeContainer = null;

//       // 記錄已分類
//       if (type === "flat-mouth") {
//         flatMouthClassified = true;
//       } else if (type === "non-flat-mouth") {
//         nonFlatMouthClassified = true;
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
//     flatMouthButton.classList.add("disabled");
//     nonFlatMouthButton.classList.add("disabled");
//     imageContainers.forEach((container) => {
//       container.classList.add("disabled");
//     });
//     // 保存按鈕的 disabled 狀態
//     const buttonsState = {
//       flatMouthButtonDisabled: flatMouthButton.classList.contains("disabled"),
//       nonFlatMouthButtonDisabled:
//         nonFlatMouthButton.classList.contains("disabled"),
//     };
//     sessionStorage.setItem("buttonsState", JSON.stringify(buttonsState));
//   }

//   // 保存分類狀態到 sessionStorage
//   function updateState() {
//     const classifiedImages = {
//       flatMouthClassified,
//       nonFlatMouthClassified,
//     };
//     sessionStorage.setItem(
//       "classifiedImages",
//       JSON.stringify(classifiedImages)
//     );
//   }

//   // 恢復分類狀態
//   function restoreState() {
//     const savedState = sessionStorage.getItem("classifiedImages");
//     if (savedState) {
//       const { flatMouthClassified, nonFlatMouthClassified } =
//         JSON.parse(savedState);

//       // 恢復分類狀態
//       if (flatMouthClassified) {
//         flatMouthZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("flat-mouth", flatMouthZone);
//       }
//       if (nonFlatMouthClassified) {
//         nonFlatMouthZone.classList.add("classified");
//         // 將已分類的圖片移動到相應區域並禁用
//         moveClassifiedImages("non-flat-mouth", nonFlatMouthZone);
//       }
//     }

//     // 恢復按鈕的 disabled 狀態
//     const savedButtonsState = sessionStorage.getItem("buttonsState");
//     if (savedButtonsState) {
//       const { flatMouthButtonDisabled, nonFlatMouthButtonDisabled } =
//         JSON.parse(savedButtonsState);

//       if (flatMouthButtonDisabled) {
//         flatMouthButton.classList.add("disabled");
//       }
//       if (nonFlatMouthButtonDisabled) {
//         nonFlatMouthButton.classList.add("disabled");
//       }
//     }
//   }

//   // 恢復已分類圖片的位置並禁用
//   function moveClassifiedImages(type, targetZone) {
//     const images = document.querySelectorAll(".content .img");
//     images.forEach((image) => {
//       const imgType = image.querySelector("img").dataset.mouthShape;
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
  // 平嘴按鈕
  const flatMouthButton = document.getElementById("flat-mouth-button");
  // 非平嘴按鈕
  const nonFlatMouthButton = document.getElementById("non-flat-mouth-button");
  // 平嘴分類區塊
  const flatMouthZone = document.querySelector(".to-filter-flat-mouth");
  // 非平嘴分類區塊
  const nonFlatMouthZone = document.querySelector(".to-filter-non-flat-mouth");
  // 繼續分類區塊
  const continueBox = document.querySelectorAll(".continue-box");
  const buttonGroup = document.querySelector(".button-group");
  // 遮罩
  const modalOverlay = document.querySelector(".modal-overlay");
  const closeModal = document.getElementById("close-modal");
  const classBox = document.querySelector(".class-box");
  const classifiedImages = "classifiedImages";
  let activeContainer = null;

  // 記錄分類狀態
  let flatMouthClassified = false;
  let nonFlatMouthClassified = false;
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

  // 平嘴按鈕
  flatMouthButton.addEventListener("click", () => {
    // 如果按鈕被禁用，直接返回
    if (flatMouthButton.classList.contains("disabled")) return;

    handleClassification("flat-mouth", flatMouthZone, "flat-mouth");
  });

  // 非平嘴按鈕
  nonFlatMouthButton.addEventListener("click", () => {
    // 如果按鈕被禁用，直接返回
    if (nonFlatMouthButton.classList.contains("disabled")) return;

    handleClassification("non-flat-mouth", nonFlatMouthZone, "non-flat-mouth");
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
    // 使用 data-mouth-shape 屬性來進行比對
    if (activeImage.dataset.mouthShape === expectedType) {
      targetZone.appendChild(activeContainer);
      activeContainer.classList.remove("active");
      activeContainer.classList.add("disabled"); // 將已分類圖片禁用
      activeContainer = null;

      // 記錄已分類
      if (type === "flat-mouth") {
        flatMouthClassified = true;
      } else if (type === "non-flat-mouth") {
        nonFlatMouthClassified = true;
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
        // 當所有圖片分類完成後，顯示按鈕
        buttonGroup.classList.remove("hidden"); // 顯示按鈕組
        sessionStorage.setItem(classifiedImages, "completed"); // 保存分類完成狀態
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
    flatMouthButton.classList.add("disabled");
    nonFlatMouthButton.classList.add("disabled");
    imageContainers.forEach((container) => {
      container.classList.add("disabled");
    });
    // 保存按鈕的 disabled 狀態
    const buttonsState = {
      flatMouthButtonDisabled: flatMouthButton.classList.contains("disabled"),
      nonFlatMouthButtonDisabled:
        nonFlatMouthButton.classList.contains("disabled"),
    };
    sessionStorage.setItem("buttonsState", JSON.stringify(buttonsState));
  }

  // 保存分類狀態到 sessionStorage
  function updateState() {
    const classifiedImages = {
      flatMouthClassified,
      nonFlatMouthClassified,
    };
    sessionStorage.setItem(
      "classifiedImages",
      JSON.stringify(classifiedImages)
    );
  }

  // 恢復分類狀態
  function restoreState() {
    const savedState = sessionStorage.getItem("classifiedImages");
    if (savedState) {
      const { flatMouthClassified, nonFlatMouthClassified } =
        JSON.parse(savedState);

      // 恢復分類狀態
      if (flatMouthClassified) {
        flatMouthZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("flat-mouth", flatMouthZone);
      }
      if (nonFlatMouthClassified) {
        nonFlatMouthZone.classList.add("classified");
        // 將已分類的圖片移動到相應區域並禁用
        moveClassifiedImages("non-flat-mouth", nonFlatMouthZone);
      }
    }

    // 恢復按鈕的 disabled 狀態
    const savedButtonsState = sessionStorage.getItem("buttonsState");
    if (savedButtonsState) {
      const { flatMouthButtonDisabled, nonFlatMouthButtonDisabled } =
        JSON.parse(savedButtonsState);

      if (flatMouthButtonDisabled) {
        flatMouthButton.classList.add("disabled");
      }
      if (nonFlatMouthButtonDisabled) {
        nonFlatMouthButton.classList.add("disabled");
      }
    }
    // 如果分類完成，顯示按鈕組
    if (sessionStorage.getItem(classifiedImages) === "completed") {
      buttonGroup.classList.remove("hidden");
    }
  }

  // 恢復已分類圖片的位置並禁用
  function moveClassifiedImages(type, targetZone) {
    const images = document.querySelectorAll(".content .img");
    images.forEach((image) => {
      const imgType = image.querySelector("img").dataset.mouthShape;
      if (imgType === type) {
        targetZone.appendChild(image);
        image.classList.add("classified");
        image.classList.add("disabled");
      }
    });
  }
  checkAndHideContent();
});
