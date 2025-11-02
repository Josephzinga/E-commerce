const tx = [-500, 40, -380, 57, 66, 856];

// si tu veuc je peux le refaire avec le boucle for while for of
function analyseTransaction(trans) {
  const balance = trans.reduce((acc, tx) => acc + tx, 0);
  const dipositsCount = trans.filter((txf) => txf < 0);
  const lagestsWithdrawl = trans.reduce((acc, lag) => {
    return acc > lag ? lag : acc;
  }, 0);
  const absvalue = trans.map((tx) => Math.abs(tx));
  const absSortedDesc = absvalue.sort((a, b) => b - a);
  return { balance, dipositsCount, lagestsWithdrawl, absSortedDesc };
}

console.log(analyseTransaction(tx));

const products = [
  { id: 1, category: "tools", price: 12.5, qty: 4 },
  { id: 2, category: "food", price: 3.0, qty: 10 },
  { id: 3, category: "tools", price: 20.0, qty: 2 },
  { id: 4, category: "food", price: 5.0, qty: 3 },
  { id: 5, category: "bascket", price: 5.0, qty: 3 },
];
const summuraziProducts = (product) => {
  const total = product.reduce((acc, item) => {
    return acc + item.price * item.qty;
  }, 0);

  const categoryName = product.map((p) => p.category);
  let category = [];

  console.log(category);
  return { total, categoryName };
};
console.log(summuraziProducts(products));
const nom = ["joseph", "nathan", "momo", "joseph"];
let nameIclude = [];

const inclu = nom.includes();
console.log(nameIclude);
