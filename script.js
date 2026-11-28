const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const sizeInput = document.getElementById('size');
const colorInput = document.getElementById('color');

let mode = 'draw';
let isDrawing = false;
const history = [];

function setMode(newMode) {
  mode = newMode;
  document.querySelectorAll('.toolbar button').forEach(button => button.classList.remove('active'));
  document.getElementById(newMode).classList.add('active');
}

function saveState() {
  history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
}

function startDrawing(e) {
  saveState();

  if (mode === 'stamp') {
    drawStamp(e.offsetX, e.offsetY);
    return;
  }

  isDrawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
  draw(e);
}

function draw(e) {
  if (!isDrawing) return;

  ctx.lineWidth = sizeInput.value;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = colorInput.value;
  ctx.globalCompositeOperation = mode === 'erase' ? 'destination-out' : 'source-over';

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
}

function stopDrawing() {
  isDrawing = false;
}

function drawStamp(x, y) {
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'black';
  ctx.font = '30px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★', x, y);
}

function undo() {
  if (history.length > 0) {
    ctx.putImageData(history.pop(), 0, 0);
  }
}

function cleanCanvas() {
  saveState();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseleave', stopDrawing);

document.getElementById('draw').addEventListener('click', () => setMode('draw'));
document.getElementById('erase').addEventListener('click', () => setMode('erase'));
document.getElementById('stamp').addEventListener('click', () => setMode('stamp'));
document.getElementById('undo').addEventListener('click', undo);
document.getElementById('clean').addEventListener('click', cleanCanvas);
