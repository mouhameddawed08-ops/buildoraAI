
const promptInput = document.getElementById("prompt");
const buildBtn = document.getElementById("buildBtn");
const status = document.getElementById("status");
const previewFrame = document.getElementById("previewFrame");
const downloadBtn = document.getElementById("downloadBtn");
let generatedWebsite = "";
buildBtn.addEventListener("click", function () {
  const description = promptInput.value.trim();

  if (!description) {
    status.textContent = "Please describe your website first.";
    return;
  }

  status.textContent = "✦ Creating your preview...";

  const website = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>My Website</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          background: #f4f6ff;
          color: #171b35;
          text-align: center;
        }
        nav {
          padding: 20px;
          background: #171b35;
          color: white;
        }
        .hero {
          padding: 80px 20px;
        }
        h1 {
          font-size: 38px;
          color: #6555df;
        }
        p {
          line-height: 1.7;
          color: #606780;
        }
        button {
          padding: 14px 25px;
          background: #6555df;
          color: white;
          border: none;
          border-radius: 8px;
        }
      </style>
    </head>
    <body>
      <nav>My New Website</nav>
      <div class="hero">
        <h1>Welcome to My Website</h1>
        <p>Your idea is becoming a website.</p>
        <p>${description.replace(/[&<>"']/g, "")}</p>
        <button>Get Started</button>
      </div>
    </body>
    </html>
  `;
generatedWebsite = website;
previewFrame.srcdoc = generatedWebsite;

downloadBtn.disabled = false;
status.textContent = "✓ Preview generated successfully!";
});
downloadBtn.addEventListener("click", function () {
  if (!generatedWebsite) return;

  const blob = new Blob([generatedWebsite], {
    type: "text/html"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "my-website.html";
  link.click();

  URL.revokeObjectURL(url);
});