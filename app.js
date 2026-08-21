/**
 * 客製化溝通板 - 船型整合設計 應用程式邏輯 (app.js)
 */

// 預設資料結構 (包含參考圖片中的預設文字與圖示)
const defaultBoardData = {
  frames: {
    boardCanvas: null,
    shipPeople: null,
    shipDescription: null,
    shipItemsActions: null,
    panelCoreSubjects: null,
    panelJudgment: null
  },
  textData: {
    board_main_title: "溝通板整合設計指南",
    core_subjects_title: "核心主詞與人物",
    judgment_title: "判斷與確認",
    judgment_instruction: "請指著對應的符號",
    btn_yes_label: "是 / 好",
    btn_no_label: "否 / 不好",
    ship_people_title: "人物篇 & 主詞",
    ship_people_instruction: "請指著您想找的人",
    ship_desc_title: "描述與狀態篇",
    ship_desc_instruction: "請指著您想表達方式或狀態",
    ship_items_title: "物品篇 & 動作",
    items_instruction: "請指著您需要的物品",
    actions_instruction: "請指著您想做的事情"
  },
  coreSubjects: [
    { id: "core_1", label: "我", icon: "fa-user", photoUrl: null, color: "card-color-blue" },
    { id: "core_2", label: "你", icon: "fa-user-group", photoUrl: null, color: "card-color-green" },
    { id: "core_3", label: "後生", icon: "fa-person", photoUrl: null, color: "card-color-orange" },
    { id: "core_4", label: "育玲", icon: "fa-person-dress", photoUrl: null, color: "card-color-pink" },
    { id: "core_5", label: "後生", icon: "fa-user-graduate", photoUrl: null, color: "card-color-blue" },
    { id: "core_6", label: "有美", icon: "fa-circle-user", photoUrl: null, color: "card-color-yellow" }
  ],
  people: [
    { id: "p_1", label: "爸爸", icon: "fa-user-tie", photoUrl: null, color: "card-color-green" },
    { id: "p_2", label: "媽媽", icon: "fa-person-breastfeeding", photoUrl: null, color: "card-color-pink" },
    { id: "p_3", label: "姐姐", icon: "fa-user-nurse", photoUrl: null, color: "card-color-orange" },
    { id: "p_4", label: "宇形", icon: "fa-user-large", photoUrl: null, color: "card-color-blue" },
    { id: "p_5", label: "偉凡", icon: "fa-user-ninja", photoUrl: null, color: "card-color-yellow" },
    { id: "p_6", label: "恰慧", icon: "fa-user-astronaut", photoUrl: null, color: "card-color-pink" },
    { id: "p_7", label: "社工", icon: "fa-briefcase-medical", photoUrl: null, color: "card-color-purple" },
    { id: "p_8", label: "老師", icon: "fa-chalkboard-user", photoUrl: null, color: "card-color-blue" }
  ],
  description: [
    { id: "d_1", label: "大力", icon: "fa-weight-hanging", photoUrl: null, color: "card-color-blue" },
    { id: "d_2", label: "小力", icon: "fa-weight-scale", photoUrl: null, color: "card-color-yellow" },
    { id: "d_3", label: "快", icon: "fa-rocket", photoUrl: null, color: "card-color-orange" },
    { id: "d_4", label: "慢", icon: "fa-snail", photoUrl: null, color: "card-color-green" },
    { id: "d_5", label: "這裡", icon: "fa-location-crosshairs", photoUrl: null, color: "card-color-blue" },
    { id: "d_6", label: "那裡", icon: "fa-location-arrow", photoUrl: null, color: "card-color-purple" },
    { id: "d_7", label: "多", icon: "fa-cubes", photoUrl: null, color: "card-color-blue" },
    { id: "d_8", label: "少", icon: "fa-square-minus", photoUrl: null, color: "card-color-yellow" }
  ],
  items: [
    { id: "i_1", label: "水壺", icon: "fa-bottle-water", photoUrl: null, color: "card-color-blue" },
    { id: "i_2", label: "電腦", icon: "fa-desktop", photoUrl: null, color: "card-color-blue" },
    { id: "i_3", label: "桌子", icon: "fa-table", photoUrl: null, color: "card-color-yellow" },
    { id: "i_4", label: "剪刀", icon: "fa-scissors", photoUrl: null, color: "card-color-pink" },
    { id: "i_5", label: "筆", icon: "fa-pen", photoUrl: null, color: "card-color-blue" },
    { id: "i_6", label: "紙", icon: "fa-file-lines", photoUrl: null, color: "card-color-green" },
    { id: "i_7", label: "標籤貼", icon: "fa-note-sticky", photoUrl: null, color: "card-color-yellow" },
    { id: "i_8", label: "手機", icon: "fa-mobile-screen-button", photoUrl: null, color: "card-color-blue" },
    { id: "i_9", label: "眼鏡", icon: "fa-glasses", photoUrl: null, color: "card-color-orange" }
  ],
  actions: [
    { id: "a_1", label: "印", icon: "fa-print", photoUrl: null, color: "card-color-orange" },
    { id: "a_2", label: "工作", icon: "fa-briefcase", photoUrl: null, color: "card-color-yellow" },
    { id: "a_3", label: "借", icon: "fa-hand-holding-heart", photoUrl: null, color: "card-color-green" },
    { id: "a_4", label: "去", icon: "fa-hand-point-right", photoUrl: null, color: "card-color-orange" },
    { id: "a_5", label: "碰", icon: "fa-hand-back-fist", photoUrl: null, color: "card-color-pink" },
    { id: "a_6", label: "碰", icon: "fa-hand-pointer", photoUrl: null, color: "card-color-yellow" },
    { id: "a_7", label: "去 (學校)", icon: "fa-person-walking", photoUrl: null, color: "card-color-purple" },
    { id: "a_8", label: "看 (電視)", icon: "fa-eye", photoUrl: null, color: "card-color-blue" },
    { id: "a_9", label: "吃", icon: "fa-utensils", photoUrl: null, color: "card-color-orange" }
  ]
};

