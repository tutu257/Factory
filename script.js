class Factory {
  constructor() {
    //If the factory doesn't have an specific property, just declare with ""
    this.name;
    this.fuel;
    this.input;
    this.output;
    this.requiredFuel; //If theres an input of 4 IronOres(input), and it needs 1 Coke(fuel), then "1/4" requiredFuel
    this.ratio; //Input to output ratio. If 4 IronOres(input), and it outputs 1 PigIron(output), then "4/1" ratio
  }
}

const fac = new Factory("Smelter", "Coke", );

const menu = document.querySelector(".menu");

function factoryBuilder() {

}

function runFactory() {

}
