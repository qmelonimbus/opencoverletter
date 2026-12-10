const measurementCanvas = document.createElement("canvas");
const measurementContext = measurementCanvas.getContext("2d");
measurementContext.font = "15px Arial";

function measuredWidth(value, horizontalSpace) {
  return Math.ceil(measurementContext.measureText(value).width + horizontalSpace) + "px";
}

function resizeInput(input) {
  input.style.width = measuredWidth(input.value, input.classList.contains("is-complete") ? 0 : 28);
}

function resizeSelect(select) {
  select.style.width = measuredWidth(
    select.value,
    select.classList.contains("is-complete") ? 0 : 42,
  );
}

function updateCompletion(field, initialValue) {
  const isComplete = field.value.trim() !== "" && field.value !== initialValue;
  field.classList.toggle("is-complete", isComplete);
  field.parentElement.classList.toggle("is-complete", isComplete);
}

document.querySelectorAll(".field-input").forEach(function (input) {
  const initialValue = input.value;
  resizeInput(input);
  input.addEventListener("input", function () {
    updateCompletion(input, initialValue);
    resizeInput(input);
  });
});

document.querySelectorAll(".field-select").forEach(function (select) {
  const initialValue = select.value;
  resizeSelect(select);
  select.addEventListener("change", function () {
    updateCompletion(select, initialValue);
    resizeSelect(select);
  });
});

const printButton = document.querySelector(".print-button");

function prepareFieldsForPrint() {
  document.querySelectorAll(".field").forEach(function (field) {
    if (!field.dataset.screenWidth) {
      field.dataset.screenWidth = field.style.width;
    }
    field.style.width = measuredWidth(field.value, 0);
  });
}

function restoreFieldsAfterPrint() {
  document.querySelectorAll(".field").forEach(function (field) {
    if (field.dataset.screenWidth) {
      field.style.width = field.dataset.screenWidth;
      delete field.dataset.screenWidth;
    }
  });
}

printButton.addEventListener("click", function () {
  window.print();
});

window.addEventListener("beforeprint", prepareFieldsForPrint);
window.addEventListener("afterprint", restoreFieldsAfterPrint);

const signatureField = document.querySelector(".signature-field");
const signatureCanvas = signatureField.querySelector("canvas");
const signatureContext = signatureCanvas.getContext("2d");
const signatureBounds = signatureCanvas.getBoundingClientRect();
const pixelRatio = window.devicePixelRatio || 1;
let drawingSignature = false;
let previousPoint = { x: 0, y: 0 };

signatureCanvas.width = Math.round(signatureBounds.width * pixelRatio);
signatureCanvas.height = Math.round(signatureBounds.height * pixelRatio);
signatureContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
signatureContext.strokeStyle = "#171717";
signatureContext.fillStyle = "#171717";
signatureContext.lineWidth = 2.2;
signatureContext.lineCap = "round";
signatureContext.lineJoin = "round";

function signaturePoint(event) {
  const bounds = signatureCanvas.getBoundingClientRect();
  return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
}

signatureCanvas.addEventListener("pointerdown", function (event) {
  const point = signaturePoint(event);
  signatureCanvas.setPointerCapture(event.pointerId);
  drawingSignature = true;
  previousPoint = point;
  signatureContext.beginPath();
  signatureContext.arc(point.x, point.y, 1.1, 0, Math.PI * 2);
  signatureContext.fill();
  signatureField.classList.add("is-complete");
});

signatureCanvas.addEventListener("pointermove", function (event) {
  if (!drawingSignature) return;

  const point = signaturePoint(event);
  signatureContext.beginPath();
  signatureContext.moveTo(previousPoint.x, previousPoint.y);
  signatureContext.lineTo(point.x, point.y);
  signatureContext.stroke();
  previousPoint = point;
});

function stopDrawingSignature(event) {
  drawingSignature = false;
  if (signatureCanvas.hasPointerCapture(event.pointerId)) {
    signatureCanvas.releasePointerCapture(event.pointerId);
  }
}

signatureCanvas.addEventListener("pointerup", stopDrawingSignature);
signatureCanvas.addEventListener("pointercancel", stopDrawingSignature);

signatureField.querySelector(".signature-clear").addEventListener("click", function () {
  const bounds = signatureCanvas.getBoundingClientRect();
  signatureContext.clearRect(0, 0, bounds.width, bounds.height);
  signatureField.classList.remove("is-complete");
});