// 狀態管理
let boardData = JSON.parse(JSON.stringify(defaultBoardData));
let isEditMode = false;
let currentSentence = [];
let targetCardForPhoto = null;

// 初始化頁面
document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage();
  renderAll();
  initEventListeners();
  initSpeechSynthesis();
});

// ==========================================================================
// 載入與儲存資料
// ==========================================================================

function loadFromLocalStorage() {
  const saved = localStorage.getItem("communication_board_data");
  if (saved) {
    try {
      boardData = JSON.parse(saved);
      if (!boardData.frames) boardData.frames = {};
      if (!boardData.frames.boardCanvas) {
        boardData.frames.boardCanvas = defaultBoardData.frames.boardCanvas;
      }
    } catch (e) {
      console.error("無法解析 localstorage 資料:", e);
      boardData = JSON.parse(JSON.stringify(defaultBoardData));
    }
  }
}

function saveToLocalStorage() {
  localStorage.setItem("communication_board_data", JSON.stringify(boardData));
}

// ==========================================================================
// 渲染畫面
// ==========================================================================

function renderAll() {
  // 1. 渲染所有可編輯純文字元素 (標題、提示等)
  document.querySelectorAll(".editable-text[data-key]").forEach(el => {
    const key = el.dataset.key;
    if (boardData.textData && boardData.textData[key] !== undefined) {
      el.textContent = boardData.textData[key];
    }
  });

  // 2. 渲染各分區卡片網格
  renderGrid("gridCoreSubjects", boardData.coreSubjects, "coreSubjects");
  renderGrid("gridPeople", boardData.people, "people");
  renderGrid("gridDescription", boardData.description, "description");
  renderGrid("gridItems", boardData.items, "items");
  renderGrid("gridActions", boardData.actions, "actions");

  // 3. 渲染自訂版面外框背景
  renderContainerFrames();

  // 4. 更新編輯模式狀態
  updateEditModeUI();
}

