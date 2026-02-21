const input = document.querySelector(".searchInput");

const phrases = [
  "Search: C++ vectors...",
  "Search: DSA graphs...",
  "Search: Big-O notation...",
];

let i = 0;
let j = 0;
let timer = null;
let running = true;

function typePlaceholder() {
  if (!running) return;

  input.placeholder = phrases[i].slice(0, j++);

  if (j > phrases[i].length) {
    j = 0;
    i = (i + 1) % phrases.length;
    timer = setTimeout(typePlaceholder, 1000);
  } else {
    timer = setTimeout(typePlaceholder, 50);
  }
}

typePlaceholder();

input.addEventListener("focus", () => {
  running = false;
  clearTimeout(timer);
});

input.addEventListener("blur", () => {
  running = true;
  typePlaceholder();
});
