(function () {
  const data = window.siteData;

  function sofiaDateKey() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Sofia", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}`;
  }

  function dayNumber(dateKey) {
    const [year, month, day] = dateKey.split("-").map(Number);
    return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
  }

  function renderDailyQuote() {
    const bg = document.getElementById("dailyQuoteBg");
    if (!bg) return;
    const key = sofiaDateKey();
    const quote = data.dailyQuotes[Math.abs(dayNumber(key)) % data.dailyQuotes.length];
    bg.textContent = `„${quote.bg}“`;
    document.getElementById("dailyQuoteEn").textContent = `“${quote.en}”`;
    document.getElementById("dailyQuoteRef").textContent = quote.ref;
    document.body.dataset.quoteDay = key;
  }

  function makeTopicCard(topic) {
    const link = document.createElement("a");
    link.className = "topic-card";
    link.href = `topic.html?topic=${encodeURIComponent(topic.slug)}`;
    link.dataset.topic = `${topic.title} ${topic.slug}`.toLowerCase();
    link.innerHTML = `<h3></h3><span>Отвори цитатите →</span>`;
    link.querySelector("h3").textContent = topic.title;
    return link;
  }

  function renderTopicGrid() {
    const grid = document.getElementById("topicGrid");
    if (!grid) return;
    data.topics.forEach(topic => grid.appendChild(makeTopicCard(topic)));
    const search = document.getElementById("topicSearch");
    const empty = document.getElementById("emptyState");
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      grid.querySelectorAll(".topic-card").forEach(card => {
        const show = !query || card.dataset.topic.includes(query);
        card.hidden = !show;
        if (show) visible += 1;
      });
      empty.hidden = visible !== 0;
    });
  }

  function renderTopicPage() {
    const quotes = document.getElementById("topicQuotes");
    if (!quotes) return;
    const slug = new URLSearchParams(window.location.search).get("topic");
    const topic = data.topics.find(item => item.slug === slug) || data.topics[0];
    document.title = `${topic.title} · Надежда всеки ден!`;
    document.getElementById("topicTitle").textContent = topic.title;
    const topicQuotes = topic.quotes || [topic.quote];
    topicQuotes.forEach(quote => {
      const article = document.createElement("article");
      article.className = "topic-quote reveal";
      article.innerHTML = `<p class="quote-bg"></p><p class="quote-en"></p><p class="quote-reference"></p>`;
      article.querySelector(".quote-bg").textContent = `„${quote.bg}“`;
      article.querySelector(".quote-en").textContent = `“${quote.en}”`;
      article.querySelector(".quote-reference").textContent = quote.ref;
      quotes.appendChild(article);
    });
  }

  function createSnow() {
    const snow = document.getElementById("snow");
    if (!snow) return;
    const flakes = ["❄", "❅", "❆"];
    for (let index = 0; index < 34; index += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = flakes[index % flakes.length];
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.fontSize = `${15 + Math.random() * 14}px`;
      flake.style.opacity = `${0.72 + Math.random() * 0.28}`;
      flake.style.animationDuration = `${9 + Math.random() * 10}s`;
      flake.style.animationDelay = `${Math.random() * -20}s`;
      snow.appendChild(flake);
    }
  }

  createSnow();
  renderDailyQuote();
  renderTopicGrid();
  renderTopicPage();

  setInterval(() => {
    const key = sofiaDateKey();
    if (document.body.dataset.quoteDay !== key) renderDailyQuote();
  }, 30000);
})();
