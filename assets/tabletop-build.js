import { boardError, defaultTarget, fromInches, planTabletop, sampleBoards, targetKeys, toInches } from "./tabletop-build-core.js";

const targetForm = document.querySelector("[data-tabletop-target]");
const boardForm = document.querySelector("[data-tabletop-board]");
const boardList = document.querySelector("[data-tabletop-boards]");
const status = document.querySelector("[data-tabletop-status]");
const message = document.querySelector("[data-tabletop-message]");
const diagram = document.querySelector("[data-tabletop-diagram]");
const print = document.querySelector("[data-tabletop-print]");
const submit = boardForm.querySelector("[data-tabletop-submit]");
const cancel = boardForm.querySelector("[data-tabletop-cancel]");
const addLabel = submit.textContent.trim();
const unitField = field(targetForm, "unit");

const formatter = new Intl.NumberFormat("en-US", { maximumSignificantDigits: 10, useGrouping: false });
const boardDimensions = ["width", "length"];
const svgNamespace = "http://www.w3.org/2000/svg";
const bandColors = ["#d9ae80", "#ebc99e", "#c99365", "#e2ba8e", "#d4a478"];

let unit = unitField.value;
let target = { ...defaultTarget };
let boards = [];
let nextId = 0;
let editingId = null;
let draftDimensions = {};

function field(form, name) {
  return form.elements.namedItem(name);
}

function readNumber(input) {
  return Number.isFinite(input.valueAsNumber) ? toInches(input.valueAsNumber, unit) : null;
}

function setNumber(input, value) {
  const converted = fromInches(value, unit);
  input.value = Number.isFinite(value) && Number.isFinite(converted) ? String(Number(converted.toPrecision(15))) : "";
}

function displayNumber(value) {
  const converted = fromInches(value, unit);
  if (converted !== 0 && (Math.abs(converted) < 0.0001 || Math.abs(converted) >= 1e9)) {
    return converted.toExponential(6);
  }
  return formatter.format(converted);
}

function size(value) {
  return `${displayNumber(value)} ${unit}`;
}

function pair({ width, length }) {
  return `${displayNumber(width)} × ${displayNumber(length)} ${unit}`;
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function svgElement(tag, attributes, content) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (content) node.textContent = content;
  return node;
}

function formatDifference(label, margin, trimRoom, allowance) {
  const reserve = margin < 0
    ? `is ${size(-margin)} short of the blank target`
    : margin > 0 ? `is ${size(margin)} beyond the blank target` : "matches the blank target";
  const actual = trimRoom < 0
    ? `${size(-trimRoom)} short of the finished size`
    : `${size(trimRoom)} available for trimming (${size(allowance)} planned)`;
  return `${label} ${reserve}. ${actual.charAt(0).toUpperCase()}${actual.slice(1)}.`;
}

function renderResults() {
  const plan = planTabletop(target, boards);
  status.replaceChildren();
  print.disabled = !plan.stock;
  if (plan.error) {
    const error = element("p", plan.error, "tabletop-verdict");
    error.dataset.state = "review";
    status.append(error);
    return;
  }

  const summary = element("dl", null, "tabletop-summary");
  for (const [label, value] of [
    ["Finished width × length", pair(target)],
    ["Blank target width × length", pair(plan.blank)],
    ["Available width × length", plan.stock ? pair(plan.stock) : "Add a board"],
  ]) {
    const definition = element("div");
    definition.append(element("dt", label), element("dd", value));
    summary.append(definition);
  }
  status.append(summary);
  if (!plan.stock) return;

  const fits = plan.margin.width >= 0 && plan.margin.length >= 0;
  const verdict = element("p", fits ? "The entered boards meet both blank targets." : "The entered boards fall short of a blank target.", "tabletop-verdict");
  verdict.dataset.state = fits ? "pass" : "review";
  const notes = element("ul", null, "tabletop-dimension-notes");
  const shortest = plan.shortest.map(({ label }) => label).join(", ");
  const lengthLimit = plan.shortest.length === 1
    ? `${shortest} limits the shared usable length to ${size(plan.stock.length)}.`
    : `${shortest} each limit the shared usable length to ${size(plan.stock.length)}.`;
  notes.append(
    element("li", formatDifference("Width", plan.margin.width, plan.roomToTrim.width, target.widthAllowance)),
    element("li", formatDifference("Length", plan.margin.length, plan.roomToTrim.length, target.lengthAllowance)),
    element("li", lengthLimit),
  );
  status.append(verdict, notes);
}

