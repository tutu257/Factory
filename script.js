const itemProperties = ["isSmeltable", "isFuel"];
const factoryItemBtn = document.querySelectorAll(".itemBtn2");
const factoryItemHolder = document.querySelectorAll(".itemHolder");

class Item {
  constructor() {
    this.name;
    this.quantity;
    this.isSmeltable;
    this.isFuel;
  }
}

const items = {
  IronOre: new Item("IronOre", "0", "True", "False"),
  PigIron: new Item("PigIron", "0", "True", "False"),
  Coke: new Item("Coke", "0", "False", "True"),
};

class Factory {
  constructor() {
    //If the factory doesn't have an specific property, just declare with ""
    this.name;
    this.fuel;
    this.inputProperty; //For example, takes only isSmeltable items for input
    this.input;
    this.output;
    this.requiredFuel; //If theres an input of 4 IronOres(input), and it needs 1 Coke(fuel), then "1/4" requiredFuel
    this.ratio; //Input to output ratio. If 4 IronOres(input), and it outputs 1 PigIron(output), then "4/1" ratio
  }
}

const factories = {
  BlastFurnace: new Factory("BlastFurnace", "Coke", "isSmeltable"),
  BOF: new Factory("BOF", "Oxygen", "", "PigIron", "Steel", "1/1", "1/0.94"),
};

function factoryBuilder() {
  factories.forEach((element) => {});
}

function runFactory(data) {
  data;
}

factoryItemBtn.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    popupInventoy(btn);
  });
});

function popupInventoy(btn) {
  try {
    let popInvChild = btn.parentElement.querySelector(".popupInv");
    popInvChild.remove();
    return;
  } catch (error) {
    console.log("Not Found2");
  }

  try {
    let popupInv = document.querySelector(".popupInv");
    popupInv.remove();
  } catch (error) {
    console.log("Not Found");
  }

  btn.insertAdjacentHTML(
    "beforeBegin",
    `<div class="popupInv">
            <h2 class="h2text">Inventory</h2>
            <div class="itemHolder">
              <button class="itemBtn">Iron Ore</button>
              <p class="text2">0</p>
            </div>
            <div class="itemHolder">
              <button class="itemBtn">Pig Iron</button>
              <p class="text2">0</p>
            </div>
            <div class="itemHolder">
              <button class="itemBtn">Coke</button>
              <p class="text2">0</p>
            </div>
  </div>`,
  );
}
