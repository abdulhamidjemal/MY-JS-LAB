"use strict";

const canvas = document.getElementById("editor-canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });

const upload = document.getElementById("image-upload");
const emptyUpload = document.getElementById("empty-upload-btn");
const emptyState = document.getElementById("empty-state");
const downloadButton = document.getElementById("download-btn");
const resetButton = document.getElementById("reset-btn");
const undoButton = document.getElementById("undo-btn");
const redoButton = document.getElementById("redo-btn");
const imageInfo = document.getElementById("image-info");
const status = document.getElementById("editor-status");
const exportFormat = document.getElementById("export-format");

const controls = {
  brightness: document.getElementById("brightness"),
  contrast: document.getElementById("contrast"),
  saturation: document.getElementById("saturation"),
  grayscale: document.getElementById("grayscale")
};

const outputs = {
  brightness: document.getElementById("brightness-value"),
  contrast: document.getElementById("contrast-value"),
  saturation: document.getElementById("saturation-value"),
  grayscale: document.getElementById("grayscale-value")
};

const defaults = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  grayscale: 0,
  rotation: 0,
  flipX: 1,
  flipY: 1
};

let image = null;
let originalName = "pixelforge-image";
let settings = { ...defaults };
let history = [];
let historyIndex = -1;
const MAX_HISTORY = 30;

function setStatus(message) {
  status.textContent = message;
}

function hasImage() {
  return Boolean(image);
}

function saveHistory() {
  if (!hasImage()) return;

  const snapshot = { ...settings };

  history = history.slice(0, historyIndex + 1);
  history.push(snapshot);

  if (history.length > MAX_HISTORY) {
    history.shift();
  }

  historyIndex = history.length - 1;
  updateHistoryButtons();
}

function updateHistoryButtons() {
  undoButton.disabled = historyIndex <= 0;
  redoButton.disabled = historyIndex >= history.length - 1;
}

function updateControlOutputs() {
  Object.keys(controls).forEach((key) => {
    controls[key].value = settings[key];
    outputs[key].textContent = `${settings[key]}%`;
  });
}

function render() {
  if (!hasImage()) return;

  const angle = ((settings.rotation % 360) + 360) % 360;
  const radians = angle * Math.PI / 180;

  const quarterTurn = angle === 90 || angle === 270;

  const width = quarterTurn ? image.height : image.width;
  const height = quarterTurn ? image.width : image.height;

  canvas.width = width;
  canvas.height = height;

  ctx.clearRect(0, 0, width, height);
  ctx.save();

  ctx.translate(width / 2, height / 2);
  ctx.rotate(radians);
  ctx.scale(settings.flipX, settings.flipY);

  ctx.filter = [
    `brightness(${settings.brightness}%)`,
    `contrast(${settings.contrast}%)`,
    `saturate(${settings.saturation}%)`,
    `grayscale(${settings.grayscale}%)`
  ].join(" ");

  ctx.drawImage(
    image,
    -image.width / 2,
    -image.height / 2,
    image.width,
    image.height
  );

  ctx.restore();
  ctx.filter = "none";

  imageInfo.textContent =
    `${image.width} × ${image.height} px · ${originalName}`;

  downloadButton.disabled = false;
  canvas.hidden = false;
  emptyState.hidden = true;

  setStatus("EDITED");
}

function loadImage(file) {
  if (!file) return;

  const validTypes = ["image/png", "image/jpeg", "image/webp"];

  if (!validTypes.includes(file.type)) {
    alert("Please select a PNG, JPG or WebP image.");
    return;
  }

  const MAX_SIZE = 15 * 1024 * 1024;

  if (file.size > MAX_SIZE) {
    alert("Image must be smaller than 15 MB.");
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  const newImage = new Image();

  newImage.onload = () => {
    if (image) {
      URL.revokeObjectURL(image.src);
    }

    image = newImage;
    originalName = file.name.replace(/\.[^.]+$/, "") || "pixelforge-image";

    settings = { ...defaults };
    history = [];
    historyIndex = -1;

    render();
    saveHistory();
    updateControlOutputs();
    updateHistoryButtons();

    URL.revokeObjectURL(objectUrl);
    setStatus("IMAGE LOADED");
  };

  newImage.onerror = () => {
    URL.revokeObjectURL(objectUrl);
    alert("The selected image could not be opened.");
  };

  newImage.src = objectUrl;
}

function changeSetting(key, value) {
  if (!hasImage()) return;

  settings[key] = value;
  outputs[key].textContent = `${value}%`;

  render();
  setStatus("EDITED");
}

function commitAdjustment() {
  if (!hasImage()) return;

  saveHistory();
}

function transform(key, value) {
  if (!hasImage()) return;

  settings[key] = value;
  render();
  saveHistory();
}

function undo() {
  if (historyIndex <= 0) return;

  historyIndex--;
  settings = { ...history[historyIndex] };

  updateControlOutputs();
  render();
  updateHistoryButtons();
  setStatus("UNDO");
}

function redo() {
  if (historyIndex >= history.length - 1) return;

  historyIndex++;
  settings = { ...history[historyIndex] };

  updateControlOutputs();
  render();
  updateHistoryButtons();
  setStatus("REDO");
}

function resetEditor() {
  if (!hasImage()) return;

  settings = { ...defaults };

  updateControlOutputs();
  render();
  saveHistory();
  setStatus("RESET");
}

function exportImage() {
  if (!hasImage()) return;

  const format = exportFormat.value;
  const quality = format === "image/jpeg" ? 0.92 : undefined;

  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = canvas.width;
  exportCanvas.height = canvas.height;

  const exportContext = exportCanvas.getContext("2d");

  if (format === "image/jpeg") {
    exportContext.fillStyle = "#ffffff";
    exportContext.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
  }

  exportContext.drawImage(canvas, 0, 0);

  exportCanvas.toBlob((blob) => {
    if (!blob) {
      alert("Image export failed. Please try again.");
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const extension = format === "image/png" ? "png" : "jpg";

    link.href = url;
    link.download = `${originalName}-edited.${extension}`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    setStatus("EXPORTED");
  }, format, quality);
}

upload.addEventListener("change", (event) => {
  loadImage(event.target.files[0]);
  event.target.value = "";
});

emptyUpload.addEventListener("click", () => upload.click());

Object.entries(controls).forEach(([key, input]) => {
  input.addEventListener("input", () => {
    changeSetting(key, Number(input.value));
  });

  input.addEventListener("change", commitAdjustment);
});

document.getElementById("rotate-left").addEventListener("click", () => {
  transform("rotation", (settings.rotation - 90 + 360) % 360);
});

document.getElementById("rotate-right").addEventListener("click", () => {
  transform("rotation", (settings.rotation + 90) % 360);
});

document.getElementById("flip-horizontal").addEventListener("click", () => {
  transform("flipX", settings.flipX * -1);
});

document.getElementById("flip-vertical").addEventListener("click", () => {
  transform("flipY", settings.flipY * -1);
});

undoButton.addEventListener("click", undo);
redoButton.addEventListener("click", redo);
resetButton.addEventListener("click", resetEditor);
downloadButton.addEventListener("click", exportImage);

document.addEventListener("keydown", (event) => {
  if (!(event.ctrlKey || event.metaKey)) return;

  const key = event.key.toLowerCase();

  if (key === "z" && !event.shiftKey) {
    event.preventDefault();
    undo();
  } else if (key === "y" || (key === "z" && event.shiftKey)) {
    event.preventDefault();
    redo();
  }
});

updateControlOutputs();
updateHistoryButtons();
setStatus("READY");
