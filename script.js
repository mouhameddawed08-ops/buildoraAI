import { BuildoraClient } from "https://ais-dev-vyl43n3db7die4xoldqbyb-654960586800.europe-west2.run.app/buildora-client.js";

const engine = new BuildoraClient({
  baseUrl: "https://ais-dev-vyl43n3db7die4xoldqbyb-654960586800.europe-west2.run.app"
});

const editPrompt = document.getElementById("editPrompt");
const editBtn = document.getElementById("editBtn");
const editStatus = document.getElementById("editStatus");

let editHistory = [];
const promptInput = document.getElementById("prompt");
const buildBtn = document.getElementById("buildBtn");
const previewFrame = document.getElementById("previewFrame");
const status = document.getElementById("status");
const downloadBtn = document.getElementById("downloadBtn");

let generatedWebsite = "";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function detectType(text) {
  const value = text.toLowerCase();

  if (/store|shop|ecommerce|e-commerce|product|fashion|clothing|electronics/.test(value))
    return "store";

  if (/restaurant|cafe|coffee|food|pizza|menu/.test(value))
    return "restaurant";

  if (/portfolio|photography|photographer|designer|developer|personal/.test(value))
    return "portfolio";

  if (/agency|company|business|corporate|services/.test(value))
    return "business";

  if (/blog|news|article|magazine/.test(value))
    return "blog";

  return "landing";
}

const styles = `
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:Arial,sans-serif;color:#202334}
a{text-decoration:none;color:inherit}
button{cursor:pointer}
img{max-width:100%}
.container{width:88%;max-width:1200px;margin:auto}
.btn{display:inline-block;padding:15px 27px;background:var(--accent);color:white;border-radius:5px;font-weight:bold;margin-top:24px}
.section{padding:85px 0}
.section-title{font-size:38px;margin-bottom:15px}
.muted{color:#777;line-height:1.8}
footer{padding:35px 6%;background:#171b29;color:white}
@media(max-width:700px){
.container{width:92%}
.section{padding:55px 0}
.section-title{font-size:30px}
}
`;

// 1. ONLINE STORE
function storeTemplate(description) {
  return `
  <div class="store">
    <div class="announcement">FREE SHIPPING ON SELECTED ORDERS</div>
    <nav class="store-nav container">
      <h2>MODE<span>STUDIO.</span></h2>
      <div class="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Shop</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="#products" class="cart">Bag (0)</a>
    </nav>

    <header class="store-hero" id="home">
      <div class="store-copy">
        <span>NEW COLLECTION / 2026</span>
        <h1>Style that<br>speaks for you.</h1>
        <p>${description}</p>
        <a class="btn" href="#products">Explore Collection →</a>
      </div>
      <div class="fashion-art">
        <div class="fashion-circle">NEW<br>SEASON</div>
        <div class="fashion-label">DISCOVER YOUR STYLE</div>
      </div>
    </header>

    <section class="section container" id="products">
      <div class="store-heading">
        <div><small>CURATED FOR YOU</small><h2 class="section-title">Trending Products</h2></div>
        <a href="#products">View All →</a>
      </div>
      <div class="product-grid">
        <article class="product">
          <div class="product-image product-one">01</div>
          <h3>Essential Collection</h3><p>$49.00</p>
        </article>
        <article class="product">
          <div class="product-image product-two">02</div>
          <h3>Modern Classics</h3><p>$65.00</p>
        </article>
        <article class="product">
          <div class="product-image product-three">03</div>
          <h3>Premium Selection</h3><p>$89.00</p>
        </article>
      </div>
    </section>

    <section class="store-promo" id="about">
      <div class="container">
        <small>THE NEW WAY TO SHOP</small>
        <h2>Less ordinary.<br>More you.</h2>
        <a class="btn" href="#products">Shop Now</a>
      </div>
    </section>
    <footer id="contact"><h3>MODE STUDIO.</h3><p>Shopping made simple.</p></footer>
  </div>`;
}

