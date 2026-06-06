const cartItems = [
  { id: 1, name: "Phone", price: 10.0, quantity: 2 },
  { id: 2, name: "Laptop", price: 20.0, quantity: 1 },
  { id: 3, name: "Tablet", price: 15.0, quantity: 3 },
];

const totalPrice = cartItems.reduce((subtotal, product) => {
  return subtotal + product.price * product.quantity;
}, 0);

// console.log(totalPrice);

const players = [
  { name: "Mohamed Salah", score: 10 },
  { name: "Harry Kane", score: 5 },
  { name: "Lionel Messi", score: 150 },
  { name: "Cristiano Ronaldo", score: 40 },
  { name: "Neymar Jr", score: 30 },
  { name: "Erling Haaland", score: 3 },
  { name: "Luis Suarez", score: 2 },
  { name: "Kevin De Bruyne", score: 1 },
  { name: "Kylian Mbappe", score: 20 },
  { name: "Sadio Mane", score: 150 },
];

const betPlayers = players.reduce((bestPlayer, player) => {
  if (bestPlayer.score > player.score) {
    return bestPlayer;
  } else {
    return player;
  }
}, players[0]);

console.log(betPlayers);
