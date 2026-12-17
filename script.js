const itemProperties = ["isSmeltable", "isFuel"];
const factoryItemHolder = document.querySelectorAll(".itemHolder");
const mainInv = document.querySelector(".inv");
const factoriesHolder = document.querySelector(".factories");

class Item {
  constructor(name, quantity, isSmeltable, isFuel) {
    this.name = name;
    this.quantity = quantity;
    this.isSmeltable = isSmeltable;
    this.isFuel = isFuel;
  }
}

const items = {
  IronOre: new Item("Iron Ore", "0", "True", "False"),
  PigIron: new Item("Pig Iron", "0", "True", "False"),
  Coke: new Item("Coke", "0", "False", "True"),
};

let playerInv = {
  PersonalIronOre: { ...items.IronOre },
  PersonalPigIron: { ...items.PigIron },
  PersonalCoke: { ...items.Coke },
};

playerInv.PersonalIronOre.quantity = 20;
playerInv.PersonalCoke.quantity = 20;

class Factory {
  constructor(name, fuel, inputProperty, input, output, requiredFuel, ratio) {
    //If the factory doesn't have an specific property, just declare with ""
    this.name = name;
    this.fuel = fuel;
    this.inputProperty = inputProperty;
    this.input = input;
    this.output = output;
    this.requiredFuel = requiredFuel; //If theres an input of 4 IronOres(input), and it needs 1 Coke(fuel), then "1/4" requiredFuel
    this.ratio = ratio; //Input to output ratio. If 4 IronOres(input), and it outputs 1 PigIron(output), then "4/1" ratio
  }
}

let factoryNumberTag = 0;

const factories = {
  BlastFurnace: new Factory("BlastFurnace", "Coke", "isSmeltable"),
  BOF: new Factory("BOF", "Oxygen", "", "PigIron", "Steel", "1/1", "1/0.94"),
};

function renderFactory(factory) {
  let test = "";
  let topTitle = "";

  for (const [key, value] of Object.entries(factory)) {
    if (key === "name" && value !== "") {
      topTitle += `<h2 class="h2text">${value}</h2>`;
      continue;
    }
    if (key === "input" && value !== "") {
      test += `<div class="itemHolder">
          <p class="text3">Input</p>
          <button class="itemBtn2 ${factoryNumberTag} ${key}"></button>
          <p class="text2">0</p>
        </div>`;
      continue;
    }
    if (key === "fuel" && value !== "") {
      test += `<div class="itemHolder">
          <p class="text3">Fuel</p>
          <button class="itemBtn2 ${factoryNumberTag} ${key}"></button>
          <p class="text2">0</p>
        </div>`;
      continue;
    }
    if (key === "inputProperty" && value !== "") {
      test = test.replace(
        `${factoryNumberTag}`,
        `${factoryNumberTag} ${value}`,
      );
      continue;
    }
    if (key === "output" && value !== "") {
      test += `        <p class="text1">>>>>></p>
        <div class="itemHolder">
          <p class="text3">Output</p>
          <button class="itemBtn2 ${factoryNumberTag} ${key}"></button>
          <p class="text2">0</p>
        </div>`;
      continue;
    }
  }

  factoriesHolder.insertAdjacentHTML(
    "afterbegin",
    `    <div class="factoryHolder">
    ${topTitle}
     <div class="factoryInside">
     ${test}
    </div>
    </div>`,
  );

  btnsEventListeners();
  factoryNumberTag++;
}

function checkForLocalBtns() {
  const btns = document.querySelectorAll(
    `[class~="${factoryNumberTag}"].itemBtn2`
  );
  return btns;
}

function checkForBtns() {
  const btns = document.querySelectorAll(".itemBtn2");
  return btns;
}

function btnsEventListeners() {
  checkForLocalBtns().forEach((btn) => {
    btn.addEventListener("click", function () {
      inventoryPopup(btn);
    });
  });

  toggleListeners(checkForBtns());
}

function runFactory() {
  for (const data of Object.values(playerInv)) {
  }
}

function addItemsToFactory() {}

let isHovering = false;
let ListenersOn = true;

function inventoryPopup(btn) {
  console.log("RAN");
  if (!ListenersOn) {
    ListenersOn = true;
    isHovering = false;
    toggleListeners(checkForBtns());
    console.log("OFF");
  }

  if (isHovering) {
    ListenersOn = false;
    toggleListeners(checkForBtns());
    console.log("ON");
    return;
  }

  if (removeExistingInventoryPopups(btn)) return;

  console.log("CLICKED");
  displayInv(btn);
  if (checkExistingInventoryPopups()) ListenersOn = false;
  toggleListeners(checkForBtns());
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
    if (data.quantity === "0") {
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

function checkExistingInventoryPopups() {
  const popupInv = document.querySelector(".popupInv");

  if (popupInv) {
    return true;
  }

  return false;
}

function toggleListeners(btns) {
  btns.forEach((btn) => {
    if (ListenersOn) {
      btn.addEventListener("mouseover", mouseOver);
      btn.addEventListener("mouseout", mouseOut);
    } else {
      btn.removeEventListener("mouseover", mouseOver);
      btn.removeEventListener("mouseout", mouseOut);
    }
  });
}

function mouseOver(btn) {
  hoverInvDisplay(btn);
  isHovering = true;
}

function mouseOut(e) {
  let btn = e.currentTarget;

  removeExistingInventoryPopups(btn);
  isHovering = false;
}

function hoverInvDisplay(e) {
  let btn = e.currentTarget;

  displayInv(btn);
}

renderFactory(factories.BlastFurnace);
renderFactory(factories.BOF);
