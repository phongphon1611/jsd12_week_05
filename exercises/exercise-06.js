// Exercise 6
// ----------
// GOAL: Set buttonLabel to "Out of Stock" when stock is 0,
//       and "Add to Cart" when stock is greater than 0.
// The ternary is syntactically correct but the logic is wrong.
// Find and fix the bug.

const stock = 0;

const buttonLabel = stock > 0 ? "Add to cart" : "Out of Stock";
console.log(buttonLabel);

// Fix: โจทย์ข้อนี้บอกให้ตั้ง buttonLabel เป็น "Out of Stock" เมื่อ stock เท่ากับ 0 และเป็น "Add to Cart" เมื่อ stock มากกว่า 0 แต่ในโค้ดเดิมใช้เงื่อนไข stock > 0 ซึ่งหมายความว่าเมื่อ stock เท่ากับ 0 จะได้ buttonLabel เป็น "Add to Cart" ซึ่งไม่ถูกต้องเลยแก้ไขโดยการสลับตำแหน่งของ "Add to cart" และ "Out of Stock" ในเงื่อนไข ternary เพื่อให้ตรงกับที่โจทย์กำหนดไว้แล้ว
