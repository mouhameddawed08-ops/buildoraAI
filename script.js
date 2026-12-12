
const promptInput = document.getElementById("prompt");
const buildBtn = document.getElementById("buildBtn");
const previewFrame = document.getElementById("previewFrame");
const status = document.getElementById("status");
const downloadBtn = document.getElementById("downloadBtn");

let generatedWebsite = "";

function detectType(text) {
  const value = text.toLowerCase();

  if (/store|shop|ecommerce|e-commerce|products|fashion|clothing|electronics/.test(value)) return "store";
  if (/restaurant|cafe|coffee|food|pizza|menu/.test(value)) return "restaurant";
  if (/portfolio|designer|developer|photographer|personal/.test(value)) return "portfolio";
  if (/agency|company|business|corporate|services/.test(value)) return "business";
  if (/blog|news|articles|magazine/.test(value)) return "blog";

  return "landing";
}

const designs = {
  store: {
    name: "NOVA MARKET",
    subtitle: "Discover products you'll love.",
    color: "#2563eb",
    background: "#f5f7fb",
    sections: ["Featured Products", "Shop by Category", "Special Offers"],
    cards: ["Wireless Headphones", "Smart Watch", "Modern Laptop"],
    button: "Shop Now"
  },
  restaurant: {
    name: "THE TASTE HOUSE",
    subtitle: "Fresh food. Beautiful moments.",
    color: "#c56b35",
    background: "#fff8f0",
    sections: ["Our Menu", "Today's Specials", "Visit Our Restaurant"],
    cards: ["Italian Pasta", "Fresh Pizza", "Classic Burger"],
    button: "Explore Menu"
  },
  portfolio: {
    name: "CREATIVE STUDIO",
    subtitle: "Turning ideas into digital experiences.",
    color: "#8055db",
    background: "#f7f4ff",
    sections: ["Selected Projects", "My Skills", "About Me"],
    cards: ["Brand Identity", "Web Design", "Creative Projects"],
    button: "View My Work"
  },
  business: {
    name: "NEXUS COMPANY",
    subtitle: "Building better solutions for tomorrow.",
    color: "#16856b",
    background: "#f1faf7",
    sections: ["Our Services", "Why Choose Us", "Meet Our Team"],
    cards: ["Web Solutions", "Digital Strategy", "Business Consulting"],
    button: "Get Started"
  },
  blog: {
    name: "THE DAILY EDIT",
    subtitle: "Ideas, stories and inspiration.",
    color: "#bd642b",
    background: "#fff9f3",
    sections: ["Latest Articles", "Popular Stories", "Explore Topics"],
    cards: ["Technology Today", "Creative Thinking", "Future Trends"],
    button: "Read More"
  },
  landing: {
    name: "YOUR NEXT BIG IDEA",
    subtitle: "A fresh digital experience starts here.",
    color: "#5367e8",
    background: "#f4f6ff",
    sections: ["What We Offer", "Our Features", "Get In Touch"],
    cards: ["Simple Experience", "Modern Design", "Made For You"],
    button: "Discover More"
  }
};

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function createWebsite(description) {
  const type = detectType(description);
  const design = designs[type];
  const safeDescription = escapeHTML(description);

  const cards = design.cards.map((item, index) => `
    <article class="item">
      <div class="item-art art-${index + 1}">${index + 1}</div>
      <h3>${item}</h3>
      <p>Discover something special, designed with quality and care.</p>
      <a href="#contact" class="small-link">${design.button} →</a>
    </article>
  `).join("");

  const sections = design.sections.map((section, index) => `
    <section class="section ${index === 1 ? "alternate" : ""}">
      <div class="section-heading">
        <span>0${index + 1} / EXPLORE</span>
        <h2>${section}</h2>
      </div>
      ${index === 0 ? `<div class="cards">${cards}</div>` : `
        <div class="feature">
          <div class="feature-number">0${index + 1}</div>
          <div>
            <h3>${section}</h3>
            <p>We create experiences that bring your ideas to life. Explore our world and discover what makes us different.</p>
          </div>
        </div>
      `}
    </section>
  `).join("");

  generatedWebsite = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${design.name}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:Arial,sans-serif;background:${design.background};color:#202334}
a{text-decoration:none;color:inherit}
nav{height:76px;display:flex;align-items:center;justify-content:space-between;padding:0 8%;background:white}
.logo{font-size:21px;font-weight:900;color:${design.color}}
nav .links{display:flex;gap:25px;font-size:14px}
.hero{padding:105px 8% 115px;background:linear-gradient(120deg,${design.background},white);min-height:390px}
.eyebrow{color:${design.color};font-size:12px;letter-spacing:3px;font-weight:bold}
.hero h1{font-size:clamp(40px,7vw,76px);max-width:760px;margin:22px 0;line-height:1.05}
.hero p{font-size:18px;color:#727789;max-width:600px;line-height:1.7}
.cta{display:inline-block;margin-top:28px;background:${design.color};color:white;padding:15px 27px;border-radius:7px;font-weight:bold}
.section{padding:85px 8%}
.alternate{background:white}
.section-heading span{font-size:11px;letter-spacing:2px;color:${design.color};font-weight:bold}
.section-heading h2{font-size:36px;margin:12px 0 35px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.item{background:white;border-radius:14px;overflow:hidden;padding:20px;box-shadow:0 8px 35px #17203b0b}
.item-art{height:155px;border-radius:9px;display:grid;place-items:center;font-size:48px;font-weight:bold;color:${design.color};background:${design.background}}
.art-2{background:#e9eaf9}
.art-3{background:#e9f3ef}
.item h3{margin:20px 0 10px}
.item p,.feature p{color:#777f90;line-height:1.7;font-size:14px}
.small-link{display:inline-block;margin-top:16px;color:${design.color};font-weight:bold;font-size:13px}
.feature{display:flex;gap:25px;align-items:center;max-width:700px;padding:30px;background:${design.background};border-radius:14px}
.feature-number{font-size:45px;color:${design.color};font-weight:bold}
.feature h3{font-size:23px;margin-bottom:10px}
footer{background:#202334;color:white;padding:45px 8%;display:flex;justify-content:space-between;gap:20px}
footer p{color:#b7bdcc;font-size:13px}
@media(max-width:700px){nav{padding:0 5%}.links{gap:10px!important;font-size:11px!important}.hero,.section{padding:65px 6%}.cards{grid-template-columns:1fr}.hero h1{font-size:43px}footer{flex-direction:column}}
</style>
</head>
<body>
<nav>
<div class="logo">${design.name}</div>
<div class="links"><a href="#home">Home</a><a href="#explore">Explore</a><a href="#contact">Contact</a></div>
</nav>
<header class="hero" id="home">
<div class="eyebrow">WELCOME TO ${design.name}</div>
<h1>${design.subtitle}</h1>
<p>${safeDescription}</p>
<a href="#explore" class="cta">${design.button}</a>
</header>
<div id="explore">${sections}</div>
<footer id="contact">
<strong>${design.name}</strong>
<p>Designed with Buildora AI · Your digital journey starts here.</p>
</footer>
</body>
</html>`;

  previewFrame.srcdoc = generatedWebsite;
  status.textContent = "Your " + type + " website is ready!";
  downloadBtn.disabled = false;
}

buildBtn.addEventListener("click", () => {
  const description = promptInput.value.trim();

  if (!description) {
    status.textContent = "Please describe the website you want.";
    return;
  }

  status.textContent = "Building your website...";
  createWebsite(description);
});

downloadBtn.addEventListener("click", () => {
  if (!generatedWebsite) return;

  const blob = new Blob([generatedWebsite], {
    type: "text/html"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "buildora-website.html";
  link.click();

  URL.revokeObjectURL(url);
});

