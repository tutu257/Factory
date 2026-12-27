const itemProperties = ["isSmeltable", "isFuel"];
const factoryItemHolder = document.querySelectorAll(".itemHolder");
const mainInv = document.querySelector(".inv");
const factoriesHolder = document.querySelector(".factories");
const menu = document.querySelector(".menu");
const invBtn = document.querySelector(".invBtn");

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

class Factory {
  constructor(
    name = "",
    fuel = [],
    inputProperty = "",
    input = [],
    output = [],
    requiredFuel = "",
    ratio = "",
    facQuantity = 0,
  ) {
    this.name = name;
    this.fuel = fuel;
    this.inputProperty = inputProperty;
    this.input = input;
    this.output = output;
    this.requiredFuel = requiredFuel;
    this.ratio = ratio;
    this.facQuantity = 0;
  }
}

let factoryNumberTag = 0;

const factories = {
  BlastFurnace: new Factory(
    "Blast Furnace",
    ["Coke"],
    "isSmeltable",
    "",
    "",
    "1/1",
    "1/1",
  ),
  BOF: new Factory(
    "BOF",
    ["Oxygen"],
    "",
    [["PigIron"]],
    ["Steel"],
    "1/1",
    "1/0.94",
  ),
};

let playerInv = {
  factoriesInv: {
    PersonBlastFurnace: { ...factories.BlastFurnace },
    PersonalBOF: { ...factories.BOF },
  },
  itemsInv: {
    PersonalIronOre: { ...items.IronOre },
    PersonalPigIron: { ...items.PigIron },
    PersonalCoke: { ...items.Coke },
  },
};

playerInv.itemsInv.PersonalIronOre.quantity = 20;
playerInv.itemsInv.PersonalCoke.quantity = 20;

let isInvtoggled = false;

invBtn.addEventListener("click", () => {
  toggleInv();
});

function toggleInv() {
  let invSetup = "";

  if (!isInvtoggled) {
    for (const data of Object.values(playerInv.itemsInv)) {
      if (data.quantity === "0") {
        continue;
      }

      invSetup += `<div class="itemHolder">
      <button class="itemBtn">${data.name}</button>
      <p class="text2">${data.quantity}</p>
    </div>`;
    }

    for (const data of Object.values(playerInv.factoriesInv)) {
      if (data.facQuantity === 0) {
        continue;
      }

      invSetup += `<div class="itemHolder">
      <button class="itemBtn">${data.name}</button>
      <p class="text2">${data.facQuantity}</p>
    </div>`;
    }

    menu.insertAdjacentHTML(
      "afterbegin",
      `<div class="inv">
        <h2 class="h2text">INVENTORY</h2>
        <div class="invElements">
          ${invSetup}
        </div>
      </div>`,
    );
    isInvtoggled = true;
  } else {
    document.querySelector(".inv")?.remove();
    isInvtoggled = false;
    console.log(isInvtoggled);
  }
}

function renderFactory(factory) {
  let test = "";
  let topTitle = "";
  let isFuel = false;
  let isRequiredFuel = false;

  for (const [key, value] of Object.entries(factory)) {
    if (key === "name" && value !== "") {
      topTitle += `<h2 class="h2text">${value}</h2>`;
      continue;
    }
    if (key === "input" && value.length !== 0) {
      let holder = "";
      value.forEach((element) => {
        if (element.length !== 0) {
          element.forEach((nestedElement) => {
            if (holder === "") {
              holder += nestedElement;
            } else {
              holder += " ";
              holder += nestedElement;
            }
          });
          test += `<div class="itemHolder">
              <p class="text3">Input</p>
              <button class="itemBtn2 ${factoryNumberTag} ${key} ${holder}"></button>
              <p class="text2">0</p>
            </div>`;
          holder = "";
        }
      });
      continue;
    }
    if (key === "input" && value.length === 0) {
      test += `<div class="itemHolder">
            <p class="text3">Input</p>
            <button class="itemBtn2 ${factoryNumberTag} ${key}"></button>
            <p class="text2">0</p>
          </div>`;
    }
    if (key === "fuel" && value.length !== 0) {
      value.forEach((element) => {
        test += `<div class="itemHolder">
          <p class="text3">Fuel</p>
          <button class="itemBtn2 ${factoryNumberTag} ${key} ${element}"></button>
          <p class="text2">0</p>
        </div>`;
      });
      isFuel = true;

      continue;
    }
    if (isFuel === true && key === "requiredFuel" && value !== "") {
      isRequiredFuel = true;
    }
    if (key === "inputProperty" && value !== "") {
      test = test.replace(
        `${factoryNumberTag}`,
        `${factoryNumberTag} ${value}`,
      );
      continue;
    }
    if (key === "output" && value.length !== 0) {
      test += `<p class="text1">>>>>></p>`;
      value.forEach((element) => {
        test += `<div class="itemHolder">
          <p class="text3">Output</p>
          <button class="itemBtn2 ${factoryNumberTag} ${key} ${element}"></button>
          <p class="text2">0</p>
        </div>`;
      });
      continue;
    }
    if (key === "output" && value.length === 0) {
      test += `<p class="text1">>>>>></p>;
       <div class="itemHolder">
          <p class="text3">Output</p>
          <button class="itemBtn2 ${factoryNumberTag} ${key}"></button>
          <p class="text2">0</p>
        </div>`;
    }
  }

  if (isRequiredFuel === false) {
    return;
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
    `[class~="${factoryNumberTag}"].itemBtn2`,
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
  if (!ListenersOn) {
    ListenersOn = true;
    isHovering = false;
    toggleListeners(checkForBtns());
  }

  if (isHovering) {
    ListenersOn = false;
    toggleListeners(checkForBtns());
    return;
  }

  if (removeExistingInventoryPopups(btn)) return;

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
  let btnClassList = btn.classList;
  let blabla = true;

  let invSetup = "";
  for (const data of Object.values(playerInv.itemsInv)) {
    /* if (blabla) {
      console.log({
        classes: [...btn.classList],
        selectedClass: btnClassList[3],
        itemName: data.name,
        match: data.name === btnClassList[3],
      });
      blabla = false;

    } */

    if (data.quantity === "0") {
      continue;
    }
    /*     if (data.name === btnClassList[3]) {
      invSetup += `<div class="overlay"> </div>
      <div class="itemHolder">
      <button class="itemBtn">${data.name}</button>
      <p class="text2">${data.quantity}</p>
    </div>`;
      console.log("ACTIVE!");
      continue;
    } */

    invSetup += `<div class="itemHolder">
      <button class="itemBtn">${data.name}</button>
      <p class="text2">${data.quantity}</p>
    </div>`;
  }

  btn.insertAdjacentHTML(
    "beforeBegin",
    `<div class="popupInv">
      <h2 class="h2text">INVENTORY</h2>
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
