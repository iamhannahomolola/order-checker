const prompt = require("prompt-sync")();

const menu = [
    {name: "Coffee Americano", Price: 8000},
    {name: "Coffee Espresso", Price: 7000},
    {name: "Coffee Cappuccino",Price: 6000}
]

for ( let i=0; i < menu.length; i++){
    let quantity = parseInt(prompt('How many ${menu[i].name} do you want?: '));
    let totalcost = quantity * menu[i].Price;

    console.log('Total cost for ${menu[i].name}: #${totalcost}');
}