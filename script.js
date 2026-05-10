let tops = JSON.parse(localStorage.getItem("tops")) || [];
let bottoms = JSON.parse(localStorage.getItem("bottoms")) || [];
let shoes = JSON.parse(localStorage.getItem("shoes")) || [];
let savedOutfits = JSON.parse(localStorage.getItem("savedOutfits")) || [];

function saveData() {
  localStorage.setItem("tops", JSON.stringify(tops));
  localStorage.setItem("bottoms", JSON.stringify(bottoms));
  localStorage.setItem("shoes", JSON.stringify(shoes));
  localStorage.setItem("savedOutfits", JSON.stringify(savedOutfits));
}

function addItem() {
  let input = document.getElementById("itemInput");
  let imageInput = document.getElementById("imageInput");

  let name = input.value.toLowerCase().trim();
  let file = imageInput.files[0];

  if (!name || !file) {
    alert("Add name and image");
    return;
  }

  let item = {
    name,
    image: URL.createObjectURL(file),
    color: detectColor(name)
  };

  if (name.includes("shirt") || name.includes("top")) {
    tops.push(item);
  } 
  else if (name.includes("jean") || name.includes("skirt") || name.includes("trouser")) {
    bottoms.push(item);
  } 
  else if (name.includes("shoe") || name.includes("boot") || name.includes("sneaker")) {
    shoes.push(item);
  } 
  else {
    alert("Use shirt / trouser / shoe in name");
    return;
  }

  saveData();
  renderCloset();

  input.value = "";
  imageInput.value = "";
}

function renderCloset() {
  let all = [...tops, ...bottoms, ...shoes];
  let closet = document.getElementById("closet");
  closet.innerHTML = "";

  all.forEach(item => {
    closet.innerHTML += `
      <li>
        <img src="${item.image}">
        <p>${item.name}</p>
      </li>
    `;
  });
}

function detectColor(text) {
  const colors = ["black","white","blue","red","green","yellow","grey","brown"];
  for (let c of colors) {
    if (text.includes(c)) return c;
  }
  return "unknown";
}

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* =========================
   🧠 OFFLINE AI ENGINE
========================= */

function generateOutfit() {
  if (!tops.length || !bottoms.length || !shoes.length) {
    document.getElementById("outfit").innerHTML =
      "Add more clothes first!";
    return;
  }

  document.getElementById("outfit").innerHTML =
    "🧠 StyleAI is thinking...";

  let best = null;
  let bestScore = -999;

  for (let i = 0; i < 40; i++) {
    let top = random(tops);
    let bottom = random(bottoms);
    let shoe = random(shoes);

    let score = 0;
    let reasons = [];

    if (top.color === bottom.color && top.color !== "unknown") {
      score += 3;
      reasons.push("Matching colors");
    }

    if (top.color === "black" || top.color === "white") {
      score += 2;
      reasons.push("Neutral top");
    }

    if (bottom.color === "black" || bottom.color === "white") {
      score += 2;
      reasons.push("Neutral bottom");
    }

    if (shoe.color === "black" || shoe.color === "white") {
      score += 2;
      reasons.push("Neutral shoes");
    }

    if (top.name.includes("shirt") && bottom.name.includes("jean")) {
      score += 2;
      reasons.push("Classic shirt + jeans combo");
    }

    if (shoe.name.includes("sneaker")) {
      score += 1;
      reasons.push("Casual sneaker balance");
    }

    score += Math.random() * 2;

    if (score > bestScore) {
      bestScore = score;
      best = { top, bottom, shoe, reasons };
    }
  }

  let rating = Math.min(10, Math.max(1, Math.round(bestScore)));

  document.getElementById("outfit").innerText = `
🧠 STYLE AI RESULT

👕 ${best.top.name}
👖 ${best.bottom.name}
👟 ${best.shoe.name}

⭐ Rating: ${rating}/10

💡 Why:
- ${best.reasons.join("\n- ")}

🧠 Tip: Balanced outfit based on color + style rules.
  `;
}

/* =========================
   ❤️ SAVE OUTFIT
========================= */

function saveOutfit() {
  savedOutfits.push(document.getElementById("outfit").innerText);
  saveData();
  renderSaved();
}

function renderSaved() {
  let box = document.getElementById("savedOutfits");
  box.innerHTML = "";

  savedOutfits.forEach(o => {
    box.innerHTML += `
      <div class="outfit-card">
        <pre>${o}</pre>
      </div>
    `;
  });
}

/* =========================
   📱 PWA SERVICE WORKER
========================= */

// FULL REPLACE VERSION (NOT SNIPPET)
window.addEventListener("load", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("service-worker.js")
      .then(() => console.log("PWA Installed: Service Worker Active"))
      .catch(err => console.log("SW Error:", err));
  }
});

/* INIT */
renderCloset();
renderSaved();