function renderContainerFrames() {
  if (!boardData.frames) boardData.frames = {};

  const frameContainers = [
    { id: "boardCanvas", label: "更換最外層外框" },
    { id: "shipPeople", label: "更換外框" },
    { id: "shipDescription", label: "更換外框" },
    { id: "shipItemsActions", label: "更換外框" },
    { id: "panelCoreSubjects", label: "更換外框" },
    { id: "panelJudgment", label: "更換外框" }
  ];

  frameContainers.forEach(item => {
    const id = item.id;
    const labelText = item.label;
    const el = document.getElementById(id);
    if (!el) return;

    // 清除該元素專屬的舊 overlay
    Array.from(el.children).forEach(child => {
      if (child.classList && child.classList.contains("ship-frame-overlay") && child.dataset.frameId === id) {
        child.remove();
      }
    });

    // 如果有自訂背景圖
    if (boardData.frames[id]) {
      el.style.backgroundImage = `url(${boardData.frames[id]})`;
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
      el.style.backgroundRepeat = "no-repeat";
      if (id === "boardCanvas") {
        el.classList.add("has-custom-frame");
      }
    } else {
      el.style.backgroundImage = "";
      if (id === "boardCanvas") {
        el.classList.remove("has-custom-frame");
      }
    }

    // 建立更換外框按鈕
    const overlay = document.createElement("div");
    overlay.className = `ship-frame-overlay no-print ${id === "boardCanvas" ? "board-canvas-frame-overlay" : ""}`;
    overlay.dataset.frameId = id;
    overlay.innerHTML = `
      <i class="fa-solid fa-image"></i>
      <span>${labelText}</span>
      ${boardData.frames[id] ? '<button class="photo-overlay-btn btn-remove-frame" title="恢復預設外框">重設</button>' : ''}
    `;

    overlay.addEventListener("click", (e) => {
      if (!isEditMode) return;
      e.stopPropagation();

      if (e.target.classList.contains("btn-remove-frame")) {
        boardData.frames[id] = null;
        saveToLocalStorage();
        renderAll();
        return;
      }

      targetFrameContainerId = id;
      document.getElementById("framePhotoInput").click();
    });

    el.appendChild(overlay);
  });
}

function renderGrid(containerId, cardsList, sectionKey) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  cardsList.forEach((card, index) => {
    const cardEl = createCardElement(card, sectionKey);
    container.appendChild(cardEl);
  });

  // 在編輯模式下顯示「➕ 新增卡片」按鈕
  const addBtn = document.createElement("div");
  addBtn.className = "add-card-btn";
  addBtn.innerHTML = '<i class="fa-solid fa-plus"></i><span>新增卡片</span>';
  addBtn.title = "在這個分區新增一張新卡片";
  addBtn.addEventListener("click", () => {
    addNewCardToSection(sectionKey);
  });
  container.appendChild(addBtn);
}

