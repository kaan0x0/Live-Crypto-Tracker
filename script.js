const COINS = [
  "bitcoin",
  "ethereum",
  "solana",
  "binancecoin",
  "ripple",
  "cardano",
  "dogecoin",
  "avalanche-2",
];

const marketEl = document.getElementById("market");
const errorBox = document.getElementById("errorBox");
const statusEl = document.getElementById("status");
const searchInput = document.getElementById("searchInput");
const refreshBtn = document.getElementById("refreshBtn");

let coins = [];
let query = "";

function money(value) {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 100 ? 2 : 4,
  }).format(value);
}

function compact(value) {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function changeText(value) {
  if (value == null || Number.isNaN(value)) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

function setStatus(text) {
  statusEl.textContent = text;
}

function showError(message) {
  errorBox.hidden = false;
  errorBox.textContent = message;
}

function clearError() {
  errorBox.hidden = true;
  errorBox.textContent = "";
}

function filteredCoins() {
  const needle = query.trim().toLowerCase();
  if (!needle) return coins;
  return coins.filter((coin) =>
    `${coin.name} ${coin.symbol}`.toLowerCase().includes(needle)
  );
}

function render() {
  const visible = filteredCoins();
  const up = coins.filter((coin) => coin.price_change_percentage_24h > 0).length;
  const down = coins.filter((coin) => coin.price_change_percentage_24h < 0).length;

  document.getElementById("assetCount").textContent = String(coins.length || "—");
  document.getElementById("upCount").textContent = coins.length ? String(up) : "—";
  document.getElementById("downCount").textContent = coins.length ? String(down) : "—";

  marketEl.replaceChildren();

  if (!coins.length) {
    const loading = document.createElement("div");
    loading.className = "loading";
    loading.textContent = "Piyasa verisi bekleniyor…";
    marketEl.append(loading);
    return;
  }

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "Aramanızla eşleşen coin yok.";
    marketEl.append(empty);
    return;
  }

  const head = document.createElement("div");
  head.className = "market-head";
  ["Varlık", "Fiyat", "24s", "Aralık", "Hacim"].forEach((label) => {
    const span = document.createElement("span");
    span.textContent = label;
    head.append(span);
  });
  marketEl.append(head);

  visible.forEach((coin) => {
    const row = document.createElement("article");
    row.className = "row";

    const identity = document.createElement("div");
    identity.className = "coin";
    const img = document.createElement("img");
    img.src = coin.image;
    img.alt = "";
    const names = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = coin.name;
    const symbol = document.createElement("span");
    symbol.textContent = coin.symbol.toUpperCase();
    names.append(name, symbol);
    identity.append(img, names);

    const price = document.createElement("div");
    price.className = "num";
    price.textContent = money(coin.current_price);

    const change = document.createElement("div");
    const changeValue = coin.price_change_percentage_24h;
    change.className = `num ${changeValue >= 0 ? "up" : "down"}`;
    change.textContent = changeText(changeValue);

    const range = document.createElement("div");
    range.className = "muted";
    range.textContent = `${money(coin.low_24h)} – ${money(coin.high_24h)}`;

    const volume = document.createElement("div");
    volume.className = "num";
    volume.textContent = compact(coin.total_volume);

    row.append(identity, price, change, range, volume);
    marketEl.append(row);
  });
}

async function fetchMarket() {
  setStatus("Güncelleniyor");
  refreshBtn.disabled = true;

  try {
    const url = new URL("https://api.coingecko.com/api/v3/coins/markets");
    url.searchParams.set("vs_currency", "usd");
    url.searchParams.set("ids", COINS.join(","));
    url.searchParams.set("price_change_percentage", "24h");

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CoinGecko yanıtı ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Piyasa listesi boş döndü");
    }

    coins = data;
    clearError();
    const now = new Date();
    document.getElementById("updatedAt").textContent = now.toLocaleTimeString("tr-TR");
    setStatus("Canlı");
    render();
  } catch (error) {
    setStatus(coins.length ? "Son veri gösteriliyor" : "Bağlantı yok");
    showError(
      coins.length
        ? "Yeni veri alınamadı. Ekrandaki son başarılı sonuç duruyor."
        : "Piyasa verisine şu an ulaşılamıyor. Biraz sonra yeniden deneyin."
    );
    render();
    console.error(error);
  } finally {
    refreshBtn.disabled = false;
  }
}

searchInput.addEventListener("input", (event) => {
  query = event.target.value;
  render();
});

refreshBtn.addEventListener("click", fetchMarket);

render();
fetchMarket();
setInterval(fetchMarket, 30000);
