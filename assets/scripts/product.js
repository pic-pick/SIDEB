function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

function formatPrice(value) {
  return `₩${value.toLocaleString()}`;
}

function renderProduct(product) {
  const title = document.querySelector("#detail-title");
  const meta = document.querySelector("#detail-meta");
  const desc = document.querySelector("#detail-description");
  const tags = document.querySelector("#detail-tags");
  const highlights = document.querySelector("#detail-highlights");

  if (!product) {
    title.textContent = "상품을 찾을 수 없습니다";
    desc.textContent = "URL을 확인하거나 리스트 페이지로 돌아가세요.";
    document.querySelector(".product-hero").classList.add("missing");
    return;
  }

  title.textContent = `${product.title} — ${product.artist}`;
  meta.textContent = `${product.format === "vinyl" ? "바이닐" : "카세트"} · ${product.color} · ${formatPrice(product.price)}`;
  desc.textContent = product.description;
  tags.innerHTML = product.tags.map((tag) => `<span>${tag}</span>`).join("");
  highlights.innerHTML = product.highlights.map((item) => `<li>${item}</li>`).join("");
  document.querySelector("#feature").textContent = product.feature;
  document.querySelector("#runtime").textContent = product.runtime;
  document.querySelector("#mood").textContent = product.mood;
}

function renderRecommendations(currentId) {
  const area = document.querySelector("#recommendations");
  const others = window.sidebProducts.filter((p) => p.id !== currentId).slice(0, 3);
  area.innerHTML = others
    .map(
      (item) => `
      <article class="tile">
        <div class="tag-list">
          <span>${item.format === "vinyl" ? "바이닐" : "카세트"}</span>
          <span>${formatPrice(item.price)}</span>
        </div>
        <h4>${item.title}</h4>
        <p>${item.artist}</p>
        <p class="muted">${item.description.substring(0, 70)}...</p>
        <a href="product.html?id=${item.id}">이 상품 보기 →</a>
      </article>
    `
    )
    .join("");
}

function initProductPage() {
  const id = getQueryParam("id") || window.sidebProducts[0]?.id;
  const target = window.sidebProducts.find((p) => p.id === id);
  renderProduct(target);
  renderRecommendations(id);
}

initProductPage();