function addNewCardToSection(sectionKey) {
  const colors = ["card-color-green", "card-color-pink", "card-color-orange", "card-color-blue", "card-color-yellow", "card-color-purple"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  const newCard = {
    id: sectionKey + "_" + Date.now(),
    label: "新項目",
    icon: "fa-star",
    photoUrl: null,
    color: randomColor
  };

  boardData[sectionKey].push(newCard);
  saveToLocalStorage();
  renderAll();
}

function deleteCardFromSection(sectionKey, cardId) {
  if (confirm("確定要刪除這張卡片嗎？")) {
    boardData[sectionKey] = boardData[sectionKey].filter(c => c.id !== cardId);
    saveToLocalStorage();
    renderAll();
  }
}

function createCardElement(card, sectionKey) {
  const cardDiv = document.createElement("div");
  cardDiv.className = `card ${card.color || 'card-color-blue'}`;
  cardDiv.dataset.cardId = card.id;

  // 編輯模式的刪除按鈕
  const deleteBadge = document.createElement("div");
  deleteBadge.className = "card-delete-badge no-print";
  deleteBadge.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  deleteBadge.title = "刪除此卡片";
  deleteBadge.addEventListener("click", (e) => {
    e.stopPropagation();
    deleteCardFromSection(sectionKey, card.id);
  });
  cardDiv.appendChild(deleteBadge);

  // 圖片內容 (相片或向量圖示)
  const imgWrapper = document.createElement("div");
  imgWrapper.className = "card-img-wrapper";
  
  if (card.photoUrl) {
    const img = document.createElement("img");
    img.src = card.photoUrl;
    img.alt = card.label;
    img.className = "card-img";
    imgWrapper.appendChild(img);
  } else {
    const icon = document.createElement("i");
    icon.className = `fa-solid ${card.icon || 'fa-image'} card-icon-fallback`;
    imgWrapper.appendChild(icon);
  }

  // 編輯模式的照片替換覆蓋層
  const photoOverlay = document.createElement("div");
  photoOverlay.className = "photo-overlay";
  photoOverlay.innerHTML = `
    <i class="fa-solid fa-camera"></i>
    <span>更換照片</span>
    ${card.photoUrl ? '<button class="photo-overlay-btn btn-remove-photo" title="移除照片">移除</button>' : ''}
  `;

  // 點擊更換照片觸發
  photoOverlay.addEventListener("click", (e) => {
    if (!isEditMode) return;
    e.stopPropagation();
    
    // 如果點擊了移除照片按鈕
    if (e.target.classList.contains("btn-remove-photo")) {
      card.photoUrl = null;
      saveToLocalStorage();
      renderAll();
      return;
    }

    targetCardForPhoto = card;
    document.getElementById("cardPhotoInput").click();
  });

  imgWrapper.appendChild(photoOverlay);

  // 文字標籤
  const labelDiv = document.createElement("div");
  labelDiv.className = "card-label editable-text";
  labelDiv.textContent = card.label;
  labelDiv.dataset.cardId = card.id;

  cardDiv.appendChild(imgWrapper);
  cardDiv.appendChild(labelDiv);

  // 卡片點擊事件 (溝通模式下的語音發音與語句組合)
  cardDiv.addEventListener("click", (e) => {
    if (isEditMode) return; // 編輯模式下不觸發發音/加入語句

    // 視覺高亮
    cardDiv.classList.add("card-active");
    setTimeout(() => cardDiv.classList.remove("card-active"), 300);

    // 語音朗讀
    speak(card.label);

    // 加入語句組合列
    addTokenToSentence(card);
  });

  return cardDiv;
}

// ==========================================================================
// 編輯模式控制 (Edit Mode / ContentEditable)
// ==========================================================================

function updateEditModeUI() {
  const body = document.body;
  const banner = document.getElementById("editNoticeBanner");
  const btnUse = document.getElementById("btnModeUse");
  const btnEdit = document.getElementById("btnModeEdit");

  if (isEditMode) {
    body.classList.remove("mode-use");
    body.classList.add("mode-edit");
    banner.style.display = "flex";
    btnUse.classList.remove("active");
    btnEdit.classList.add("active");
  } else {
    body.classList.remove("mode-edit");
    body.classList.add("mode-use");
    banner.style.display = "none";
    btnEdit.classList.remove("active");
    btnUse.classList.add("active");
  }

  // 設定所有可編輯文字元素的 contenteditable 屬性
  document.querySelectorAll(".editable-text").forEach(el => {
    el.setAttribute("contenteditable", isEditMode ? "true" : "false");
  });
}

// 監聽所有 contenteditable 文字修改並寫回 boardData
function initTextEditListeners() {
  document.addEventListener("blur", (e) => {
    if (!e.target.classList.contains("editable-text")) return;

    const el = e.target;
    const key = el.dataset.key;
    const cardId = el.dataset.cardId;
    const newText = el.textContent.trim();

    // 1. 如果是固定標題/提示
    if (key) {
      boardData.textData[key] = newText;
      saveToLocalStorage();
    }

    // 2. 如果是卡片標籤文字
    if (cardId) {
      const card = findCardById(cardId);
      if (card) {
        card.label = newText;
        saveToLocalStorage();
      }
    }
  }, true);
}

function findCardById(id) {
  const lists = [
    boardData.coreSubjects,
    boardData.people,
    boardData.description,
    boardData.items,
    boardData.actions
  ];

  for (let list of lists) {
    const found = list.find(c => c.id === id);
    if (found) return found;
  }
  return null;
}

let targetFrameContainerId = null;

// 相片檔案選擇處理
function initPhotoUpload() {
  const photoInput = document.getElementById("cardPhotoInput");
  photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file || !targetCardForPhoto) return;

    // 檔案大小限制 3MB 防止 Base64 過大
    if (file.size > 3 * 1024 * 1024) {
      alert("照片檔案過大，請選擇小於 3MB 的圖片！");
      photoInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      targetCardForPhoto.photoUrl = event.target.result;
      saveToLocalStorage();
      renderAll();
      photoInput.value = ""; // reset
    };
    reader.readAsDataURL(file);
  });

  // 版面外框選擇處理
  const frameInput = document.getElementById("framePhotoInput");
  frameInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file || !targetFrameContainerId) return;

    if (file.size > 4 * 1024 * 1024) {
      alert("外框圖片過大，請選擇小於 4MB 的圖片！");
      frameInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (!boardData.frames) boardData.frames = {};
      boardData.frames[targetFrameContainerId] = event.target.result;
      saveToLocalStorage();
      renderAll();
      frameInput.value = ""; // reset
    };
    reader.readAsDataURL(file);
  });
}

