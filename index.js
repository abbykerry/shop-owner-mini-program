//discount on an item; costPrice * discountRate

const sellingPrice = 2000;
let discountRate = 0.1; // 10%
let discount = sellingPrice * discountRate;
console.log(discount);

let discountedAmount =sellingPrice- discount;
console.log(discountedAmount);

//profit after selling the Item; selling price(discountedAmount) - buying price
let buyingPrice = 1500;
const profit = discountedAmount - buyingPrice;
console.log(profit);

//loss if selling price (discountedAmount) is lower than the cost(buying price)

let loss = discountedAmount - buyingPrice;
if (discountedAmount < buyingPrice){
    console.log ('loss is:', loss);
}
else console.log(profit);



