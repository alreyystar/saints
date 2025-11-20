// ====== ELEMENTS ======
const fileInput = document.getElementById("file-input");
const chooseBtn = document.getElementById("choose-btn");
const dropArea = document.getElementById("drop-area");
const errorText = document.getElementById("error");
const editorSection = document.getElementById("editor-section");
const palettesContainer = document.getElementById("palettes");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const downloadBtn = document.getElementById("download-btn");
const reuploadBtn = document.getElementById("reupload-btn");

const cookieBanner = document.getElementById("cookie-banner");
const cookieAccept = document.getElementById("cookie-accept");

const MAX_SIZE_BYTES = 25 * 1024 * 1024;

// ====== COLOR PRESETS (20+ efek) ======
const PRESETS = [
  {
    id: "navy-blue",
    label: "Navy Gamer",
    tag: "Daily",
    swatches: ["#0f172a", "#38bdf8"],
    overlayType: "solid",
    overlayColor: "#1d4ed8",
    alpha: 0.55,
  },
  {
    id: "cotton-candy",
    label: "Cotton Candy",
    tag: "Cute",
    swatches: ["#f9a8d4", "#a5b4fc"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#f9a8d4" },
      { offset: 1, color: "#a5b4fc" },
    ],
    alpha: 0.6,
  },
  {
    id: "sunset-pop",
    label: "Sunset Pop",
    tag: "Daily",
    swatches: ["#fb7185", "#f97316"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#fb7185" },
      { offset: 1, color: "#f97316" },
    ],
    alpha: 0.55,
  },
  {
    id: "mint-dream",
    label: "Mint Dream",
    tag: "Fresh",
    swatches: ["#22c55e", "#22d3ee"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#22c55e" },
      { offset: 1, color: "#22d3ee" },
    ],
    alpha: 0.55,
  },
  {
    id: "neon-night",
    label: "Neon Night",
    tag: "Gaming",
    swatches: ["#020617", "#a855f7"],
    overlayType: "solid",
    overlayColor: "#7c3aed",
    alpha: 0.6,
  },
  {
    id: "icy-blue",
    label: "Icy Blue",
    tag: "Chill",
    swatches: ["#0ea5e9", "#e0f2fe"],
    overlayType: "solid",
    overlayColor: "#0ea5e9",
    alpha: 0.5,
  },
  {
    id: "soft-rose",
    label: "Soft Rose",
    tag: "Softie",
    swatches: ["#fecaca", "#f9a8d4"],
    overlayType: "solid",
    overlayColor: "#f9a8d4",
    alpha: 0.5,
  },
  {
    id: "rainbow-festival",
    label: "Rainbow Festival",
    tag: "Event",
    swatches: ["#fb7185", "#facc15", "#22c55e"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#fb7185" },
      { offset: 0.33, color: "#facc15" },
      { offset: 0.66, color: "#22c55e" },
      { offset: 1, color: "#38bdf8" },
    ],
    alpha: 0.55,
  },
  {
    id: "christmas",
    label: "Christmas Glow",
    tag: "Natal",
    swatches: ["#16a34a", "#b91c1c", "#facc15"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#166534" },
      { offset: 0.5, color: "#b91c1c" },
      { offset: 1, color: "#facc15" },
    ],
    alpha: 0.55,
  },
  {
    id: "new-year",
    label: "New Year Gold",
    tag: "Tahun Baru",
    swatches: ["#020617", "#fbbf24"],
    overlayType: "solid",
    overlayColor: "#facc15",
    alpha: 0.55,
  },
  {
    id: "valentine",
    label: "Valentine Heart",
    tag: "Valentine",
    swatches: ["#db2777", "#fecaca"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#db2777" },
      { offset: 1, color: "#fecaca" },
    ],
    alpha: 0.55,
  },
  {
    id: "mothers-day",
    label: "Mom’s Day Bouquet",
    tag: "Hari Ibu",
    swatches: ["#fb7185", "#f9a8d4", "#fee2e2"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#fb7185" },
      { offset: 0.5, color: "#f9a8d4" },
      { offset: 1, color: "#fee2e2" },
    ],
    alpha: 0.55,
  },
  {
    id: "fathers-day",
    label: "Dad’s Day Denim",
    tag: "Hari Ayah",
    swatches: ["#1e293b", "#38bdf8"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#0f172a" },
      { offset: 1, color: "#38bdf8" },
    ],
    alpha: 0.5,
  },
  {
    id: "ramadan",
    label: "Ramadan Glow",
    tag: "Ramadan",
    swatches: ["#064e3b", "#22c55e", "#facc15"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#064e3b" },
      { offset: 0.6, color: "#22c55e" },
      { offset: 1, color: "#facc15" },
    ],
    alpha: 0.55,
  },
  {
    id: "lunar-new-year",
    label: "Lunar Red",
    tag: "Imlek",
    swatches: ["#b91c1c", "#f97316", "#facc15"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#b91c1c" },
      { offset: 0.5, color: "#f97316" },
      { offset: 1, color: "#facc15" },
    ],
    alpha: 0.6,
  },
  {
    id: "halloween",
    label: "Halloween Night",
    tag: "Halloween",
    swatches: ["#020617", "#f97316", "#7c3aed"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#020617" },
      { offset: 0.5, color: "#f97316" },
      { offset: 1, color: "#7c3aed" },
    ],
    alpha: 0.6,
  },
  {
    id: "pride",
    label: "Pride Rainbow",
    tag: "Event",
    swatches: ["#ef4444", "#f97316", "#eab308"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#ef4444" },
      { offset: 0.2, color: "#f97316" },
      { offset: 0.4, color: "#eab308" },
      { offset: 0.6, color: "#22c55e" },
      { offset: 0.8, color: "#0ea5e9" },
      { offset: 1, color: "#a855f7" },
    ],
    alpha: 0.55,
  },
  {
    id: "graduation",
    label: "Graduation Glow",
    tag: "Congrats",
    swatches: ["#020617", "#facc15", "#a855f7"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#020617" },
      { offset: 0.6, color: "#facc15" },
      { offset: 1, color: "#a855f7" },
    ],
    alpha: 0.55,
  },
  {
    id: "lofi",
    label: "Lo-Fi Study",
    tag: "Chill",
    swatches: ["#334155", "#fbbf24"],
    overlayType: "solid",
    overlayColor: "#f97316",
    alpha: 0.4,
  },
  {
    id: "mono",
    label: "Monochrome Idol",
    tag: "Aesthetic",
    swatches: ["#020617", "#e5e7eb"],
    overlayType: "solid",
    overlayColor: "#1f2933",
    alpha: 0.45,
  },
  {
    id: "pastel-dream",
    label: "Pastel Dream",
    tag: "Cute",
    swatches: ["#a5b4fc", "#7dd3fc", "#f9a8d4"],
    overlayType: "gradient",
    overlayStops: [
      { offset: 0, color: "#a5b4fc" },
      { offset: 0.5, color: "#7dd3fc" },
      { offset: 1, color: "#f9a8d4" },
    ],
    alpha: 0.55,
  },
];