// ==========================================================================
// 語句組合欄 (Sentence Builder)
// ==========================================================================

function addTokenToSentence(card) {
  currentSentence.push(card);
  renderSentenceTokens();
}

function renderSentenceTokens() {
  const container = document.getElementById("sentenceTokens");
  if (currentSentence.length === 0) {
    container.innerHTML = '<span class="placeholder-text">點擊卡片組合句子...</span>';
    return;
  }

  container.innerHTML = "";
  currentSentence.forEach((card, index) => {
    const token = document.createElement("div");
    token.className = "sentence-token";

    if (card.photoUrl) {
      const img = document.createElement("img");
      img.src = card.photoUrl;
      img.className = "sentence-token-img";
      token.appendChild(img);
    }

    const text = document.createElement("span");
    text.textContent = card.label;
    token.appendChild(text);

    container.appendChild(token);
  });
}

// ==========================================================================
// 語音發音 (Web Speech API Text-to-Speech)
// ==========================================================================

let synth = window.speechSynthesis;
let zhVoice = null;

function initSpeechSynthesis() {
  if (!("speechSynthesis" in window)) {
    console.warn("當前瀏覽器不支援 Web Speech API 語音發音");
    return;
  }

  function loadVoices() {
    const voices = synth.getVoices();
    // 優先找 zh-TW (台灣繁體), 次選 zh-HK / zh-CN / 普通話
    zhVoice = voices.find(v => v.lang.includes("zh-TW")) ||
              voices.find(v => v.lang.includes("zh-HK")) ||
              voices.find(v => v.lang.includes("zh")) || null;
  }

  loadVoices();
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }
}