// 2. RESTAURANT
function restaurantTemplate(description) {
  return `
  <div class="restaurant">
    <nav class="restaurant-nav container">
      <h2>LA <span>CUISINE</span></h2>
      <div class="nav-links">
        <a href="#home">Home</a><a href="#menu">Our Menu</a>
        <a href="#story">Our Story</a><a href="#booking">Reservations</a>
      </div>
    </nav>

    <header class="restaurant-hero" id="home">
      <div class="restaurant-overlay">
        <small>AUTHENTIC TASTE · FRESH INGREDIENTS</small>
        <h1>A taste worth<br>remembering.</h1>
        <p>${description}</p>
        <a href="#menu" class="btn">Discover Our Menu</a>
      </div>
    </header>

    <section class="section container restaurant-intro" id="story">
      <small>WELCOME TO LA CUISINE</small>
      <h2 class="section-title">Where every meal<br>becomes a memory.</h2>
      <p class="muted">We bring fresh ingredients, thoughtful cooking and a welcoming atmosphere together to create memorable dining experiences.</p>
    </section>

    <section class="restaurant-menu section" id="menu">
      <div class="container">
        <div class="menu-heading"><small>MADE WITH PASSION</small><h2 class="section-title">Our Special Menu</h2></div>
        <div class="menu-list">
          <div class="menu-item"><span>01</span><div><h3>Italian Pasta</h3><p>Fresh pasta with a signature sauce</p></div><b>$16</b></div>
          <div class="menu-item"><span>02</span><div><h3>Classic Pizza</h3><p>Fresh ingredients and baked perfection</p></div><b>$18</b></div>
          <div class="menu-item"><span>03</span><div><h3>Chef's Special</h3><p>A unique dish prepared with care</p></div><b>$22</b></div>
        </div>
      </div>
    </section>

    <section class="booking section container" id="booking">
      <small>YOUR TABLE IS WAITING</small>
      <h2 class="section-title">Join us for dinner.</h2>
      <p class="muted">Make your next meal a special occasion.</p>
      <a class="btn" href="mailto:hello@example.com">Request a Reservation</a>
    </section>
    <footer><h3>LA CUISINE</h3><p>Good food. Good company.</p></footer>
  </div>`;
}

// 3. CREATIVE PORTFOLIO
function portfolioTemplate(description) {
  return `
  <div class="portfolio">
    <nav class="portfolio-nav container">
      <h2>CREATIVE<span>®</span></h2>
      <div class="nav-links"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact ↗</a></div>
    </nav>

    <header class="portfolio-hero container" id="home">
      <small>INDEPENDENT CREATIVE PORTFOLIO · 2026</small>
      <h1>Making ideas<br><em>visible.</em></h1>
      <p>${description}</p>
      <a class="portfolio-link" href="#work">SCROLL TO EXPLORE ↓</a>
    </header>

    <section class="portfolio-work container" id="work">
      <div class="work-heading"><h2>Selected Work</h2><span>01 — 03</span></div>
      <div class="masonry">
        <article class="work-card work-tall"><div class="work-art art-a">VISUAL<br>STORY</div><h3>Visual Stories</h3><p>Photography / 2026</p></article>
        <article class="work-card"><div class="work-art art-b">FORM<br>AND SPACE</div><h3>Form & Space</h3><p>Creative Direction / 2026</p></article>
        <article class="work-card"><div class="work-art art-c">NEW<br>ANGLES</div><h3>New Angles</h3><p>Art Direction / 2025</p></article>
      </div>
    </section>

    <section class="portfolio-about section" id="about">
      <div class="container">
        <small>A LITTLE ABOUT ME</small>
        <h2>Curiosity drives<br>my creativity.</h2>
        <p>${description}</p>
      </div>
    </section>
    <footer id="contact"><h2>Have a project in mind?</h2><a href="mailto:hello@example.com">LET'S TALK ↗</a></footer>
  </div>`;
}

