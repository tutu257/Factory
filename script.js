const itemProperties = {isSmeltable, isFuel};

class Item {
  constructor() {
    this.name;
    this.quantity;
    this.itemProperties[0];
    this.itemProperties[1];
  }
}

const items = {
  IronOre: new Item("IronOre", "0", "True", "False"),
  PigIron: new Item("PigIron", "0", "True", "False"),
  Coke: new Item("Coke", "0", "False", "True")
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
  BlastFurnace: new Factory("BlastFurnace", "Coke", "isSmeltable", ),
  BOF: new Factory("BOF", "Oxygen", "", "PigIron", "Steel", "1/1", "1/0.94")
}

const BlastFurnace = new Factory("BlastFurnace", "Coke");

//inventory

const menu = document.querySelector(".menu");

function factoryBuilder() {
  factories.forEach((element) => {
    
  });
}

function runFactory(data) {
  data
}
