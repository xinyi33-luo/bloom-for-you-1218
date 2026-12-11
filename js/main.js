(() => {
  "use strict";

  const config = window.BLOOM_CONFIG;
  const byId = id => document.getElementById(id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const chapters = Array.from(document.querySelectorAll(".chapter"));
  const selected = new Set();
  const shelf = byId("flower-shelf");
  const blessing = byId("blessing");
  const basket = byId("basket-flowers");
  const envelope = byId("open-letter");

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function flowerImage(flower) {
    const image = element("img", "flower-image");
    image.alt = "";
    image.src = flower.image || "assets/images/flowers/" + flower.id + ".svg";
    image.addEventListener("error", () => { image.hidden = true; });
    return image;
  }

  function showChapter(index) {
    chapters.forEach((chapter, i) => { chapter.hidden = i !== index; });
    const number = "0" + (index + 1);
    byId("page-count").textContent = number + " / 04";
    byId("page-dots").setAttribute("aria-label", "第 " + (index + 1) + " 章，共 4 章");
    Array.from(byId("page-dots").children).forEach((dot, i) => {
      dot.classList.toggle("current", i === index);
    });
    chapters[index].querySelector("h1, h2").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function updateBasket() {
    byId("progress").textContent = selected.size + "/" + config.flowers.length;
    byId("go-wrap").hidden = selected.size !== config.flowers.length;
  }

  function selectFlower(flower, button) {
    blessing.replaceChildren(element("strong", "", flower.name + " · " + flower.meaning), element("p", "", flower.wish));
    if (selected.has(flower.id)) return;
    selected.add(flower.id);
    button.setAttribute("aria-pressed", "true");
    const image = flowerImage(flower);
    basket.append(image);
    updateBasket();
    if (reducedMotion.matches || !image.animate) return;
    const from = button.querySelector(".flower-portrait").getBoundingClientRect();
    const to = image.getBoundingClientRect();
    image.animate([
      { opacity: 0.65, transform: "translate(" + (from.left + (from.width - to.width) / 2 - to.left) + "px," + (from.top - to.top) + "px) scale(1.5)" },
      { opacity: 1, transform: "translate(0,0) scale(1)" }
    ], { duration: 680, easing: "cubic-bezier(.22,.8,.3,1)" });
  }

  function bouquet(container, interactive) {
    const arrangement = element("div", "bouquet" + (interactive ? "" : " wrapped"));
    const blooms = element("div", "bouquet-blooms");
    blooms.setAttribute("aria-hidden", "true");
    config.flowers.forEach((flower, index) => {
      const stem = element("span", "bouquet-stem");
      stem.style.setProperty("--delay", (index * 110) + "ms");
      stem.append(flowerImage(flower));
      blooms.append(stem);
    });
    const bow = element(interactive ? "button" : "span", "ribbon");
    if (interactive) {
      bow.type = "button";
      bow.setAttribute("aria-label", config.tieRibbon);
      bow.addEventListener("click", wrapBouquet);
    } else {
      bow.setAttribute("aria-hidden", "true");
    }
    bow.append(element("i"), element("i"), element("i"));
    const tag = element("span", "gift-tag", config.giftTag);
    tag.hidden = interactive;
    arrangement.append(blooms, element("div", "paper-wrap"), bow, tag);
    container.replaceChildren(arrangement);
  }

  function wrapBouquet() {
    const arrangement = byId("wrapping-bouquet").firstElementChild;
    if (arrangement.classList.contains("wrapped")) return;
    arrangement.classList.add("wrapped");
    arrangement.querySelector(".gift-tag").hidden = false;
    byId("tie-ribbon").hidden = true;
    byId("go-letter").hidden = false;
    byId("go-letter").focus({ preventScroll: true });
    arrangement.querySelector("button").disabled = true;
  }

  document.querySelectorAll("[data-copy]").forEach(node => {
    node.textContent = node.dataset.copy.split(".").reduce((value, key) => value[key], config);
  });
  document.title = config.name;
  config.notice.forEach(line => byId("notice-lines").append(element("p", "", line)));
  config.letter.paragraphs.forEach(line => byId("letter-body").append(element("p", "", line)));
  const storefront = byId("storefront");
  storefront.addEventListener("error", () => { storefront.hidden = true; });
  storefront.src = config.storefront;

  config.flowers.forEach(flower => {
    const button = element("button", "flower-choice");
    const portrait = element("span", "flower-portrait");
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    portrait.append(flowerImage(flower), element("span", "picked", "✓"));
    button.append(portrait, element("span", "flower-name", flower.name), element("span", "meaning", flower.meaning));
    button.addEventListener("click", () => selectFlower(flower, button));
    shelf.append(button);
    byId("final-flowers").append(flowerImage(flower));
  });

  function openShop() {
    if (chapters[0].classList.contains("opening")) return;
    chapters[0].classList.add("opening");
    window.setTimeout(() => showChapter(1), reducedMotion.matches ? 0 : 550);
  }

  byId("open-shop").addEventListener("click", openShop);
  document.querySelector(".door-hotspot").addEventListener("click", openShop);
  byId("go-wrap").addEventListener("click", () => {
    byId("tie-ribbon").hidden = false;
    byId("go-letter").hidden = true;
    bouquet(byId("wrapping-bouquet"), true);
    showChapter(2);
  });
  byId("tie-ribbon").addEventListener("click", wrapBouquet);
  byId("go-letter").addEventListener("click", () => showChapter(3));
  envelope.addEventListener("click", () => {
    if (envelope.getAttribute("aria-expanded") === "true") return;
    envelope.setAttribute("aria-expanded", "true");
    window.setTimeout(() => {
      envelope.hidden = true;
      byId("letter").hidden = false;
      bouquet(byId("final-bouquet"), false);
      byId("finale").hidden = false;
      byId("letter").focus({ preventScroll: true });
    }, reducedMotion.matches ? 0 : 430);
  });
  byId("restart").addEventListener("click", () => {
    selected.clear();
    shelf.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", "false"));
    blessing.replaceChildren();
    basket.replaceChildren();
    updateBasket();
    envelope.hidden = false;
    envelope.setAttribute("aria-expanded", "false");
    byId("letter").hidden = true;
    byId("finale").hidden = true;
    chapters[0].classList.remove("opening");
    showChapter(0);
  });
  updateBasket();
  byId("page-dots").firstElementChild.classList.add("current");

  if (config.music) {
    const audio = new Audio(config.music);
    const music = byId("music");
    audio.preload = "none";
    audio.loop = true;
    music.hidden = false;
    audio.addEventListener("error", () => { music.hidden = true; });
    music.addEventListener("click", async () => {
      if (!audio.paused) {
        audio.pause();
        return;
      }
      try {
        await audio.play();
      } catch {
        byId("music-status").textContent = "音乐暂时无法播放。";
      }
    });
    for (const event of ["play", "pause"]) {
      audio.addEventListener(event, () => {
        music.setAttribute("aria-pressed", String(!audio.paused));
        music.setAttribute("aria-label", audio.paused ? "播放音乐" : "暂停音乐");
        music.textContent = audio.paused ? "♫" : "Ⅱ";
      });
    }
  }
})();