function renderDiagram() {
  diagram.replaceChildren();
  if (!boards.length) return;

  const svg = svgElement("svg", {
    class: "tabletop-sequence", viewBox: "0 0 1000 124", role: "img", "aria-labelledby": "tabletop-sequence-title",
  });
  svg.append(svgElement("title", { id: "tabletop-sequence-title" }, "Board sequence across the tabletop width. Each numbered band represents the relative width of the matching board in the list."));
  const widest = boards.reduce((max, { width }) => Math.max(max, width), 0);
  const total = boards.reduce((sum, { width }) => sum + width / widest, 0);
  let position = 0;
  for (const [index, board] of boards.entries()) {
    const bandWidth = (board.width / widest) / total * 1000;
    svg.append(svgElement("rect", {
      class: "tabletop-sequence-band", x: position, y: 0, width: bandWidth, height: 124,
      fill: bandColors[index % bandColors.length], stroke: "#593824", "stroke-width": 2,
    }));
    if (bandWidth >= 60) {
      svg.append(svgElement("text", {
        class: "tabletop-sequence-label", x: position + bandWidth / 2, y: 62,
        "text-anchor": "middle", "dominant-baseline": "central", fill: "#2b211b", "font-size": 36,
      }, String(index + 1)));
    }
    position += bandWidth;
  }
  diagram.append(svg);
}

function boardButton(board, index, action, label, disabled = false) {
  const button = element("button", label);
  button.type = "button";
  button.dataset.boardId = board.id;
  button.dataset.action = action;
  button.disabled = disabled;
  button.setAttribute("aria-label", `${label} ${board.label}, row ${index + 1}`);
  return button;
}

function renderBoards() {
  if (!boards.length) {
    boardList.replaceChildren(element("p", "Add boards in the order they will sit across the panel."));
    return;
  }

  const list = element("ol", null, "tabletop-board-list");
  for (const [index, board] of boards.entries()) {
    const row = element("li", null, "tabletop-board-row");
    const info = element("div", null, "tabletop-board-info");
    info.append(element("strong", board.label), element("span", pair(board)));
    const actions = element("div", null, "tabletop-board-actions");
    actions.append(
      boardButton(board, index, "earlier", "Earlier", index === 0),
      boardButton(board, index, "later", "Later", index === boards.length - 1),
      boardButton(board, index, "edit", "Edit"),
      boardButton(board, index, "remove", "Remove"),
    );
    row.append(info, actions);
    list.append(row);
  }
  boardList.replaceChildren(list);
}

function render() {
  renderResults();
  renderBoards();
  renderDiagram();
}

function setBoardForm(board) {
  editingId = board?.id ?? null;
  field(boardForm, "label").value = board?.label ?? "";
  draftDimensions = {};
  for (const key of boardDimensions) {
    draftDimensions[key] = board?.[key] ?? null;
    setNumber(field(boardForm, key), draftDimensions[key]);
  }
  submit.textContent = board ? "Save board" : addLabel;
  cancel.hidden = !board;
}

function updateUnitFields() {
  for (const key of targetKeys) setNumber(field(targetForm, key), target[key]);
  for (const key of boardDimensions) setNumber(field(boardForm, key), draftDimensions[key]);
  for (const unitLabel of document.querySelectorAll("[data-tabletop-unit]")) unitLabel.textContent = unit;
}

function boardDraft() {
  return { label: field(boardForm, "label").value.trim(), ...draftDimensions };
}

