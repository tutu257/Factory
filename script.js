const itemProperties = ["isSmeltable", "isFuel"];
const factoryItemBtn = document.querySelectorAll(".itemBtn2");
const factoryItemHolder = document.querySelectorAll(".itemHolder");
const mainInv = document.querySelector(".inv");

class Item {
  constructor(name, quantity, isSmeltable, isFuel) {
    this.name = name;
    this.quantity = quantity;
    this.isSmeltable = isSmeltable;
    this.isFuel = isFuel;
  }
}

const items = {
  IronOre: new Item("Iron Ore", 0, true, false),
  PigIron: new Item("Pig Iron", 0, true, false),
  Coke: new Item("Coke", 0, false, true),
};

let playerInv = {
  PersonalIronOre: { ...items.IronOre },
  PersonalPigIron: { ...items.PigIron },
};

class Factory {
  constructor(
    name,
    fuel = "",
    inputProperty = "",
    input = "",
    output = "",
    requiredFuel = "",
    ratio = "",
  ) {
    this.name = name;
    this.fuel = fuel;
    this.inputProperty = inputProperty;
    this.input = input;
    this.output = output;
    this.requiredFuel = requiredFuel;
    this.ratio = ratio;
  }
}

const factories = {
  BlastFurnace: new Factory("BlastFurnace", "Coke", "isSmeltable"),
  BOF: new Factory("BOF", "Oxygen", "", "PigIron", "Steel", "1/1", "1/0.94"),
};

function factoryBuilder() {}

function runFactory(data) {
  data;
}

// =====================================
// INVENTORY POPUP EVENT SYSTEM
// =====================================

let popupTimeout;
let activePopupBtn = null;
let isPopupPinned = false;

factoryItemBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    inventoryPopup(btn);
  });

  btn.addEventListener("mouseenter", mouseOverBtn);
  btn.addEventListener("mouseleave", mouseOutBtn);
});

function inventoryPopup(btn) {
  clearTimeout(popupTimeout);

  // Clicking the same button closes its pinned popup
  if (activePopupBtn === btn && isPopupPinned) {
    document.querySelector(".popupInv")?.remove();

    activePopupBtn = null;
    isPopupPinned = false;
    return;
  }

  // Remove any previously displayed popup
  document.querySelector(".popupInv")?.remove();

  activePopupBtn = btn;
  isPopupPinned = true;

  displayInv(btn);
}

function removeExistingInventoryPopups(btn) {
  const popInvChild = btn.parentElement.querySelector(".popupInv");

  if (popInvChild) {
    popInvChild.remove();
    return true;
  }

  document.querySelector(".popupInv")?.remove();
  return false;
}

function displayInv(btn) {
  let invSetup = "";

  for (const data of Object.values(playerInv)) {
    if (data.quantity === 0) {
      continue;
    }

    invSetup += `<div class="itemHolder">
      <button class="itemBtn">${data.name}</button>
      <p class="text2">${data.quantity}</p>
    </div>`;
  }

  btn.insertAdjacentHTML(
    "beforeBegin",
    `<div class="popupInv">
      <h2 class="h2text">Inventory</h2>
      <div class="invElements">
        ${invSetup}
      </div>
    </div>`,
  );
}

// =====================================
// HOVER EVENTS
// =====================================

function mouseOverBtn(e) {
  const btn = e.currentTarget;

  clearTimeout(popupTimeout);

  // Don't replace a popup opened by clicking
  if (isPopupPinned) return;

  // Don't recreate an existing popup for this button
  if (activePopupBtn === btn) return;

  document.querySelector(".popupInv")?.remove();

  activePopupBtn = btn;
  displayInv(btn);
}

function mouseOutBtn(e) {
  clearTimeout(popupTimeout);

  popupTimeout = setTimeout(() => {
    const popup = document.querySelector(".popupInv");

    // Keep clicked popups open
    if (isPopupPinned) return;

    // Keep popup if cursor is hovering over it
    if (popup?.matches(":hover")) return;

    // Remove popup when cursor leaves both elements
    popup?.remove();

    activePopupBtn = null;
  }, 50);
}
