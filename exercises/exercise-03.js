// Exercise 3
// ----------
// GOAL: Log "Proceed to checkout" if the user is logged in.
//       Log "Please log in first." if the user is NOT logged in.
// When isLoggedIn is false, nothing is logged at all. Fix the code.

const isLoggedIn = false;

if (isLoggedIn) {
  console.log("Proceed to checkout");
} else {
  console.log("Please log in first.");
}
// Fix โจทย์บอก IsLoggedIn เป็น false แต่ไม่มีการ log อะไรเลย เพราะในเงื่อนไข else ไม่มีคำสั่ง console.log เลยเพิ่มเข้าไปเพื่อให้เมื่อ isLoggedIn เป็น false จะได้ log "Please log in first." ออกมาด้วย
