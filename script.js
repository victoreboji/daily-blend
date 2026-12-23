const ingredients = [
  "Oat flour",
  "Whey protein isolate",
  "Caramel powder",
  "Sea salt"
];

console.log(ingredients);
console.log(ingredients[0]);
console.log(ingredients.length);
console.log(ingredients[ingredients.length - 1]);

ingredients[0] = "Whole grain oat flour";
console.log(ingredients[0]);

ingredients.push("Cocoa powder");
console.log(ingredients.length);

const removedIngredient = ingredients.pop();

console.log(removedIngredient);
console.log(ingredients.length);
const hasWhey = ingredients.includes("Whey protein isolate");
console.log(hasWhey);

console.log(ingredients.includes("whey protein isolate"));
console.log(ingredients.indexOf("Caramel powder"));
console.log(ingredients.indexOf("Cocoa powder"));

const ingredientList = ingredients.join(", ");
console.log(ingredientList);
console.log(ingredientList.length);

const firstTwoIngredients = ingredients.slice(0, 2);
console.log(firstTwoIngredients);

ingredients.slice(1, 3);

const removedFirstIngredient = ingredients.shift();

console.log(removedFirstIngredient);
console.log(ingredients.length);
ingredients.unshift("Whole grain oat flour");
console.log(ingredients.length);

const [firstIngredient, secondIngredient] = ingredients;

console.log(firstIngredient);
console.log(secondIngredient);
const [mainIngredient] = ingredients;
console.log(mainIngredient);
const [primaryIngredient, ...otherIngredients] = ingredients;
console.log(otherIngredients[0]);

const ingredientsCopy = [...ingredients];
console.log(ingredientsCopy);

 ingredientsCopy.push("Cocoa powder");

console.log(ingredientsCopy.length);
console.log(ingredients.length);     

const chocolateBlend = [...ingredients, "Cocoa powder"];
console.log(chocolateBlend[4]);     
console.log(chocolateBlend.length);

const dailyBlendProduct={
  name:"Caramel Oat",
  price:38,
  servings:30,
  isDemo:true
};
console.log(dailyBlendProduct.price);
console.log(dailyBlendProduct.name);
console.log(dailyBlendProduct["price"]);
console.log(dailyBlendProduct["servings"]);

const name = "price";
console.log(dailyBlendProduct[name]);

const selectedProperty= "servings";
console.log(dailyBlendProduct[selectedProperty]);

dailyBlendProduct.price = 45;
console.log(dailyBlendProduct.price);

dailyBlendProduct.currency = "USD";
console.log(dailyBlendProduct.currency);

delete dailyBlendProduct.currency;
console.log(dailyBlendProduct.currency);

console.log(Object.hasOwn(dailyBlendProduct, "price"));
console.log(Object.hasOwn(dailyBlendProduct, "currency"));

dailyBlendProduct.nutrition = {
  protein: 22,
  calories: 110
};
console.log(dailyBlendProduct.nutrition.protein);
console.log(dailyBlendProduct.nutrition.calories)

dailyBlendProduct.allergens = ["Milk", "Oats"];
console.log(dailyBlendProduct.allergens[0])
console.log(dailyBlendProduct.allergens.length)
console.log(dailyBlendProduct.allergens.includes("Milk"))

const {price:productPrice, name: productName}=dailyBlendProduct;
console.log(productName,productPrice);

dailyBlendProduct.price = 50;
console.log(dailyBlendProduct.price); 
console.log(productPrice);

const { servings: servingCount } = dailyBlendProduct;
dailyBlendProduct.servings = 25;

console.log(servingCount);
console.log(dailyBlendProduct.servings);

const vanillaProduct = {
  ...dailyBlendProduct,
  name: "Vanilla Oat",
  nutrition: { ...dailyBlendProduct.nutrition }
};

vanillaProduct.nutrition.protein = 26;

console.log(vanillaProduct.nutrition.protein);
console.log(dailyBlendProduct.nutrition.protein);
console.log(dailyBlendProduct.supplier?.city);

dailyBlendProduct.supplier={
  city: "Austin",
  country: "USA"
};
console.log(dailyBlendProduct.supplier.city);
console.log(dailyBlendProduct.supplier?.country);

const productJSON=JSON.stringify(dailyBlendProduct);
console.log(productJSON);

const restoredProduct=JSON.parse(productJSON);
console.log(restoredProduct.name);

dailyBlendProduct.getPricePerServing = function () {
  return this.price / this.servings;
};
console.log(dailyBlendProduct.getPricePerServing());

dailyBlendProduct.price = 38;
dailyBlendProduct.servings = 30;

console.log(dailyBlendProduct.getPricePerServing());

dailyBlendProduct.getTotalProtein = function () {
  return this.nutrition.protein * this.servings;
};

console.log(dailyBlendProduct.getTotalProtein());

const burgerOrder = {
  price: 7,
  quantity: 3
};
burgerOrder.getTotalCost= function () {
  return this.price*this.quantity;
};
console.log(burgerOrder.getTotalCost());

const shakeOrder={
  flavor: "Vanilla",
  price: 5,
  quantity: 4
};
shakeOrder.getTotalCost=function (){
  return this.price*this.quantity;
};
console.log(shakeOrder.getTotalCost());

shakeOrder.quantity = 2;
console.log(shakeOrder.getTotalCost());


const orderCopy = {
  ...shakeOrder,
  flavor:"Chocolate"
};
console.log(orderCopy.flavor);

const tubEstimate = document.querySelector("#tub-estimate");

if (tubEstimate) {
  const tubQuantity = tubEstimate.querySelector("#tub-quantity");
  const tubTotal = tubEstimate.querySelector("#tub-total");
  const pricePerTub = Number(tubEstimate.dataset.price);
  const servingsPerTub = Number(tubEstimate.dataset.servings);
  const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

  function updateTubEstimate() {
    const tubs = Number(tubQuantity.value);
    const price = dollars.format(tubs * pricePerTub);
    const servings = tubs * servingsPerTub;
    tubTotal.textContent = `Estimated total: ${price} · ${servings} servings`;
  }

  tubQuantity.addEventListener("change", updateTubEstimate);
  updateTubEstimate();
  tubEstimate.hidden = false;
}
