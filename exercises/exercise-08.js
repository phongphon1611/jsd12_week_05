// Exercise 8 — Refactor
// ---------------------
// GOAL: The if...else below works correctly. Rewrite it as a single ternary
//       expression that assigns the value to shippingLabel.
// Hint: you only need one line to replace the entire if...else block.

//const cartTotal = 1200;
//let shippingLabel;

//if (cartTotal >= 1000) {
//  shippingLabel = "FREE";
//} else {
//  shippingLabel = "$9.99";

//console.log("Shipping: " + shippingLabel);
const cartTotal = 1200;
let shippingLabel = cartTotal >= 1000 ? "FREE" : "$9.99";
console.log("Shipping: " + shippingLabel);
// Refactor: โจทย์บอกให้ refactor โค้ด if...else ให้เป็น ternary expression โดยใช้เงื่อนไข cartTotal >= 1000 ถ้าเป็น true ให้ shippingLabel เป็น "FREE" ถ้าเป็น false ให้ shippingLabel เป็น "$9.99" แล้ว log ข้อความ "Shipping: " ตามด้วยค่า shippingLabel ออกมาแทนที่โค้ด if...else เดิมแล้ว
