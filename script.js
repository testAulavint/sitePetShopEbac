document.addEventListener("DOMContentLoaded", () => {
  const imageLoader = document.getElementById("imageLoader");
  const canvas = document.getElementById("imageCanvas");
  const ctx = canvas.getContext("2d");
  const zoomInButton = document.getElementById("zoomIn");
  const zoomOutButton = document.getElementById("zoomOut");
  const colorPicker = document.getElementById("colorPicker");
  let img = new Image();
  let scale = 1;

  imageLoader.addEventListener("change", (e) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      img = new Image();
      img.onload = () => {
        scale = 1; // Resetar o zoom ao carregar nova imagem
        drawImage();
      };
      img.src = event.target.result;
    };
    if (e.target.files && e.target.files[0]) {
      reader.readAsDataURL(e.target.files[0]);
    }
  });

  zoomInButton.addEventListener("click", () => {
    scale *= 1.2;
    drawImage();
  });

  zoomOutButton.addEventListener("click", () => {
    scale /= 1.2;
    drawImage();
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    // Ajusta as coordenadas do clique para a escala do canvas
    const x = Math.floor((e.clientX - rect.left) * (canvas.width / rect.width));
    const y = Math.floor((e.clientY - rect.top) * (canvas.height / rect.height));
    const pixel = ctx.getImageData(x, y, 1, 1);
    const data = pixel.data;
    const color = hexToRgb(colorPicker.value);
    data[0] = color.r;
    data[1] = color.g;
    data[2] = color.b;
    ctx.putImageData(pixel, x, y);
  });

  function drawImage() {
    if (!img.width || !img.height) return;
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }

  function hexToRgb(hex) {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return { r, g, b };
  }
});
