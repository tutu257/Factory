class Factory {
  constructor() {
    //If the factory doesn't have an specific property, just declare with ""
    this.name;
    this.fuel;
    this.inputProperty;
    this.output;
    this.requiredFuel; //If theres an input of 4 IronOres(input), and it needs 1 Coke(fuel), then "1/4" requiredFuel
    this.ratio; //Input to output ratio. If 4 IronOres(input), and it outputs 1 PigIron(output), then "4/1" ratio
  }
}

const BlastFurnace = new Factory("BlastFurnace", "Coke");

//inventory

class Item {
  constructor() {
    this.name;
    this.quantity;
    this.isSmeltable;
    this.isFuel;
  }
}

let items = {
  IronOre: new Item("IronOre", "0", "True", "False"),
  Coke: new Item("Coke", "0", "False", "True")
};

const menu = document.querySelector(".menu");

function factoryBuilder() {}

function runFactory() {}
