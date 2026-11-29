"use strict";

(() => {
  const shop = document.querySelector("[data-sunny-shop]");
  if (!shop) return;
  const cards = [...shop.querySelectorAll("[data-shop-category]")];
  const filters = [...shop.querySelectorAll("[data-shop-filter]")];
  const count = shop.querySelector("[data-shop-count]");
  const money = new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR"});
  let selectedFilter = "all";
  const locale = () => ["de", "is"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";

  function render() {
    const language = locale();
    for (const element of shop.querySelectorAll("[data-shop-en]")) {
      element.textContent = element.dataset[`shop${language[0].toUpperCase()}${language.slice(1)}`] || element.dataset.shopEn;
    }
    for (const element of shop.querySelectorAll("[data-shop-aria-en]")) {
      element.setAttribute("aria-label", element.dataset[`shopAria${language[0].toUpperCase()}${language.slice(1)}`] || element.dataset.shopAriaEn);
    }
    let visible = 0;
    for (const card of cards) {
      card.hidden = selectedFilter !== "all" && card.dataset.shopCategory !== selectedFilter;
      if (!card.hidden) visible++;
      const formatter = language === "de" ? new Intl.NumberFormat("de-DE", {style: "currency", currency: "EUR"}) : money;
      card.querySelector("[data-shop-price]").textContent = formatter.format(Number(card.dataset.shopPrice));
    }
    count.textContent = language === "de" ? `${visible} Artikel` : language === "is" ? `${visible} vörur` : `${visible} ${visible === 1 ? "item" : "items"}`;
    for (const filter of filters) filter.setAttribute("aria-pressed", String(filter.dataset.shopFilter === selectedFilter));
  }

  for (const filter of filters) {
    filter.addEventListener("click", () => {
      selectedFilter = filter.dataset.shopFilter;
      render();
    });
  }
  for (const form of shop.querySelectorAll("[data-shop-checkout]")) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const variant = form.elements.namedItem("variant").value;
      if (!/^\d+$/.test(variant)) return;
      window.location.assign(`https://shop.sunnyeldr.com/cart/${variant}:1`);
    });
  }
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches("[data-shop-category]")) target.querySelector("details").open = true;
  }
  new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ["lang"]});
  window.addEventListener("sunny:languagechange", render);
  render();
})();
