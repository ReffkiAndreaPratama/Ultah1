(function () {
  window.Components = window.Components || {};

  const SVGS = ["tulip.png"];

  window.Components.tulip = {
    overlay: true,

    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-tulip";

      const count = section.count || 50;
      for (let i = 0; i < count; i++) {
        const img = document.createElement("img");
        img.src = `img/${SVGS[i % SVGS.length]}`;
        img.alt = "tulip";
        img.style.width = "40px";
        img.style.height = "40px";
        img.style.position = "fixed";
        img.style.left = Math.random() * 80 + 10 + "%";
        img.style.top = "-100px";
        img.style.zIndex = "999";
        img.style.pointerEvents = "none";
        div.appendChild(img);
      }

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const imgs = el.querySelectorAll("img");
      imgs.forEach((img, index) => {
        const randomDelay = Math.random() * 0.5;
        const randomDuration = 2.5 + Math.random() * 1.5;
        tl.to(
          img,
          { top: window.innerHeight + 100, duration: randomDuration, ease: "none" },
          randomDelay
        );
      });
    },
  };
})();
