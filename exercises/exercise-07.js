// Exercise 7
// ----------
// GOAL: Log the matching message for each order status:
//   "processing" → "Your order is being processed."
//   "shipped"    → "Your order is on the way!"
//   "delivered"  → "Your order has been delivered."
//   anything else → "Status unknown. Please contact support."
// When orderStatus is "cancelled", nothing is logged. Fix the code.

const orderStatus = "cancelled";

if (orderStatus === "processing") {
  console.log("Your order is being processed.");
} else if (orderStatus === "shipped") {
  console.log("Your order is on the way!");
} else if (orderStatus === "delivered") {
  console.log("Your order has been delivered.");
} else {
  console.log("Status unknown. Please contact support.");
}

// Fix:โจทย์บอกว่าเมื่อ orderStatus เป็น "cancelled" จะไม่มีการ log อะไรเลย แต่ในโค้ดเดิมเมื่อ orderStatus เป็น "cancelled" จะเข้าเงื่อนไข else และ log "Status unknown. Please contact support." ออกมาเลยเพิ่มเงื่อนไข else if เพื่อเช็คว่า orderStatus เป็น "cancelled" หรือไม่ ถ้าเป็น "cancelled" ก็จะไม่ทำอะไรเลย แต่ถ้าไม่ใช่ "cancelled" ถึงจะเข้าเงื่อนไข else เพื่อ log ข้อความ "Status unknown. Please contact support." ออกมาแทนแล้ว
