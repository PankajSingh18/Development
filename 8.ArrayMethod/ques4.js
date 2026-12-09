const users = [
  {
    name: "Alice",
    orders: [
      { amount: 100, status: "delivered" },
      { amount: 50, status: "pending" },
      { amount: 200, status: "delivered" },
    ],
  },
  {
    name: "Bob",
    orders: [
      { amount: 120, status: "cancelled" },
      { amount: 80, status: "delivered" },
    ],
  },
];
//Question1: You have an array of user objects. Each user has a name and an array of orders (with amount and status). Return a new array of users, keeping only the "delivered" orders, and calculating the total delivered amount for each user.
let user = users.map((item) => {
  let obj = {
    name: item.name,
    deliveredOrders: item.orders.filter((ob) => {
      if (ob.status == "delivered") {
        return true;
      }
    }).length,

    totalDeliveredAmount: item.orders.reduce((acc, curr) => {
      if (curr.status == "delivered") {
        return acc + curr.amount;
      }
      return acc;
    }, 0),
  };
  return obj;
});
console.log(user);
