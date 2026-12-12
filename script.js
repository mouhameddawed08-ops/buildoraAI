
const promptInput = document.getElementById("prompt");
const buildBtn = document.getElementById("buildBtn");
const status = document.getElementById("status");
const previewFrame = document.getElementById("previewFrame");
const downloadBtn = document.getElementById("downloadBtn");

let generatedWebsite = "";

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function detectWebsite(description) {
  const text = description.toLowerCase();

  if (/store|shop|ecommerce|e-commerce|clothing|electronics/.test(text)) {
    return "store";
  }

  if (/portfolio|personal|designer|developer|photographer/.test(text)) {
    return "portfolio";
  }

  if (/restaurant|cafe|coffee|food|pizza/.test(text)) {
    return "restaurant";
  }

  if (/agency|business|company|corporate|services/.test(text)) {
    return "business";
  }

  if (/blog|news|article|magazine/.test(text)) {
    return "blog";
  }

  return "landing";
}

const templates = {
  store: {
    name: "NOVA STORE",
    headline: "Everything You Need, In One Place.",
    subtitle: "Discover our latest collection and explore products made for you.",
    color: "#2878f0",
    background: "#0d1424",
    cards: ["Featured Products", "New Arrivals", "Special Offers"],
    button: "Explore Collection",
    layout: "store"
  },

  portfolio: {
    name: "MY PORTFOLIO",
    headline: "Ideas Become Experiences.",
    subtitle: "A creative space showcasing projects, skills and achievements.",
    color: "#b18aff",
    background: "#171321",
    cards: ["My Projects", "My Skills", "About Me"],
    button: "View My Work",
    layout: "portfolio"
  },

  restaurant: {
    name: "THE TASTE",
    headline: "A Taste Worth Remembering.",
    subtitle: "Fresh ingredients, memorable flavors and a welcoming atmosphere.",
    color: "#e49b48",
    background: "#21170f",
    cards: ["Our Menu", "Our Story", "Reservations"],
    button: "Explore Menu",
    layout: "restaurant"
  },

  business: {
    name: "NEXUS AGENCY",
    headline: "Build Your Next Big Idea.",
    subtitle: "We help businesses grow with thoughtful and modern solutions.",
    color: "#31c6a0",
    background: "#101d22",
    cards: ["Our Services", "Our Team", "Contact Us"],
    button: "Work With Us",
    layout: "business"
  },

  blog: {
    name: "THE DAILY",
    headline: "Stories That Matter.",
    subtitle: "Fresh perspectives, useful ideas and stories worth reading.",
    color: "#ed8d58",
    background: "#211814",
    cards: ["Latest Stories", "Popular Articles", "Our Writers"],
    button: "Read Articles",
    layout: "blog"
  },

  landing: {
    name: "YOUR BRAND",
    headline: "Make Your Ideas Reality.",
    subtitle: "A modern digital experience designed around your vision.",
    color: "#8b78ff",
    background: "#111426",
    cards: ["Discover", "Features", "Get Started"],
    button: "Get Started",
    layout: "landing"
  }
};

