const array = [
  {name: 'iPhone', price: 5000, quantity:2 },
  {name: 'MacBook Pro', price: 20000, quantity:1 },
  {name: 'Magic Mouse', price: 1001, quantity:5 },
];

// .find & .findIndex
const find = array.find((product) => product.price === 1000);
const findIndex = array.findIndex((product) => product.name.startsWith('Mag'));

// .some & .every

const some = array.some((product) => product.price > 1000);

const every = array.every((product) => product.price > 1000);

//.map

const map = array.map((product) => ({ ...product, subTotal: product.quantity * product.price }));

// .filter

const filter = array.filter((product) => product.quantity > 1);

// .reduce

const reduce = array.reduce((accumulator, product) => {
  return accumulator + (product.price * product.quantity);
}, -35000);

console.log({reduce});