let currentImage = null;
let currentPreset = PRESETS[0];

// ====== HELPERS ======
function showError(msg) {
  errorText.textContent = msg;
  errorText.style.display = "block";
}

function clearError() {
  errorText.textContent = "";
  errorText.style.display = "none";
}

function createPalettes() {
  PRESETS.forEach((preset, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "palette-btn";
    if (index === 0) btn.classList.add("active");

    const swatches = document.createElement("div");
    swatches.className = "swatches";
    preset.swatches.forEach((color) => {
      const s = document.createElement("span");
      s.className = "swatch";
      s.style.background = color;
      swatches.appendChild(s);
    });

    const textWrap = document.createElement("div");
    textWrap.className = "palette-text";

    const main = document.createElement("div");
    main.className = "palette-text-main";
    main.textContent = preset.label;

    const tag = document.createElement("div");
    tag.className = "palette-tag";
    tag.textContent = preset.tag || "Style";

    textWrap.appendChild(main);
    textWrap.appendChild(tag);

    btn.appendChild(swatches);
    btn.appendChild(textWrap);

    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".palette-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentPreset = preset;
      try {
        localStorage.setItem("ffidLastPresetId", preset.id);
      } catch {}
      render();
    });

    palettesContainer.appendChild(btn);
  });
}

