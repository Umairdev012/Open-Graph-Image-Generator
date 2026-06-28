// =========================
// Open Graph Image Generator
// =========================

const titleInput = document.getElementById("title");
const subtitleInput = document.getElementById("subtitle");

const preview = document.getElementById("preview");
const pTitle = document.getElementById("pTitle");
const pSubtitle = document.getElementById("pSubtitle");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

// =========================
// Live Preview Update
// =========================

function updatePreview() {
    pTitle.textContent = titleInput.value || "Your Title Here";
    pSubtitle.textContent = subtitleInput.value || "Your subtitle here";
}

titleInput.addEventListener("input", updatePreview);
subtitleInput.addEventListener("input", updatePreview);

// =========================
// Generate Image (Canvas)
// =========================

generateBtn.addEventListener("click", () => {

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = 1200;
    canvas.height = 630;

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#4f46e5");
    gradient.addColorStop(0.5, "#06b6d4");
    gradient.addColorStop(1, "#22c55e");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Title
    ctx.fillStyle = "#fff";
    ctx.font = "bold 70px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(pTitle.textContent, canvas.width / 2, 280);

    // Subtitle
    ctx.font = "30px Poppins, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(pSubtitle.textContent, canvas.width / 2, 360);

    // Preview replace
    const dataURL = canvas.toDataURL("image/png");

    preview.style.backgroundImage = `url(${dataURL})`;
    preview.style.backgroundSize = "cover";
    preview.style.backgroundPosition = "center";

    preview.innerHTML = "";
});

// =========================
// Download Image
// =========================

downloadBtn.addEventListener("click", () => {

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = 1200;
    canvas.height = 630;

    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#4f46e5");
    gradient.addColorStop(0.5, "#06b6d4");
    gradient.addColorStop(1, "#22c55e");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#fff";
    ctx.font = "bold 70px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(pTitle.textContent, canvas.width / 2, 280);

    ctx.font = "30px Poppins, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(pSubtitle.textContent, canvas.width / 2, 360);

    const link = document.createElement("a");
    link.download = "og-image.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});

// Init
updatePreview();