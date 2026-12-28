const PRODUCTS = [
  { id: "salad-p", name: "SALAD BAR P", price: 18.0, color: "#7dce4a" },
  { id: "entree-classic", name: "ENTREE CLASSIC", price: 4.35, color: "#7dce4a" },
  { id: "entree-super", name: "ENTREE SUPER", price: 5.5, color: "#7dce4a" },
  { id: "entree-excel", name: "ENTREE EXCEL", price: 13.35, color: "#7dce4a" },
  { id: "salad-g", name: "SALAD BAR G", price: 25.0, color: "#f3a0b5" },
  { id: "plat-classic", name: "PLAT CLASSIC", price: 13.5, color: "#f3a0b5" },
  { id: "plat-super", name: "PLAT SUPER", price: 19.0, color: "#f3a0b5" },
  { id: "plat-excel", name: "PLAT EXCEL", price: 24.6, color: "#f3a0b5" },
  { id: "yaourt", name: "YAOURT", price: 2.3, color: "#c9a0e8" },
  { id: "dessert-classic", name: "DESSERT CLASSIC", price: 2.95, color: "#c9a0e8" },
  { id: "dessert-super", name: "DESSERT SUPER", price: 4.35, color: "#c9a0e8" },
  { id: "dessert-excel", name: "DESSERT EXCEL", price: 6.8, color: "#c9a0e8" },
  { id: "pizza", name: "PIZZA", price: 20.5, color: "#f0d24a" },
  { id: "panini", name: "PANINI", price: 20.0, color: "#f0d24a" },
  { id: "garnitures", name: "GARNITURES", price: 3.5, color: "#f0d24a" },
  { id: "frites", name: "FRITES", price: 5.5, color: "#f0d24a" },
  { id: "ain-saiss", name: "AIN SAISS", price: 1.6, color: "#8eb6ea" },
  { id: "pain", name: "PAIN", price: 1.05, color: "#8eb6ea" },
  { id: "mille-feuille", name: "MILLE FEUILLE", price: 6.8, color: "#8eb6ea" },
  { id: "tarte-fruits", name: "TARTE AUX FRUITS", price: 6.8, color: "#8eb6ea" },
  { id: "oulmes", name: "OULMES YEM", price: 5.0, color: "#6fd3d0" },
  { id: "foret-noire", name: "FORET NOIRE", price: 6.8, color: "#6fd3d0" },
  { id: "fruit-import", name: "FRUIT IMPORT", price: 7.0, color: "#6fd3d0" },
  { id: "fruit-local-2", name: "FRUIT LOCAL 2", price: 4.5, color: "#6fd3d0" },
  { id: "fruit-local-3", name: "FRUIT LOCAL 3", price: 3.0, color: "#f0a15a" },
  { id: "couscous", name: "COUSCOUS", price: 20.0, color: "#f3a0b5" },
  { id: "poke-bowl", name: "POKE BOWL", price: 30.0, color: "#7dce4a" },
];

const qty = Object.fromEntries(PRODUCTS.map((p) => [p.id, 0]));

const grid = document.getElementById("grid");
const countLabel = document.getElementById("countLabel");
const liveTotal = document.getElementById("liveTotal");
const btnValider = document.getElementById("btnValider");
const sheet = document.getElementById("sheet");
const sheetTitle = document.getElementById("sheetTitle");
const sheetList = document.getElementById("sheetList");
const btnNew = document.getElementById("btnNew");
const btnBack = document.getElementById("btnBack");

function money(n) {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function itemCount() {
  return PRODUCTS.reduce((sum, p) => sum + qty[p.id], 0);
}

function subtotal() {
  return PRODUCTS.reduce((sum, p) => sum + qty[p.id] * p.price, 0);
}

function finalTotal() {
  return (subtotal() + 8.82) * 1.1;
}

function buzz() {
  if (navigator.vibrate) navigator.vibrate(12);
}

function renderGrid() {
  grid.innerHTML = PRODUCTS.map((p) => {
    const n = qty[p.id];
    return `
      <div class="product${n ? " is-on" : ""}" data-id="${p.id}" style="--accent:${p.color}" role="button" tabindex="0" aria-label="${p.name}, ${money(p.price)} YEM${n ? ", quantité " + n : ""}">
        <span class="qty">${n}</span>
        <span class="product-name">${p.name}</span>
        <span class="product-price">${money(p.price)} YEM</span>
        <button type="button" class="minus" data-minus="${p.id}" aria-label="Retirer un ${p.name}">−</button>
      </div>
    `;
  }).join("");
}

function refreshDock() {
  const count = itemCount();
  countLabel.textContent =
    count === 0 ? "Aucun produit" : count === 1 ? "1 produit" : count + " produits";
  liveTotal.hidden = true;
  btnValider.disabled = count === 0;
}

function add(id) {
  qty[id] += 1;
  buzz();
  renderGrid();
  refreshDock();
}

function remove(id) {
  if (qty[id] > 0) qty[id] -= 1;
  buzz();
  renderGrid();
  refreshDock();
}

function reset() {
  PRODUCTS.forEach((p) => {
    qty[p.id] = 0;
  });
  sheet.hidden = true;
  renderGrid();
  refreshDock();
}

grid.addEventListener("click", (event) => {
  const minus = event.target.closest("[data-minus]");
  if (minus) {
    event.preventDefault();
    event.stopPropagation();
    remove(minus.getAttribute("data-minus"));
    return;
  }
  const card = event.target.closest(".product");
  if (card) add(card.getAttribute("data-id"));
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".product");
  if (!card || event.target.closest("[data-minus]")) return;
  event.preventDefault();
  add(card.getAttribute("data-id"));
});

btnValider.addEventListener("click", () => {
  if (itemCount() === 0) return;
  const total = finalTotal();
  sheetTitle.textContent = money(total);
  liveTotal.hidden = false;
  liveTotal.textContent = money(total) + " YEM";
  sheetList.innerHTML = PRODUCTS.filter((p) => qty[p.id] > 0)
    .map(
      (p) =>
        `<li><span>${qty[p.id]} × ${p.name}</span><span>${money(p.price * qty[p.id])}</span></li>`
    )
    .join("");
  sheet.hidden = false;
  buzz();
});

btnNew.addEventListener("click", reset);
btnBack.addEventListener("click", () => {
  sheet.hidden = true;
});

renderGrid();
refreshDock();