function createWebsite(description) {
  const type = detectWebsite(description);
  const data = templates[type];
  const safeDescription = escapeHTML(description);

  let cardsHTML = data.cards.map((item, index) => `
    <article class="card">
      <div class="number">0${index + 1}</div>
      <h2>${item}</h2>
      <p>Discover more about ${item.toLowerCase()} and what makes us different.</p>
      <a href="#contact">Learn More ↗</a>
    </article>
  `).join("");

  let extraContent = "";

  if (type === "store") {
    extraContent = `
      <div class="product-grid">
        <div class="product">⌚<h3>Smart Watches</h3><p>Modern technology</p></div>
        <div class="product">🎧<h3>Audio Products</h3><p>Premium sound</p></div>
        <div class="product">💻<h3>Accessories</h3><p>Upgrade your setup</p></div>
      </div>`;
  }

  if (type === "portfolio") {
    extraContent = `
      <div class="portfolio-grid">
        <div class="work">Creative Design</div>
        <div class="work">Digital Projects</div>
        <div class="work">My Experience</div>
      </div>`;
  }

  if (type === "restaurant") {
    extraContent = `
      <div class="menu-grid">
        <div class="menu-item">🍕<h3>Signature Pizza</h3></div>
        <div class="menu-item">🍝<h3>Fresh Pasta</h3></div>
        <div class="menu-item">☕<h3>Special Coffee</h3></div>
      </div>`;
  }

  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${data.name}</title>
<style>
* { box-sizing:border-box; }
html { scroll-behavior:smooth; }
body {
  margin:0;
  font-family:Arial,sans-serif;
  background:${data.background};
  color:white;
}
nav {
  padding:25px 8%;
  display:flex;
  justify-content:space-between;
  align-items:center;
  border-bottom:1px solid #ffffff18;
}
.logo { font-size:21px;font-weight:800;letter-spacing:2px; }
nav a { color:#c8c8d5;text-decoration:none;margin-left:22px;font-size:13px; }
.hero {
  min-height:480px;
  padding:100px 8%;
  display:flex;
  flex-direction:column;
  justify-content:center;
  background:radial-gradient(ellipse at 80% 20%,${data.color}40,transparent 55%);
}
.tag {
  color:${data.color};
  letter-spacing:3px;
  font-size:11px;
  font-weight:bold;
}
h1 {
  max-width:850px;
  font-size:clamp(42px,7vw,78px);
  line-height:1.05;
  margin:25px 0;
}
.hero p { max-width:540px;color:#b5b9cb;line-height:1.8; }
.cta {
  display:inline-block;
  width:fit-content;
  margin-top:25px;
  background:${data.color};
  color:#101321;
  padding:16px 25px;
  border-radius:6px;
  text-decoration:none;
  font-weight:bold;
}
section.content { padding:75px 8%; }
.section-title { font-size:32px;margin-bottom:35px; }
.cards,.product-grid,.portfolio-grid,.menu-grid {
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
  gap:20px;
}
.card,.product,.work,.menu-item {
  background:#ffffff0c;
  border:1px solid #ffffff20;
  border-radius:12px;
  padding:30px;
  min-height:180px;
}
.number { color:${data.color};font-size:12px; }
.card h2 { font-size:20px;margin-top:25px; }
.card p { color:#aeb3c4;line-height:1.7;font-size:13px; }
.card a { color:${data.color};text-decoration:none;font-size:13px; }
.product,.menu-item { font-size:35px;text-align:center; }
.product h3,.menu-item h3 { font-size:18px; }
.product p { color:#aeb3c4;font-size:13px; }
.work { display:grid;place-items:center;font-size:19px; }
#contact { text-align:center;background:#ffffff08; }
footer { text-align:center;padding:30px;color:#999db0;font-size:12px; }
@media(max-width:600px) {
  nav { padding:20px 5%; }
  nav a { margin-left:8px;font-size:11px; }
  .hero { padding:75px 6%; }
  section.content { padding:55px 6%; }
}
</style>
</head>
<body>
<nav>
  <div class="logo">${data.name}</div>
  <div>
    <a href="#home">Home</a>
    <a href="#features">Explore</a>
    <a href="#contact">Contact</a>
  </div>
</nav>

<header class="hero" id="home">
  <div class="tag">DESIGNED FOR YOUR VISION</div>
  <h1>${data.headline}</h1>
  <p>${data.subtitle}</p>
  <p>Project brief: ${safeDescription}</p>
  <a class="cta" href="#features">${data.button} ↗</a>
</header>

<section class="content" id="features">
  <h2 class="section-title">Discover More</h2>
  <div class="cards">${cardsHTML}</div>
  ${extraContent}
</section>

<section class="content" id="contact">
  <h2 class="section-title">Let's Create Something Great.</h2>
  <p>Get in touch and discover what's possible.</p>
  <a class="cta" href="mailto:hello@example.com">Contact Us</a>
</section>

<footer>© 2026 ${data.name}. Created with Buildora AI.</footer>
</body>
</html>`;
}

buildBtn.addEventListener("click", function () {
  const description = promptInput.value.trim();

  if (!description) {
    status.textContent = "Please describe your website first.";
    return;
  }

  buildBtn.disabled = true;
  status.textContent = "✦ Building your website...";

  try {
    generatedWebsite = createWebsite(description);
    previewFrame.srcdoc = generatedWebsite;
    downloadBtn.disabled = false;
    status.textContent = "✓ Your website is ready!";
  } catch (error) {
    status.textContent = "Something went wrong. Please try again.";
    console.error(error);
  } finally {
    buildBtn.disabled = false;
  }
});

downloadBtn.addEventListener("click", function () {
  if (!generatedWebsite) return;

  const blob = new Blob([generatedWebsite], {
    type: "text/html;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "buildora-website.html";
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

