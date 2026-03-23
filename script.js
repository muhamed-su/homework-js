let amount = parseFloat(prompt("Введите сумму покупки:"));

let discount = 0;

if (amount < 100) {
    discount = 0;
} else if (amount >= 100 && amount < 500) {
    discount = 0.05;
} else if (amount >= 500 && amount < 1000) {
    discount = 0.10;
} else {
    discount = 0.15;
}

let discountAmount = amount * discount;
let finalPrice = amount - discountAmount;

console.log("Скидка: " + (discount * 100) + "%");
console.log("Сумма скидки: $" + discountAmount.toFixed(2));
console.log("Итоговая сумма: $" + finalPrice.toFixed(2));