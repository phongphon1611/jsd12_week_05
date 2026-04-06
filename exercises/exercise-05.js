// Exercise 5
// ----------
// GOAL: Assign salePrice to displayPrice when isOnSale is true,
//       otherwise assign originalPrice.
// The code has a syntax error. Find and fix it.

const isOnSale = true;
const salePrice = 29.99;
const originalPrice = 49.99;

const displayPrice = isOnSale ? salePrice : originalPrice;
console.log("Price: $" + displayPrice);

// Fix: โจทย์บอกให้ใช้ตัวแปร displayPrice เพื่อเก็บราคาที่จะแสดง โดยใช้เงื่อนไข isOnSale ถ้าเป็น true ให้ใช้ salePrice ถ้าเป็น false ให้ใช้ originalPrice แต่ในโค้ดเดิมมีการใช้เครื่องหมาย ? และ : ผิดที่ ทำให้เกิด syntax error เลยแก้ไขโดยการกำหนดค่าให้กับตัวแปร displayPrice โดยใช้เครื่องหมาย ? และ : อย่างถูกต้องตามเงื่อนไขที่กำหนดไว้ในโจทย์แล้ว
