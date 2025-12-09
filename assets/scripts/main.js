const productGrid = document.querySelector("#product-grid");
const filterButtons = document.querySelectorAll(".filter-pill");
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");
const detailTitle = document.querySelector("#detail-title");
const detailBody = document.querySelector("#detail-body");
const moodTag = document.querySelector("#detail-mood");
const featureTag = document.querySelector("#detail-feature");
const countBadge = document.querySelector("#count-badge");

let currentFilter = "all";

function renderProducts(list) {
  if (!productGrid) return;
  productGrid.innerHTML = "";

  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="tag-list">
        <span>${item.format === "vinyl" ? "바이닐" : "카세트"}</span>
        <span>${item.color}</span>
      </div>
      <div>
        <small>${item.artist}</small>
        <h3>${item.title}</h3>
      </div>
      <p class="price">₩${item.price.toLocaleString()}</p>
      <p>${item.description}</p>
      <div class="tag-list">${item.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      <div class="detail-panel">
        <div>
          <strong>특징</strong>
          <p>${item.feature}</p>
          <p><small>재생시간 ${item.runtime} · 무드 ${item.mood}</small></p>
        </div>
        <div>
          <strong>하이라이트</strong>
          <ul>${item.highlights.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="cta">
        <button data-id="${item.id}" class="detail-btn">자세히 보기</button>
        <a href="product.html?id=${item.id}">상세 페이지</a>
      </div>
    `;
    productGrid.appendChild(card);
  });

  countBadge.textContent = `${list.length} 아이템`;
  bindDetailButtons(list);
}

function bindDetailButtons(list) {
  const buttons = document.querySelectorAll(".detail-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const target = list.find((p) => p.id === id);
      if (target) {
        updateDetail(target);
        window.scrollTo({ top: detailTitle.offsetTop - 60, behavior: "smooth" });
      }
    });
  });
}

function updateDetail(item) {
  detailTitle.textContent = `${item.title} — ${item.artist}`;
  moodTag.textContent = `무드: ${item.mood}`;
  featureTag.textContent = `특징: ${item.feature}`;
  detailBody.innerHTML = `
    <p>${item.description}</p>
    <div class="tag-list">${item.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
    <p><strong>포맷:</strong> ${item.format === "vinyl" ? "바이닐" : "카세트"} · <strong>컬러:</strong> ${item.color}</p>
    <p><strong>가격:</strong> ₩${item.price.toLocaleString()} · <strong>재생시간:</strong> ${item.runtime}</p>
    <h4>추천 청취</h4>
    <ul>${item.highlights.map((t) => `<li>${t}</li>`).join("")}</ul>
  `;
}

function applyFilters() {
  let filtered = [...window.sidebProducts];

  if (currentFilter !== "all") {
    filtered = filtered.filter((p) => p.format === currentFilter);
  }

  const keyword = searchInput.value.trim().toLowerCase();
  if (keyword) {
    filtered = filtered.filter((p) =>
      [p.title, p.artist, p.tags.join(" "), p.description]
        .join(" ")
        .toLowerCase()
        .includes(keyword)
    );
  }

  if (sortSelect.value === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

function initFilters() {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  searchInput.addEventListener("input", () => applyFilters());
  sortSelect.addEventListener("change", () => applyFilters());
}

function initHeroDetail() {
  updateDetail(window.sidebProducts[0]);
}

function init() {
  renderProducts(window.sidebProducts);
  initFilters();
  initHeroDetail();
}

init();