function hasBoardDraft() {
  const previous = boards.find(({ id }) => id === editingId);
  const draft = boardDraft();
  return draft.label !== (previous?.label ?? "") || boardDimensions.some((key) => (
    draft[key] !== (previous?.[key] ?? null) || field(boardForm, key).validity.badInput
  ));
}

function focusAction(id, action) {
  const button = boardList.querySelector(`[data-board-id="${id}"][data-action="${action}"]:not(:disabled)`);
  const edit = boardList.querySelector(`[data-board-id="${id}"][data-action="edit"]`);
  (button ?? edit ?? field(boardForm, "label")).focus();
}

function replacePlan(example) {
  const changed = boards.length || hasBoardDraft() || targetKeys.some((key) => target[key] !== defaultTarget[key]);
  if (changed && !window.confirm(example ? "Replace this schedule with the example?" : "Reset this schedule and remove its boards?")) return;
  boards = example ? sampleBoards().map((board) => ({ ...board, id: ++nextId })) : [];
  target = { ...defaultTarget };
  setBoardForm();
  updateUnitFields();
  render();
  message.textContent = example ? "Example loaded with five boards." : "Schedule reset to the starting dimensions.";
}

targetForm.addEventListener("submit", (event) => event.preventDefault());
targetForm.addEventListener("input", (event) => {
  if (!targetKeys.includes(event.target.name)) return;
  target[event.target.name] = readNumber(event.target);
  message.textContent = "";
  renderResults();
});

unitField.addEventListener("change", () => {
  unit = unitField.value;
  updateUnitFields();
  render();
  message.textContent = unit === "cm" ? "Dimensions displayed in centimeters." : "Dimensions displayed in inches.";
});

boardForm.addEventListener("input", (event) => {
  if (boardDimensions.includes(event.target.name)) draftDimensions[event.target.name] = readNumber(event.target);
  message.textContent = "";
});

boardForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const draft = boardDraft();
  const error = boardError(draft);
  if (error) {
    message.textContent = error;
    return;
  }
  const edited = editingId;
  if (edited === null) boards.push({ ...draft, id: ++nextId });
  else boards[boards.findIndex(({ id }) => id === edited)] = { ...draft, id: edited };

  setBoardForm();
  render();
  message.textContent = `${draft.label} ${edited === null ? "added" : "updated"}.`;
  if (edited === null) field(boardForm, "label").focus();
  else focusAction(edited, "edit");
});

cancel.addEventListener("click", () => {
  const id = editingId;
  setBoardForm();
  message.textContent = "Board edit canceled.";
  focusAction(id, "edit");
});

boardList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const id = Number(button.dataset.boardId);
  const index = boards.findIndex((board) => board.id === id);
  const board = boards[index];
  const action = button.dataset.action;

  if (action === "edit") {
    if (editingId !== id) {
      if (hasBoardDraft() && !window.confirm("Discard the changes in the board form?")) return;
      setBoardForm(board);
      message.textContent = `Editing ${board.label}.`;
    }
    field(boardForm, "label").focus();
    return;
  }

  if (action === "remove") {
    if (editingId === id) {
      if (hasBoardDraft() && !window.confirm("Remove this board and discard its unsaved changes?")) return;
      setBoardForm();
    }
    boards.splice(index, 1);
    render();
    message.textContent = `${board.label} removed.`;
    focusAction((boards[index] ?? boards[index - 1])?.id, "remove");
    return;
  }

  const nextIndex = index + (action === "earlier" ? -1 : 1);
  [boards[index], boards[nextIndex]] = [boards[nextIndex], board];
  render();
  message.textContent = `${board.label} moved to row ${nextIndex + 1}.`;
  focusAction(id, action);
});

document.querySelector("[data-tabletop-sample]").addEventListener("click", () => replacePlan(true));
document.querySelector("[data-tabletop-reset]").addEventListener("click", () => replacePlan(false));
print.addEventListener("click", () => {
  if (hasBoardDraft() && !window.confirm("Print the listed boards without the changes in the board form?")) return;
  window.print();
});

setBoardForm();
updateUnitFields();
render();
