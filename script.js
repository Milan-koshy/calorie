// Calorie lookup database (per 100 g, approximate)
const foodData = {
  // Vegetables
  "potato": 70,
  "sweet potato": 109,
  "carrot": 33,
  "tomato": 21,
  "cabbage": 25,
  "cauliflower": 30,
  "broccoli": 35,
  "spinach": 24,
  "onion": 43,
  "peas": 70,
  // Fruits
  "apple": 52,
  "banana": 89,
  "orange": 47,
  "grapes": 67,
  "mango": 70,
  // Grains / Pulses
  "rice": 130,
  "wheat flour": 341,
  "lentils": 116,
  "chickpeas": 128,
  // Dairy / Meat / Others
  "milk": 62,
  "egg": 155,
  "chicken": 165,
  "paneer": 265,
  "almonds": 579,
  "peanut butter": 588,
  "beef": 250,
  
}

// Handler for lookup
document.getElementById("lookup-btn").addEventListener("click", () => {
  const input = document.getElementById("food-input").value.trim().toLowerCase();
  const resultSection = document.getElementById("result-section");
  resultSection.innerHTML = "";

  if (!input) {
    alert("Please enter a food name.");
    return;
  }

  let found = null;
  for (const key of Object.keys(foodData)) {
    if (key.toLowerCase() === input) {
      found = { name: key, kcal: foodData[key] };
      break;
    }
  }

  if (found) {
    resultSection.innerHTML = `
      <div class="food-name">${found.name.charAt(0).toUpperCase() + found.name.slice(1)}</div>
      <div class="calories">≈ ${found.kcal} kcal per 100 g</div>
    `;
  } else {
    resultSection.innerHTML = `
      <div class="calories">Food not found in database. Try alternate name / spelling.</div>
    `;
  }

  document.getElementById("food-input").value = "";
});
