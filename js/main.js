(function () {
  const grid = document.getElementById("project-grid");
  const emptyMsg = document.getElementById("empty-msg");
  const chips = document.querySelectorAll(".chip");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector("img");

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
  }
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.hidden = true;
  });

  function card(p) {
    const c = el("article", "card");
    if (p.images && p.images.length) {
      const cover = el("img", "card-cover");
      cover.src = p.images[0];
      cover.alt = "Aperçu de " + p.title;
      cover.loading = "lazy";
      cover.addEventListener("click", () => openLightbox(p.images[0], cover.alt));
      c.appendChild(cover);
    }
    const body = el("div", "card-body");
    if (p.kind) body.appendChild(el("span", "kind", p.kind));
    body.appendChild(el("h3", "", p.title));
    body.appendChild(el("p", "", p.description));

    if (p.tags && p.tags.length) {
      const tags = el("div", "tags");
      p.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
      body.appendChild(tags);
    }
    if (p.images && p.images.length > 1) {
      const thumbs = el("div", "thumbs");
      p.images.forEach((src, i) => {
        const im = el("img");
        im.src = src;
        im.alt = p.title + " – capture " + (i + 1);
        im.loading = "lazy";
        im.addEventListener("click", () => openLightbox(src, im.alt));
        thumbs.appendChild(im);
      });
      body.appendChild(thumbs);
    }
    if (p.links && p.links.length) {
      const links = el("div", "links");
      p.links.forEach((l) => {
        const a = el("a", "", l.label + " →");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        links.appendChild(a);
      });
      body.appendChild(links);
    }
    c.appendChild(body);
    return c;
  }

  function render(filter) {
    grid.replaceChildren();
    const list = PROJECTS.filter((p) => filter === "all" || p.category === filter);
    list.forEach((p) => grid.appendChild(card(p)));
    emptyMsg.hidden = list.length > 0;
    emptyMsg.textContent = EMPTY_MESSAGES[filter] || EMPTY_MESSAGES.all;
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      render(chip.dataset.filter);
    })
  );

  const skills = document.getElementById("skills");
  Object.entries(SKILLS).forEach(([group, items]) => {
    const g = el("div", "skill-group");
    g.appendChild(el("h3", "", group));
    const tags = el("div", "tags");
    items.forEach((s) => tags.appendChild(el("span", "tag", s)));
    g.appendChild(tags);
    skills.appendChild(g);
  });

  document.getElementById("github-link").href = PROFILE.githubUrl;
  document.getElementById("year").textContent = new Date().getFullYear();
  render("all");
})();
