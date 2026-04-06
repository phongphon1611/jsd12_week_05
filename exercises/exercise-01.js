// Exercise 1
// ----------
// GOAL: Log "In stock" if stockStatus is "available", otherwise log "Out of stock".
// There is one bug on the if condition line. Find and fix it.

const stockStatus = "available";

if ((stockStatus = "available")) {
  console.log("In stock");
} else {
  console.log("Out of stock");
}

// Fix:
//บรรทัดที่ผิดคือบรรทัดที่8 เครื่องหมาย = คือการกำหนดค่า มันคือการเอาทคำว่า available ไปใส่ในตัวแปร stockstatus ไม่ใช่การถามว่า เท่ากันไหม?
//ต้องเปลี่ยนเป็น == หรือ === เพื่อเปรียบเทียบค่า
//ถ้าเขียนแบบในโจทย์ if จะกลายเป็น true เสมอ ทำให้ไม่ว่าค่าเริ่มต้นจะเป็นอะไร มันจะวิ่งเข้าส่วนแรกตลอด (in stock)ซึ่งไม่ถูกต้อง