function speak(text) {
  if (!synth) return;
  synth.cancel(); // 停止先前的朗讀

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9; // 朗讀速度適中
  utterance.pitch = 1.0;

  if (zhVoice) {
    utterance.voice = zhVoice;
  } else {
    utterance.lang = "zh-TW";
  }

  synth.speak(utterance);
}

// ==========================================================================
// 按鈕事件初始化
// ==========================================================================

function initEventListeners() {
  // 1. 模式切換
  document.getElementById("btnModeUse").addEventListener("click", () => {
    isEditMode = false;
    updateEditModeUI();
  });

  document.getElementById("btnModeEdit").addEventListener("click", () => {
    isEditMode = true;
    updateEditModeUI();
  });

  // 2. 判斷與確認按鈕 (是/好, 否/不好)
  document.querySelectorAll(".judgment-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const speakText = btn.dataset.speak;
      const wordText = btn.dataset.word;
      speak(speakText);

      addTokenToSentence({ label: wordText, photoUrl: null });
    });
  });

  // 3. 語句組合控制
  document.getElementById("btnSpeakSentence").addEventListener("click", () => {
    if (currentSentence.length === 0) return;
    const fullText = currentSentence.map(c => c.label).join(" ");
    speak(fullText);
  });

  document.getElementById("btnBackspace").addEventListener("click", () => {
    currentSentence.pop();
    renderSentenceTokens();
  });

  document.getElementById("btnClearSentence").addEventListener("click", () => {
    currentSentence = [];
    renderSentenceTokens();
  });

  // 4. 測試語音
  document.getElementById("btnTestVoice").addEventListener("click", () => {
    speak("溝通板語音測試成功，祝您溝通順暢！");
  });

  // 5. 匯出設定 (JSON 包含 Base64 照片)
  document.getElementById("btnExport").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(boardData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `溝通板設定備份_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  // 6. 匯入設定 (JSON)
  document.getElementById("importFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (imported.coreSubjects && imported.people) {
          boardData = imported;
          saveToLocalStorage();
          renderAll();
          alert("備份檔匯入成功！");
        } else {
          alert("匯入失敗：格式不符合溝通板設定檔！");
        }
      } catch (err) {
        alert("JSON 解析失敗，請確認檔案正確！");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  // 7. 列印
  document.getElementById("btnPrint").addEventListener("click", () => {
    window.print();
  });

  // 8. 重設
  document.getElementById("btnReset").addEventListener("click", () => {
    if (confirm("確定要重設溝通板為預設內容嗎？所有相片與自訂文字將會恢復原狀！")) {
      boardData = JSON.parse(JSON.stringify(defaultBoardData));
      localStorage.removeItem("communication_board_data");
      renderAll();
    }
  });

  // 9. 折疊/展開溝通原則
  const btnTogglePrinciples = document.getElementById("btnTogglePrinciples");
  const principlesHeader = document.getElementById("principlesHeader");
  const principlesContent = document.getElementById("principlesContent");
  const principlesToggleIcon = document.getElementById("principlesToggleIcon");

  if (principlesHeader && principlesContent) {
    const toggleFunc = () => {
      if (principlesContent.style.display === "none") {
        principlesContent.style.display = "grid";
        principlesToggleIcon.className = "fa-solid fa-chevron-up";
      } else {
        principlesContent.style.display = "none";
        principlesToggleIcon.className = "fa-solid fa-chevron-down";
      }
    };
    btnTogglePrinciples?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFunc();
    });
    principlesHeader.addEventListener("click", (e) => {
      if (e.target.classList.contains("editable-text") && isEditMode) return;
      toggleFunc();
    });
  }

  // 10. 更換最外層外框按鈕
  document.getElementById("btnChangeOuterFrame")?.addEventListener("click", () => {
    if (!isEditMode) return;
    targetFrameContainerId = "boardCanvas";
    document.getElementById("framePhotoInput").click();
  });

  // 相片上傳與文字編輯
  initPhotoUpload();
  initTextEditListeners();
}
