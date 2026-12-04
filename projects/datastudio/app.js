"use strict";

const elements = {
  upload: document.getElementById("csv-upload"),
  uploadPanel: document.getElementById("upload-panel"),
  workspace: document.getElementById("workspace"),
  datasetName: document.getElementById("dataset-name"),
  datasetInfo: document.getElementById("dataset-info"),
  rowCount: document.getElementById("row-count"),
  columnCount: document.getElementById("column-count"),
  numericCount: document.getElementById("numeric-count"),
  missingCount: document.getElementById("missing-count"),
  overview: document.getElementById("column-overview"),
  search: document.getElementById("search-input"),
  filter: document.getElementById("column-filter"),
  resultCount: document.getElementById("result-count"),
  dataHead: document.getElementById("data-head"),
  dataBody: document.getElementById("data-body"),
  previous: document.getElementById("previous-page"),
  next: document.getElementById("next-page"),
  pageInfo: document.getElementById("page-info"),
  export: document.getElementById("export-btn"),
  newFile: document.getElementById("new-file-btn"),
  chartColumn: document.getElementById("chart-column"),
  chart: document.getElementById("chart-canvas"),
  chartEmpty: document.getElementById("chart-empty"),
  status: document.getElementById("app-status")
};

let headers = [];
let rows = [];
let filteredRows = [];
let page = 1;

const PAGE_SIZE = 12;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function setStatus(message) {
  elements.status.textContent = message;
}

function parseCSV(text) {
  const records = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (quoted) {
      if (char === '"' && next === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"' && field.length === 0) {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && next === "\n") i++;

      row.push(field);
      field = "";

      if (row.some((value) => value.trim() !== "")) {
        records.push(row);
      }

      row = [];
    } else {
      field += char;
    }
  }

  if (quoted) {
    throw new Error("CSV contains an unclosed quoted field.");
  }

  row.push(field);

  if (row.some((value) => value.trim() !== "")) {
    records.push(row);
  }

  if (records.length < 2) {
    throw new Error("CSV must contain a header and at least one data row.");
  }

  const width = records[0].length;

  if (width === 0) {
    throw new Error("CSV has no columns.");
  }

  if (records.some((record) => record.length !== width)) {
    throw new Error("CSV rows have inconsistent column counts.");
  }

  return {
    headers: records[0].map((value, index) =>
      (index === 0 ? value.replace(/^\uFEFF/, "") : value).trim()
    ),
    rows: records.slice(1)
  };
}

function isNumericColumn(index) {
  const values = rows
    .map((row) => row[index].trim())
    .filter(Boolean);

  return values.length > 0 &&
    values.every((value) => Number.isFinite(Number(value)));
}

function analyzeDataset() {
  const numericColumns = headers
    .map((header, index) => isNumericColumn(index) ? index : -1)
    .filter((index) => index !== -1);

  const missing = rows.reduce((total, row) =>
    total + row.filter((value) => value.trim() === "").length, 0);

  elements.rowCount.textContent = rows.length.toLocaleString();
  elements.columnCount.textContent = headers.length;
  elements.numericCount.textContent = numericColumns.length;
  elements.missingCount.textContent = missing.toLocaleString();

  elements.overview.replaceChildren();

  headers.forEach((header, index) => {
    const values = rows.map((row) => row[index].trim());
    const filled = values.filter(Boolean).length;
    const numeric = numericColumns.includes(index);

    let summary = "Categorical data";

    if (numeric) {
      const numbers = values.filter(Boolean).map(Number);
      const sum = numbers.reduce((total, value) => total + value, 0);
      const average = sum / numbers.length;
      const minimum = Math.min(...numbers);
      const maximum = Math.max(...numbers);

      summary = `Min: ${minimum} · Max: ${maximum} · Avg: ${average.toFixed(2)}`;
    }

    const tr = document.createElement("tr");

    [header, numeric ? "Numeric" : "Text", `${filled}/${rows.length}`, summary]
      .forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });

    elements.overview.appendChild(tr);
  });

  elements.chartColumn.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select numeric column";
  elements.chartColumn.appendChild(placeholder);

  numericColumns.forEach((index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = headers[index];
    elements.chartColumn.appendChild(option);
  });
}

function loadDataset(file, text) {
  const parsed = parseCSV(text);

  headers = parsed.headers;
  rows = parsed.rows;
  page = 1;

  elements.datasetName.textContent = file.name;
  elements.datasetInfo.textContent =
    `${rows.length.toLocaleString()} records · ${headers.length} columns`;

  elements.uploadPanel.hidden = true;
  elements.workspace.hidden = false;

  elements.filter.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "";
  allOption.textContent = "All columns";
  elements.filter.appendChild(allOption);

  headers.forEach((header, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = header;
    elements.filter.appendChild(option);
  });

  analyzeDataset();
  renderTable();
  setStatus("DATASET LOADED");
  drawDistributionChart();
}