function fitCanvasToImage(img) {
  const maxSide = 900;
  let width = img.naturalWidth;
  let height = img.naturalHeight;

  if (width > height) {
    const ratio = maxSide / width;
    width = maxSide;
    height = Math.round(height * ratio);
  } else {
    const ratio = maxSide / height;
    height = maxSide;
    width = Math.round(width * ratio);
  }

  const side = Math.max(width, height);
  canvas.width = side;
  canvas.height = side;
}

function applyOverlay(preset) {
  if (!preset) return;

  const alpha = preset.alpha != null ? preset.alpha : 0.55;
  ctx.globalAlpha = alpha;

  if (preset.overlayType === "gradient" && preset.overlayStops) {
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    preset.overlayStops.forEach((stop) => {
      grad.addColorStop(stop.offset, stop.color);
    });
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = preset.overlayColor || "#1d4ed8";
  }

  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = 1;
}

function render() {
  if (!currentImage) return;

  fitCanvasToImage(currentImage);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const side = canvas.width;
  const imgRatio = currentImage.naturalWidth / currentImage.naturalHeight;
  let drawW, drawH;

  if (imgRatio > 1) {
    drawH = side;
    drawW = side * imgRatio;
  } else {
    drawW = side;
    drawH = side / imgRatio;
  }

  const offsetX = (side - drawW) / 2;
  const offsetY = (side - drawH) / 2;

  ctx.drawImage(currentImage, offsetX, offsetY, drawW, drawH);
  applyOverlay(currentPreset);
}

function handleFile(file) {
  clearError();
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showError("file harus berupa gambar (JPEG, PNG, WebP).");
    return;
  }
  if (file.size > MAX_SIZE_BYTES) {
    showError("ukuran file MAX 25MB ya.");
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      currentImage = img;
      editorSection.classList.remove("editor-hidden");
      render();
      editorSection.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// ====== UPLOAD EVENTS ======
chooseBtn.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  handleFile(file);
});

["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
});

["dragenter", "dragover"].forEach((eventName) => {
  dropArea.addEventListener(eventName, () => {
    dropArea.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, () => {
    dropArea.classList.remove("dragover");
  });
});

dropArea.addEventListener("drop", (e) => {
  const file = e.dataTransfer.files[0];
  handleFile(file);
});

// ====== DOWNLOAD ======
downloadBtn.addEventListener("click", () => {
  if (!currentImage) return;
  canvas.toBlob(
    (blob) => {
      const a = document.createElement("a");
      const url = URL.createObjectURL(blob);
      a.href = url;
      a.download = "your-photo.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    },
    "image/png",
    0.95
  );
});

// ====== REUPLOAD ======
reuploadBtn.addEventListener("click", () => {
  fileInput.value = "";
  fileInput.click();
});

// ====== COOKIES / LOCAL STORAGE ======
function initCookies() {
  try {
    const accepted = localStorage.getItem("ffidCookiesAccepted");
    if (!accepted) {
      cookieBanner.classList.remove("hidden");
    }
  } catch {
    // kalau localStorage mati yaudah
  }

  cookieAccept.addEventListener("click", () => {
    try {
      localStorage.setItem("ffidCookiesAccepted", "yes");
    } catch {}
    cookieBanner.classList.add("hidden");
  });
}

function restoreLastPreset() {
  try {
    const id = localStorage.getItem("ffidLastPresetId");
    if (!id) return;
    const preset = PRESETS.find((p) => p.id === id);
    if (!preset) return;
    currentPreset = preset;
    const index = PRESETS.indexOf(preset);
    const buttons = document.querySelectorAll(".palette-btn");
    if (buttons[index]) {
      buttons.forEach((b) => b.classList.remove("active"));
      buttons[index].classList.add("active");
    }
  } catch {
    // ignore
  }
}

// ====== INIT ======
createPalettes();
initCookies();
restoreLastPreset();