// 4. BUSINESS WEBSITE
function businessTemplate(description) {
  return `
  <div class="business">
    <nav class="business-nav container">
      <h2>NEXUS<span>.</span></h2>
      <div class="nav-links"><a href="#home">Home</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div>
      <a href="#contact" class="business-button">Let's Talk ↗</a>
    </nav>

    <header class="business-hero container" id="home">
      <div class="business-copy">
        <small>YOUR PARTNER IN PROGRESS</small>
        <h1>Build a better<br><span>business.</span></h1>
        <p>${description}</p>
        <a href="#services" class="btn">Explore Our Services →</a>
      </div>
      <div class="business-graphic"><div class="graphic-box">N.</div><span>THINK · CREATE · GROW</span></div>
    </header>

    <section class="business-stats">
      <div><strong>01</strong><span>Our vision</span></div>
      <div><strong>02</strong><span>Our strategy</span></div>
      <div><strong>03</strong><span>Your success</span></div>
    </section>

    <section class="section container" id="services">
      <small>WHAT WE DO</small><h2 class="section-title">Solutions for growth.</h2>
      <div class="service-grid">
        <article><b>01 /</b><h3>Digital Solutions</h3><p>Modern digital experiences for modern businesses.</p></article>
        <article><b>02 /</b><h3>Creative Strategy</h3><p>Ideas and strategies built around your goals.</p></article>
        <article><b>03 /</b><h3>Business Growth</h3><p>Helping businesses move forward with confidence.</p></article>
      </div>
    </section>

    <section class="business-about section" id="about"><div class="container"><h2>Let's make progress together.</h2><p>${description}</p></div></section>
    <footer id="contact"><h2>NEXUS.</h2><p>Ready to start a conversation?</p><a href="mailto:hello@example.com">Contact Our Team ↗</a></footer>
  </div>`;
}

// 5. BLOG WEBSITE
function blogTemplate(description) {
  return `
  <div class="blog">
    <header class="blog-top"><div class="container"><span>INDEPENDENT IDEAS & STORIES</span><span>ISSUE NO. 026</span></div></header>
    <nav class="blog-nav container">
      <h1>THE DAILY<span> EDIT.</span></h1>
      <div class="nav-links"><a href="#home">Home</a><a href="#articles">Articles</a><a href="#about">About</a></div>
    </nav>

    <section class="blog-feature container" id="home">
      <div class="blog-feature-art">THE<br>FUTURE<br>IS NOW.</div>
      <div class="blog-feature-copy"><small>FEATURED STORY · 8 MIN READ</small><h2>Ideas shaping the world around us.</h2><p>${description}</p><a href="#articles">Read the Story →</a></div>
    </section>

    <section class="blog-articles section container" id="articles">
      <div class="blog-title"><h2>Latest Stories</h2><span>ALL ARTICLES →</span></div>
      <div class="article-grid">
        <article><div class="article-art article-a">01</div><small>TECHNOLOGY · 5 MIN</small><h3>Understanding the digital future</h3><p>Exploring ideas, trends and possibilities.</p></article>
        <article><div class="article-art article-b">02</div><small>CREATIVITY · 4 MIN</small><h3>The art of creative thinking</h3><p>Fresh perspectives for everyday life.</p></article>
        <article><div class="article-art article-c">03</div><small>INSPIRATION · 6 MIN</small><h3>Small ideas, big impact</h3><p>Stories that inspire new possibilities.</p></article>
      </div>
    </section>

    <section class="blog-about section" id="about"><div class="container"><h2>Curiosity never goes out of style.</h2><p>Independent stories for curious minds.</p></div></section>
    <footer><h2>THE DAILY EDIT.</h2><p>Read. Think. Discover.</p></footer>
  </div>`;
}

