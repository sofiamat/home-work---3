const playersList = document.querySelectorAll(".player__item");

console.log(playersList);

const onEntry = (entries, observer) => {
  entries.forEach((entry) => {
    const item = entry.target;
    if (!entry.isIntersecting) {
      item.classList.remove("show");
    } else {
      item.classList.add("show");

      const img = item.querySelector("[data-src]");
      const update = img.dataset.src;
      img.src = update;
    }
  });
};

const observer = new IntersectionObserver(onEntry, { threshold: 0.5 });

playersList.forEach((item) => {
  observer.observe(item);
});

//bonus?

const playersDiv = document.querySelector(".player__div");

const handleImgClick = (event) => {
  const img = document.querySelector("[data-src]");
  const target = event.target;
  if (target.tagName === "IMG") {
    // console.log(target.src);
    navigator.clipboard.writeText(target.src);
  }
};

playersDiv.addEventListener("click", handleImgClick);
