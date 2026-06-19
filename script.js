let health = 20;
let ap = 6;
let currentTurn = "You";
let activeProfile = "custom";

const championProfiles = {
  custom: {
    name: "Custom Champion",
    health: 20,
    ap: 6,
    attributes: {
      might: 3,
      speed: 3,
      resolve: 3,
      focus: 3,
      influence: 3
    }
  },

  selene: {
    name: "Selene",
    health: 15,
    ap: 3,
    attributes: {
      might: 1,
      speed: 4,
      resolve: 2,
      focus: 5,
      influence: 3
    }
  },

  mark: {
    name: "Mark",
    health: 18,
    ap: 2,
    attributes: {
      might: 5,
      speed: 2,
      resolve: 4,
      focus: 1,
      influence: 3
    }
  }
};

let attributes = { ...championProfiles.custom.attributes };

function setText(id, value) {
  document.getElementById(id).innerText = value;
}

function getActiveProfile() {
  return championProfiles[activeProfile];
}

function loadChampionProfile() {
  activeProfile = document.getElementById("championSelect").value;
  const profile = getActiveProfile();

  health = profile.health;
  ap = profile.ap;
  currentTurn = "You";
  attributes = { ...profile.attributes };

  updateDisplay();
  clearRoll();
}

function updateDisplay() {
  setText("health", health);
  setText("ap", ap);
  setText("turnText", "Turn: " + currentTurn);

  for (const attribute in attributes) {
    setText(attribute, attributes[attribute]);
  }
}

function clearRoll() {
  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");

  resultBox.classList.remove("nat20", "nat1");
  resultBox.innerText = "Tap an attribute to roll";
  formulaBox.innerText = "d20 + attribute = total";
}

function changeHealth(amount) {
  health += amount;
  if (health < 0) health = 0;
  setText("health", health);
}

function changeAP(amount) {
  ap += amount;
  if (ap < 0) ap = 0;
  setText("ap", ap);
}

function changeAttribute(attribute, amount) {
  attributes[attribute] += amount;

  if (attributes[attribute] < 0) {
    attributes[attribute] = 0;
  }

  setText(attribute, attributes[attribute]);
}

function rollAttribute(attribute) {
  const roll = Math.floor(Math.random() * 20) + 1;
  const bonus = attributes[attribute];
  const total = roll + bonus;
  const name = attribute.charAt(0).toUpperCase() + attribute.slice(1);

  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");

  resultBox.classList.remove("nat20", "nat1");

  if (roll === 20) {
    resultBox.classList.add("nat20");
    resultBox.innerText = "NAT 20! " + name + " Total: " + total;
  } else if (roll === 1) {
    resultBox.classList.add("nat1");
    resultBox.innerText = "NAT 1! " + name + " Total: " + total;
  } else {
    resultBox.innerText = name + " Total: " + total;
  }

  formulaBox.innerText = "d20 roll " + roll + " + " + name + " " + bonus + " = " + total;
}

function endTurn() {
  currentTurn = currentTurn === "You" ? "Opponent" : "You";
  setText("turnText", "Turn: " + currentTurn);
}

function resetGame() {
  const profile = getActiveProfile();

  health = profile.health;
  ap = profile.ap;
  currentTurn = "You";
  attributes = { ...profile.attributes };

  updateDisplay();
  clearRoll();
}

function newGame() {
  resetGame();
}

window.onload = function() {
  loadChampionProfile();
};