function getFilteredRows() {
  const query = elements.search.value.trim().toLowerCase();
  const selectedColumn = elements.filter.value;

  return rows.filter((row) => {
    const matchesSearch = query === "" || row.some((value) =>
      value.toLowerCase().includes(query)
    );

    const matchesColumn = selectedColumn === "" ||
      row[Number(selectedColumn)].toLowerCase().includes(query);

    return matchesSearch && matchesColumn;
  });
}

function renderTable() {
  filteredRows = getFilteredRows();

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  page = Math.min(page, totalPages);

  const start = (page - 1) * PAGE_SIZE;
  const visibleRows = filteredRows.slice(start, start + PAGE_SIZE);

  elements.dataHead.replaceChildren();

  const headerRow = document.createElement("tr");

  headers.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = header;
    headerRow.appendChild(th);
  });

  elements.dataHead.appendChild(headerRow);
  elements.dataBody.replaceChildren();

  visibleRows.forEach((row) => {
    const tr = document.createElement("tr");

    row.forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value || "—";
      tr.appendChild(td);
    });

    elements.dataBody.appendChild(tr);
  });

  elements.resultCount.textContent =
    `${filteredRows.length.toLocaleString()} records`;

  elements.pageInfo.textContent = `Page ${page} of ${totalPages}`;
  elements.previous.disabled = page <= 1;
  elements.next.disabled = page >= totalPages;
}

elements.search.addEventListener("input", () => {
  page = 1;
  renderTable();
});

elements.filter.addEventListener("change", () => {
  page = 1;
  renderTable();
});

elements.previous.addEventListener("click", () => {
  if (page > 1) {
    page--;
    renderTable();
  }
});

elements.next.addEventListener("click", () => {
  const totalPages = Math.ceil(filteredRows.length / PAGE_SIZE);

  if (page < totalPages) {
    page++;
    renderTable();
  }
});

function exportCSV() {
  if (!headers.length) {
    setStatus("NO DATASET TO EXPORT");
    return;
  }

  const escapeCSV = (value) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const output = [
    headers,
    ...filteredRows
  ].map(row => row.map(escapeCSV).join(",")).join("\r\n");

  const blob = new Blob(["\uFEFF", output], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "datastudio-export.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
  setStatus("CSV EXPORT COMPLETE");
}

elements.export.addEventListener("click", exportCSV);

function drawDistributionChart() {
  const index = Number(elements.chartColumn.value);

  if (elements.chartColumn.value === "" || !headers.length) {
    elements.chartEmpty.hidden = false;
    elements.chartEmpty.textContent = "Select a numeric column to generate a chart.";
    elements.chart.style.display = "none";
    return;
  }

  const values = rows
    .map(row => Number(row[index]))
    .filter(value => Number.isFinite(value) && rowHasValue(value));

  function rowHasValue(value) {
    return Number.isFinite(value);
  }

  if (!values.length) {
    elements.chartEmpty.hidden = false;
    elements.chartEmpty.textContent = "No numeric values available.";
    elements.chart.style.display = "none";
    return;
  }

  const min = values.reduce((a, b) => Math.min(a, b), Infinity);
  const max = values.reduce((a, b) => Math.max(a, b), -Infinity);
  const binCount = 12;
  const range = max - min || 1;
  const bins = Array(binCount).fill(0);

  values.forEach(value => {
    const bin = Math.min(
      binCount - 1,
      Math.floor(((value - min) / range) * binCount)
    );
    bins[bin]++;
  });

  const canvas = elements.chart;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, rect.width);
  const height = 260;
  const ratio = window.devicePixelRatio || 1;

  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = "100%";
  canvas.style.display = "block";

  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const padding = { top: 20, right: 15, bottom: 42, left: 38 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const maxCount = Math.max(...bins, 1);
  const slotWidth = chartWidth / binCount;
  const barWidth = slotWidth * 0.72;

  ctx.font = "11px sans-serif";
  ctx.textAlign = "right";
  ctx.fillStyle = "#94a3b8";
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {
    const y = padding.top + chartHeight - (i / 4) * chartHeight;
    const value = Math.round((i / 4) * maxCount);

    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();

    ctx.fillText(String(value), padding.left - 8, y + 4);
  }

  bins.forEach((count, i) => {
    const barHeight = (count / maxCount) * chartHeight;
    const x = padding.left + i * slotWidth + (slotWidth - barWidth) / 2;
    const y = padding.top + chartHeight - barHeight;

    ctx.fillStyle = "#22d3ee";
    ctx.fillRect(x, y, barWidth, barHeight);
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(min.toFixed(2), padding.left, height - 12);
  ctx.fillText(max.toFixed(2), width - padding.right, height - 12);

  elements.chartEmpty.hidden = true;
}

elements.chartColumn.addEventListener("change", drawDistributionChart);