// DEFAULT LANDING PAGE
function landingTemplate(description) {
  return `
  <div class="landing">
    <nav class="landing-nav container"><h2>START<span>UP.</span></h2><div class="nav-links"><a href="#home">Home</a><a href="#features">Features</a><a href="#contact">Contact</a></div></nav>
    <header class="landing-hero container" id="home">
      <div><small>WELCOME TO SOMETHING NEW</small><h1>Make your next idea <span>happen.</span></h1><p>${description}</p><a href="#features" class="btn">Discover More →</a></div>
      <div class="landing-shape"><div>IDEAS<br>INTO<br>ACTION.</div></div>
    </header>
    <section class="section container" id="features"><small>WHY CHOOSE US</small><h2 class="section-title">Built around your ideas.</h2><div class="landing-features"><article><b>01</b><h3>Simple</h3><p>A clear and friendly experience.</p></article><article><b>02</b><h3>Modern</h3><p>Thoughtful design for today.</p></article><article><b>03</b><h3>Flexible</h3><p>Made to grow with your goals.</p></article></div></section>
    <footer id="contact"><h2>Let's build something great.</h2><a href="mailto:hello@example.com">Get in touch ↗</a></footer>
  </div>`;
}

function getCSS(type) {
  const common = `
  ${styles}
  :root{--accent:#5865dc}
  .nav-links{display:flex;gap:25px;font-size:14px}
  .nav-links a:hover{color:var(--accent)}
  `;

  const themes = {
    store: `
      :root{--accent:#b99a62}
      .store{background:#fff;color:#171717}
      .announcement{text-align:center;background:#171717;color:white;padding:10px;font-size:10px;letter-spacing:2px}
      .store-nav{height:80px;display:flex;align-items:center;justify-content:space-between}
      .store-nav h2{font-size:23px;letter-spacing:2px}
      .store-nav h2 span{font-weight:normal}
      .cart{border:1px solid #ddd;padding:10px 15px;font-size:13px}
      .store-hero{min-height:490px;background:#eee9df;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:65px 9%;gap:30px}
      .store-copy span,.store-heading small,.store-promo small{letter-spacing:3px;font-size:11px}
      .store-copy h1{font-family:Georgia,serif;font-size:clamp(50px,7vw,85px);line-height:1.02;margin:25px 0}
      .store-copy p{max-width:440px;color:#777;line-height:1.8}
      .fashion-art{height:350px;background:linear-gradient(145deg,#b5a28d,#504b45);display:grid;place-items:center;position:relative}
      .fashion-circle{width:190px;height:190px;border-radius:50%;background:#d9c8ae;display:grid;place-items:center;text-align:center;font-family:Georgia,serif;font-size:26px}
      .fashion-label{position:absolute;bottom:18px;color:white;letter-spacing:3px;font-size:10px}
      .store-heading{display:flex;justify-content:space-between;align-items:end;margin-bottom:30px}
      .store-heading small{color:#a68a5a}
      .product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
      .product-image{height:230px;display:grid;place-items:center;font-size:55px;color:#ffffff99}
      .product-one{background:#a89b8c}.product-two{background:#777b80}.product-three{background:#c0aa90}
      .product h3{margin:17px 0 8px}.product p{color:#927b52}
      .store-promo{background:#242321;color:white;padding:75px 0}
      .store-promo h2{font-family:Georgia,serif;font-size:54px;margin-top:20px}
    `,
    restaurant: `
      :root{--accent:#bb7745}
      .restaurant{background:#faf5ed;color:#32251d}
      .restaurant-nav{height:85px;display:flex;align-items:center;justify-content:space-between}
      .restaurant-nav h2{font-family:Georgia,serif;letter-spacing:2px}
      .restaurant-nav h2 span{color:var(--accent)}
      .restaurant-hero{min-height:520px;background:linear-gradient(90deg,#241912dd,#24191255),linear-gradient(130deg,#986342,#39251c);display:flex;align-items:center;color:white;padding:75px 10%}
      .restaurant-overlay{max-width:680px}
      .restaurant-hero small,.restaurant-intro small,.menu-heading small,.booking small{letter-spacing:3px;color:#d6a778}
      .restaurant-hero h1{font-family:Georgia,serif;font-size:clamp(52px,8vw,90px);line-height:1.04;margin:24px 0}
      .restaurant-hero p{line-height:1.8;color:#eee;max-width:500px}
      .restaurant .btn{background:#a96336}
      .restaurant-intro{text-align:center;max-width:800px}
      .restaurant-intro .muted{max-width:580px;margin:auto}
      .restaurant-menu{background:#2a201a;color:white}
      .menu-heading{text-align:center;margin-bottom:35px}
      .menu-list{max-width:760px;margin:auto}
      .menu-item{display:flex;align-items:center;gap:20px;padding:23px 0;border-bottom:1px solid #ffffff30}
      .menu-item>span{color:#c18a5c;font-size:13px}
      .menu-item div{flex:1}.menu-item p{color:#c5b8ac;margin-top:8px;font-size:13px}
      .menu-item b{color:#d8a675}
      .booking{text-align:center}
    `,
    portfolio: `
      :root{--accent:#8064cf}
      .portfolio{background:#f1eff6;color:#1c1b24}
      .portfolio-nav{height:85px;display:flex;align-items:center;justify-content:space-between}
      .portfolio-nav h2{letter-spacing:2px}.portfolio-nav h2 span{color:var(--accent)}
      .portfolio-hero{padding-top:100px;padding-bottom:90px}
      .portfolio-hero small,.portfolio-work .work-heading span,.portfolio-about small{letter-spacing:3px;font-size:10px;color:#777}
      .portfolio-hero h1{font-size:clamp(65px,11vw,125px);line-height:.94;letter-spacing:-7px;margin:30px 0}
      .portfolio-hero h1 em{font-family:Georgia,serif;color:var(--accent);font-weight:normal}
      .portfolio-hero p{max-width:500px;line-height:1.8;color:#777}
      .portfolio-link{display:inline-block;margin-top:55px;font-size:11px;letter-spacing:2px}
      .work-heading{display:flex;justify-content:space-between;border-bottom:1px solid #ccc;padding-bottom:20px;margin-bottom:30px}
      .masonry{display:grid;grid-template-columns:1.2fr .8fr;gap:25px;align-items:start}
      .work-card h3{margin-top:15px}.work-card p{font-size:12px;color:#777;margin-top:5px}
      .work-tall{grid-row:span 2}
      .work-art{height:230px;display:grid;place-items:center;text-align:center;font-size:35px;font-weight:bold;letter-spacing:4px;color:white}
      .work-tall .work-art{height:480px}
      .art-a{background:linear-gradient(145deg,#74618e,#c0a9c5)}
      .art-b{background:linear-gradient(145deg,#c28f9c,#6d536c)}
      .art-c{background:linear-gradient(145deg,#526b83,#a4b2bd)}
      .portfolio-about{background:#25212d;color:white}
      .portfolio-about h2{font-size:clamp(42px,7vw,75px);margin:25px 0}
      .portfolio-about p{color:#c7c1d0;max-width:600px;line-height:1.8}
      .portfolio footer{display:flex;justify-content:space-between;align-items:center}
    `,
    business: `
      :root{--accent:#16866f}
      .business{background:#f7faf9;color:#172c29}
      .business-nav{height:85px;display:flex;align-items:center;justify-content:space-between}
      .business-nav h2{font-size:26px}.business-nav h2 span{color:var(--accent)}
      .business-button{padding:12px 18px;background:#173a32;color:white;font-size:13px}
      .business-hero{min-height:490px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:35px;padding-top:65px;padding-bottom:65px}
      .business-copy small{letter-spacing:3px;color:var(--accent)}
      .business-copy h1{font-size:clamp(52px,7vw,83px);line-height:1.03;margin:24px 0}
      .business-copy h1 span{color:var(--accent)}
      .business-copy p{line-height:1.8;color:#6b7b76}
      .business-graphic{height:320px;background:#dcece6;display:grid;place-items:center;position:relative}
      .graphic-box{width:190px;height:190px;background:#1c6655;color:white;display:grid;place-items:center;font-size:90px;font-weight:bold;transform:rotate(-8deg)}
      .business-graphic span{position:absolute;bottom:20px;font-size:10px;letter-spacing:3px}
      .business-stats{background:#183d34;color:white;display:flex;justify-content:space-around;padding:35px 8%}
      .business-stats div{display:flex;flex-direction:column;gap:8px}
      .business-stats strong{font-size:30px;color:#75c6aa}
      .business-stats span{font-size:12px;color:#d0e0da}
      .service-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:35px}
      .service-grid article{padding:27px;background:white;border:1px solid #e4eeea}
      .service-grid b{color:var(--accent)}
      .service-grid h3{margin:28px 0 12px}
      .service-grid p{font-size:13px;color:#75817c;line-height:1.7}
      .business-about{background:#e1f0ea}
      .business-about h2{font-size:clamp(38px,6vw,65px);max-width:650px;margin-bottom:20px}
      .business-about p{max-width:600px;color:#65756f;line-height:1.8}
      .business footer a{display:inline-block;margin-top:18px;color:#85d6ba}
    `,
    blog: `
      :root{--accent:#b56b3e}
      .blog{background:#fcfaf6;color:#29241f}
      .blog-top{background:#29241f;color:white;padding:12px 0;font-size:10px;letter-spacing:2px}
      .blog-top .container{display:flex;justify-content:space-between}
      .blog-nav{height:100px;display:flex;justify-content:space-between;align-items:center}
      .blog-nav h1{font-family:Georgia,serif;font-size:30px;letter-spacing:-1px}
      .blog-nav h1 span{color:var(--accent)}
      .blog-feature{display:grid;grid-template-columns:1.2fr .8fr;gap:45px;align-items:center;padding-top:45px;padding-bottom:70px;border-bottom:1px solid #ddd}
      .blog-feature-art{min-height:380px;background:linear-gradient(145deg,#b66f48,#42352d);display:grid;place-items:center;text-align:center;color:#fff;font-family:Georgia,serif;font-size:55px;line-height:1.2}
      .blog-feature-copy small,.article-grid small{letter-spacing:2px;color:var(--accent);font-size:10px}
      .blog-feature-copy h2{font-family:Georgia,serif;font-size:clamp(35px,5vw,58px);line-height:1.1;margin:22px 0}
      .blog-feature-copy p{color:#777;line-height:1.8}
      .blog-feature-copy a{display:inline-block;margin-top:24px;color:var(--accent);font-weight:bold}
      .blog-title{display:flex;justify-content:space-between;align-items:center;margin-bottom:30px}
      .blog-title h2{font-family:Georgia,serif;font-size:36px}
      .blog-title span{font-size:10px;letter-spacing:2px}
      .article-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
      .article-art{height:190px;display:grid;place-items:center;color:white;font-size:55px;font-family:Georgia,serif;margin-bottom:20px}
      .article-a{background:#647e83}.article-b{background:#b58a6a}.article-c{background:#75657e}
      .article-grid h3{font-family:Georgia,serif;font-size:23px;margin:12px 0}
      .article-grid p{color:#777;font-size:13px;line-height:1.7}
      .blog-about{background:#eee8df;text-align:center}
      .blog-about h2{font-family:Georgia,serif;font-size:clamp(35px,6vw,65px);max-width:750px;margin:0 auto 20px}
    `,
    landing: `
      .landing{background:#f4f5ff}
      .landing-nav{height:85px;display:flex;align-items:center;justify-content:space-between}
      .landing-nav h2 span{color:#5865dc}
      .landing-hero{min-height:510px;display:grid;grid-template-columns:1.2fr .8fr;align-items:center;gap:30px}
      .landing-hero small{letter-spacing:3px;color:#5865dc}
      .landing-hero h1{font-size:clamp(45px,7vw,78px);line-height:1.05;margin:25px 0}
      .landing-hero h1 span{color:#5865dc}
      .landing-hero p{line-height:1.8;color:#777;max-width:500px}
      .landing-shape{height:300px;background:#dfe2ff;display:grid;place-items:center;transform:rotate(3deg)}
      .landing-shape div{font-size:45px;font-weight:900;color:#5865dc;transform:rotate(-3deg)}
      .landing-features{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:30px}
      .landing-features article{background:white;padding:25px}
      .landing-features b{color:#5865dc}
      .landing-features h3{margin:22px 0 10px}
      .landing-features p{font-size:13px;color:#777;line-height:1.7}
      .landing footer a{display:inline-block;margin-top:15px;color:#aeb7ff}
    `
  };

  return common + (themes[type] || themes.landing);
}

