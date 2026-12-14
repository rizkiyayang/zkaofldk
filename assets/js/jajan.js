import { jajanCollections } from "/data/jajan-products.js?v=20261214-minimal1";

function createPicture(image, index) {
  const picture = document.createElement("picture");

  if (image.avif) {
    const source = document.createElement("source");
    source.type = "image/avif";
    source.srcset = image.avif;
    picture.appendChild(source);
  }

  if (image.webp) {
    const source = document.createElement("source");
    source.type = "image/webp";
    source.srcset = image.webp;
    picture.appendChild(source);
  }

  const img = document.createElement("img");
  img.src = image.fallback || image.webp || image.avif;
  img.alt = image.alt || "";
  img.loading = index === 0 ? "eager" : "lazy";
  img.decoding = "async";
  img.fetchPriority = index === 0 ? "high" : "auto";
  img.style.objectPosition = image.objectPosition || "center";
  if (image.width) img.width = image.width;
  if (image.height) img.height = image.height;
  picture.appendChild(img);

  return picture;
}

function createShopHint(isAffiliate) {
  const action = document.createElement("div");
  action.className = "snack-card-action";

  const label = document.createElement("span");
  label.textContent = isAffiliate ? "Lihat di Shopee" : "Lihat produk";

  const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  arrow.setAttribute("class", "snack-card-arrow");
  arrow.setAttribute("viewBox", "0 0 20 20");
  arrow.setAttribute("aria-hidden", "true");
  arrow.innerHTML = '<path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>';
  action.append(label, arrow);
  return action;
}

function renderJajanan() {
  const container = document.getElementById("jajanGrid");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  jajanCollections.jajanFavorites.forEach((item, index) => {
    const card = document.createElement("a");
    card.className = "affiliate-card snack-card";
    card.href = item.url;
    card.target = "_blank";
    card.rel = item.affiliate
      ? "noopener noreferrer sponsored"
      : "noopener noreferrer";
    card.setAttribute(
      "aria-label",
      item.affiliate
        ? `Lihat ${item.name} di Shopee. ${item.description}`
        : `${item.name}. ${item.description}`
    );

    const imageWrap = document.createElement("div");
    imageWrap.className = "affiliate-image-wrap";
    imageWrap.appendChild(createPicture(item.image, index));

    const info = document.createElement("div");
    info.className = "affiliate-info";

    const name = document.createElement("div");
    name.className = "affiliate-name";
    name.textContent = item.name;

    const description = document.createElement("div");
    description.className = "affiliate-sub";
    description.textContent = item.description;

    info.append(name, description, createShopHint(item.affiliate));
    card.append(imageWrap, info);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

renderJajanan();
