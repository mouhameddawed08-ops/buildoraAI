
const promptInput = document.getElementById("prompt");
const buildBtn = document.getElementById("buildBtn");
const status = document.getElementById("status");
const previewFrame = document.getElementById("previewFrame");
const downloadBtn = document.getElementById("downloadBtn");

let generatedWebsite = "";

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function createWebsite(description) {
  const safeDescription = escapeHTML(description);

  let title = "My New Website";
  let heading = "Welcome to Our Website";
  let subtitle = "Discover something amazing.";
  let button = "Get Started";
  let color = "#6555df";
  let section = "Our Services";

  const request = description.toLowerCase();

  if (request.includes("store") || request.includes("shop") || request.includes("ecommerce")) {
    title = "NovaTech Store";
    heading = "Discover Our Products";
    subtitle = "Explore our latest products and special offers.";
    button = "Shop Now";
    color = "#3478f6";
    section = "Featured Products";
  } 
  else if (request.includes("business") || request.includes("company")) {
    title = "Business Website";
    heading = "Grow Your Business";
    subtitle = "Professional solutions to help your business succeed.";
    button = "Contact Us";
    color = "#167b70";
    section = "What We Do";
  } 
  else if (request.includes("portfolio") || request.includes("personal")) {
    title = "My Portfolio";
    heading = "Hello, I'm a Creative Professional";
    subtitle = "Discover my work, skills and experience.";
    button = "View My Work";
    color = "#a855f7";
    section = "My Projects";
  } 
  else if (request.includes("blog") || request.includes("news")) {
    title = "My Blog";
    heading = "Ideas Worth Sharing";
    subtitle = "Read our latest articles and stories.";
    button = "Read Articles";
    color = "#e07836";
    section = "Latest Articles";
  }

  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Arial, sans-serif;
        color: #20243a;
        background: #f6f7fc;
      }
      nav {
        background: #15182b;
        color: white;
        padding: 22px 8%;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      nav strong { font-size: 22px; }
      nav span { color: #c8c8dc; font-size: 14px; }
      .hero {
        text-align: center;
        padding: 85px 20px;
        background: white;
      }
      h1 {
        font-size: clamp(32px, 6vw, 55px);
        margin: 0 0 18px;
        color: ${color};
      }
      .hero p {
        color: #687087;
        line-height: 1.7;
      }
      button {
        background: ${color};
        color: white;
        border: 0;
        padding: 15px 28px;
        border-radius: 8px;
        margin-top: 20px;
        cursor: pointer;
      }
      .content {
        max-width: 950px;
        margin: 45px auto;
        padding: 20px;
        text-align: center;
      }
      .cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
        gap: 18px;
        margin-top: 25px;
      }
      .card {
        background: white;
        border: 1px solid #e7e9f1;
        padding: 30px 20px;
        border-radius: 12px;
      }
      footer {
        background: #15182b;
        color: white;
        padding: 25px;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <nav>
      <strong>${title}</strong>
      <span>Home　 About　 Services　 Contact</span>
    </nav>

    <section class="hero">
      <h1>${heading}</h1>
      <p>${subtitle}</p>
      <p>Project idea: ${safeDescription}</p>
      <button>${button}</button>
    </section>

    <section class="content">
      <h2>${section}</h2>
      <div class="cards">
        <div class="card"><h3>Quality</h3><p>Designed with care and attention.</p></div>
        <div class="card"><h3>Innovation</h3><p>Modern ideas and creative solutions.</p></div>
        <div class="card"><h3>Experience</h3><p>A simple and enjoyable experience.</p></div>
      </div>
    </section>

    <footer>© 2026 ${title}. All rights reserved.</footer>
  </body>
  </html>`;
}

buildBtn.addEventListener("click", function () {
  const description = promptInput.value.trim();

  if (!description) {
    status.textContent = "Please describe your website first.";
    return;
  }

  status.textContent = "✦ Creating your website...";

  generatedWebsite = createWebsite(description);
  previewFrame.srcdoc = generatedWebsite;
  downloadBtn.disabled = false;

  status.textContent = "✓ Your website is ready!";
});

downloadBtn.addEventListener("click", function () {
  if (!generatedWebsite) return;

  const blob = new Blob([generatedWebsite], {
    type: "text/html;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "my-website.html";
  link.click();

  URL.revokeObjectURL(url);
});
