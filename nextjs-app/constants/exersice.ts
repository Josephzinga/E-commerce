const tx = [-500, 40, -380, 57, 66, 856];
// si tu veuc je peux le refaire avec le boucle for while for of
function analyseTransaction(trans: number[]) {
  const balance = trans.reduce((acc, tx) => acc + tx, 0);
  const dipositsCount = trans.filter((txf) => txf < 0);
  const lagestsWithdrawl = trans.reduce((acc, lag) => {
    return acc > lag ? lag : acc;
  }, 0);
  const absSortedDesc = trans;
  return { balance, dipositsCount, lagestsWithdrawl, absSortedDesc };
}

console.log(analyseTransaction(tx));
console.log(tx.sort((a, b) => a - b));

const products = [
  { id: 1, category: "tools", price: 12.5, qty: 4 },
  { id: 2, category: "food", price: 3.0, qty: 10 },
  { id: 3, category: "tools", price: 20.0, qty: 2 },
  { id: 4, category: "food", price: 5.0, qty: 3 },
];
const summuraziProducts = (product) => {
  const category = product;
  const byCategroies = category;
  return byCategroies;
};
console.log(summuraziProducts(products));
const category = products.map((p) => p.category);
console.log(category);