function createWebsite(description) {
  const type = detectType(description);
  const safeDescription = escapeHTML(description);

  const templates = {
    store: storeTemplate,
    restaurant: restaurantTemplate,
    portfolio: portfolioTemplate,
    business: businessTemplate,
    blog: blogTemplate,
    landing: landingTemplate
  };

  const page = templates[type](safeDescription);
  const css = getCSS(type);

  generatedWebsite = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Buildora AI Website</title>
<style>${css}</style>
</head>
<body>${page}</body>
</html>`;

  previewFrame.srcdoc = generatedWebsite;
  status.textContent = "Your " + type + " website has been generated!";
  downloadBtn.disabled = false;
}

buildBtn.addEventListener("click", async () => {
  const description = promptInput.value.trim();

  if (!description) {
    status.textContent = "Please describe your website first.";
    return;
  }

  buildBtn.disabled = true;
  downloadBtn.disabled = true;
  status.textContent = "AI is creating your website...";

  try {
    const response = await fetch(
      "https://ais-dev-vyl43n3db7die4xoldqbyb-654960586800.europe-west2.run.app/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ description })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.ok || !data.html) {
      throw new Error(data?.error?.message || "Generation failed.");
    }

    generatedWebsite = data.html;
    editHistory = [{
  role: "user",
  content: description
}];

editBtn.disabled = false;
    previewFrame.srcdoc = generatedWebsite;

    status.textContent = "Your AI website is ready!";
    downloadBtn.disabled = false;

  } catch (error) {
    console.error(error);
    status.textContent = "Error: " + error.message;

  } finally {
    buildBtn.disabled = false;
  }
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
editBtn.addEventListener("click", async () => {
  const instruction = editPrompt.value.trim();

  if (!generatedWebsite) {
    editStatus.textContent = "Generate a website first.";
    return;
  }

  if (!instruction) {
    editStatus.textContent = "Describe the changes first.";
    return;
  }

  editBtn.disabled = true;
  editStatus.textContent = "AI is editing your website...";

  try {
    const result = await engine.editWebsite(
      {
        currentHtml: generatedWebsite,
        instruction,
        history: editHistory
      },
      {
        onLoadingChange: (loading) => {
          editStatus.textContent = loading
            ? "AI is editing your website..."
            : "Applying changes...";
        }
      }
    );

    generatedWebsite = result.html;
    previewFrame.srcdoc = generatedWebsite;

    editHistory.push(
      { role: "user", content: instruction },
      { role: "assistant", content: result.summary }
    );

    editPrompt.value = "";
    editStatus.textContent = "Website updated successfully!";
  } catch (error) {
    console.error(error);
    editStatus.textContent = "Edit failed: " + error.message;
  } finally {
    editBtn.disabled = false;
  }
});

