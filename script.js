// ---- DOM ----
const intro = document.getElementById("intro");
const letter = document.getElementById("letter");
const openLetter = document.getElementById("openLetter");
const letterWindow = document.getElementById("letterWindow");

const title = document.getElementById("letterTitle");
const dogImg = document.getElementById("dogImg");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const btnRow = document.getElementById("btnRow");
const finalText = document.getElementById("finalText");

// ---- Copy / Text ----
const noLines = [
  "Nope. Try again 😏",
  "Wrong choice 😉",
  "Be serious… it’s ‘Yes’ 😎",
  "I don’t remember offering a ‘No’ option 😈",
];

// ---- State ----
let yesScale = 1;
let noCount = 0;

// For smooth centering motion
let measured = false;
let deltaXToCenter = 0;

// ---- Open Letter ----
function open() {
  intro.style.display = "none";
  letter.style.display = "flex";
  setTimeout(() => letterWindow.classList.add("open"), 50);
}

openLetter.addEventListener("click", open);
openLetter.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") open();
});

// ---- Helpers ----
function shakeNo() {
  noBtn.classList.remove("shake");
  void noBtn.offsetWidth; // restart animation
  noBtn.classList.add("shake");
}

function measureShift() {
function measureShift() {
  // Temporarily ignore transforms to measure true positions
  const prevYes = yesBtn.style.transform;
  const prevNo = noBtn.style.transform;

  yesBtn.style.transform = "none";
  noBtn.style.transform = "none";

  const yesRect = yesBtn.getBoundingClientRect();
  const rowRect = btnRow.getBoundingClientRect();

  const yesCenterX = yesRect.left + yesRect.width / 2;
  const rowCenterX = rowRect.left + rowRect.width / 2;

  deltaXToCenter = rowCenterX - yesCenterX;

  // restore
  yesBtn.style.transform = prevYes;
  noBtn.style.transform = prevNo;

  measured = true;
}

}

// ---- NO Logic (one line per click, YES grows + slides center, NO fades behind) ----
function handleNo(e) {
  if (e) e.preventDefault();

  // avoid measuring before layout exists
  if (!measured) measureShift();

  // Exactly one step per press
  noCount = Math.min(noCount + 1, noLines.length);
  const idx = noCount - 1;

  // Update text (no skipping)
  title.textContent = noLines[idx];

  const steps = noLines.length;
  const p = steps === 1 ? 1 : (noCount - 1) / (steps - 1); // 0..1


  // YES grows
  yesScale = Math.min(yesScale * 1.18, 3.6);

  // YES slides toward center gradually
  const yesShift = deltaXToCenter * p;
  yesBtn.style.zIndex = "2";
  yesBtn.style.transform = `translateX(${yesShift}px) scale(${yesScale})`;

  // NO slides slightly under + fades each click
  noBtn.style.zIndex = "0";
  const noShift = -deltaXToCenter * p * 0.55;
  const noScale = 1 - p * 0.25;
  noBtn.style.transform = `translateX(${noShift}px) scale(${noScale})`;
  noBtn.style.opacity = `${1 - p * 0.85}`;

  // Shake effect each click
  shakeNo();

  // Final step: remove NO and keep YES centered
  if (noCount >= noLines.length) {
    noBtn.style.pointerEvents = "none";
    noBtn.style.opacity = "0";

    setTimeout(() => {
    noBtn.style.display = "none";
    btnRow.classList.add("only-yes");

    // Now that NO is gone, re-measure center and snap YES perfectly
    const rowRect = btnRow.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const rowCenterX = rowRect.left + rowRect.width / 2;
    const yesCenterX = yesRect.left + yesRect.width / 2;
    const fix = rowCenterX - yesCenterX;

    yesBtn.style.transform = `translateX(${fix}px) scale(${Math.min(yesScale, 3.6)})`;
    }, 220);

  }
}

// IMPORTANT: use ONLY pointerdown to avoid double-firing (mobile tap triggers click too)
noBtn.addEventListener("pointerdown", handleNo);

// ---- YES Logic ----
function handleYes(e) {
  if (e) e.preventDefault();

  title.textContent = "That’s my girl 😌💘";
  dogImg.src = "assets/dog_yes.gif";

  btnRow.style.display = "none";
  finalText.style.display = "block";
}

yesBtn.addEventListener("pointerdown", handleYes);
